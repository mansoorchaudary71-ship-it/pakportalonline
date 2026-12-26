/**
 * Real-bill API — the one place the site knows the Worker's address.
 *
 * After deploying the Worker (see worker/README.md), paste its URL here —
 * one line, nothing else to change:
 *
 *   export const WORKER_URL = "https://pakportalonline-bill-api.<your-subdomain>.workers.dev";
 *
 * While WORKER_URL is empty, the checker shows a clear "real-bill lookup is
 * being connected" state and never shows a bill. It must never fall back to
 * a fabricated bill.
 *
 * Contract (Worker, deployed separately — see worker/src/index.ts):
 * - POST /challenge { company } -> { ok, session, captchaImage, expiresAt }
 *   (session is a sealed token; TTL 8 min). POST /bill stays as an alias.
 * - POST /bill/check { session, ref, captcha } -> { ok, bill, fullBillHtml }
 *   (also accepts the old `sessionId` field name). The ref is validated
 *   server-side; a spent/expired session answers `expired` (410).
 *
 * The captcha is PITC's own lock: the visitor reads the characters from
 * the image (PITC length varies by DISCO/challenge) and types them in. Nothing here solves, OCRs, or bypasses it.
 */
import type { RealBill } from '../utils/parseBill';

export const WORKER_URL = 'https://pakportalonline-bill-api.mybill-pk.workers.dev';

/* Fallback endpoint: the MyBillPak Worker runs the identical PITC code
 * and allows this site's origin. Some mobile networks/ISPs cannot reach
 * one workers.dev host; when the primary fails (network or upstream),
 * the challenge is fetched from the fallback instead. A captcha session
 * is sealed by the Worker that issued it, so the bill submit always goes
 * back to that same endpoint (see activeWorkerUrl). */
export const FALLBACK_WORKER_URL =
  'https://mybill-bill-api.mybill-pk.workers.dev';
const WORKER_ENDPOINTS = [WORKER_URL, FALLBACK_WORKER_URL];
let activeWorkerUrl = WORKER_URL;

export const BILL_API_CONFIGURED = WORKER_URL.length > 0;

/* Worker preconnect on first intent, not on page load: no Worker request
 * happens until the visitor focuses a reference input (the checker warms
 * its captcha challenge there), so a static <link rel="preconnect"> in
 * index.html was flagged by Lighthouse as unused. Call this once, on the
 * first focus — it warms the connection while the visitor is still
 * typing, so the challenge + bill requests reuse it. */
let workerPreconnectAdded = false;
export function ensureWorkerPreconnect(): void {
  if (workerPreconnectAdded || typeof document === 'undefined') return;
  workerPreconnectAdded = true;
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = WORKER_URL;
  link.crossOrigin = 'anonymous';
  document.head.appendChild(link);
}

export type BillApiError =
  | 'not_configured'
  | 'invalid_company'
  | 'invalid_ref'
  | 'captcha'
  | 'expired'
  | 'upstream'
  | 'upstream_form'
  | 'upstream_captcha'
  | 'upstream_post'
  | 'upstream_parse'
  | 'network';

export interface BillStartResult {
  /** Sealed session token from the Worker (single-use with its captcha). */
  session: string;
  /** PITC's own captcha image (base64 PNG data URL) for the visitor to read. */
  captchaImage: string;
  /** Exact code length when the Worker reports it; absent = varies. */
  captchaLength?: number;
}

/** A fetched challenge, with its fetch time so staleness can be judged. */
export interface Challenge extends BillStartResult {
  fetchedAt: number;
}

export interface BillCheckResult {
  bill: RealBill;
  /** PITC's bill page, sanitised — rendered in a sandboxed iframe. */
  fullBillHtml: string;
}

/** A challenge is fresh for 4 minutes — half the Worker's 8-minute TTL,
 * so a challenge taken from the cache still has ample life left. */
const CHALLENGE_FRESH_MS = 4 * 60 * 1000;

/** In-flight challenge fetches, one per company — concurrent callers share
 * one request instead of starting a second one. `taken` marks a request
 * whose result is already claimed by takeChallenge, so a warm-up that
 * resolves afterwards does not store the same (single-use) challenge
 * back into the ready cache. */
const inflight = new Map<
  string,
  { promise: Promise<Challenge>; taken: boolean }
>();
/** Ready challenges, one per company, waiting to be taken. */
const ready = new Map<string, Challenge>();

function isFresh(challenge: Challenge): boolean {
  return Date.now() - challenge.fetchedAt < CHALLENGE_FRESH_MS;
}

async function postJson<T>(base: string, path: string, body: unknown): Promise<T> {
  // One automatic retry on a dropped connection: mobile networks flap,
  // and a single failed fetch must not read as "check your connection"
  // when the service is actually up. A non-JSON answer (proxy/worker
  // fault) is an upstream error, never a connection error.
  let lastErr: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    // AbortSignal.timeout is missing on older phone browsers (Samsung
    // Internet / WebViews): calling it throws before any request is
    // sent and reads exactly like "check your connection". Build the
    // timeout from AbortController, which those browsers support.
    const controller =
      typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller
      ? setTimeout(() => controller.abort(), 30000)
      : null;
    try {
      const res = await fetch(`${base}${path}`, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller?.signal,
      });
      const text = await res.text();
      try {
        return JSON.parse(text) as T;
      } catch {
        throw new Error('upstream');
      }
    } catch (err) {
      if (err instanceof Error && err.message === 'upstream') throw err;
      lastErr = err;
      if (attempt < 1)
        await new Promise((r) => setTimeout(r, 1200 * (attempt + 1)));
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
  throw lastErr;
}

/** Fetch one fresh challenge from the Worker (no cache interaction). */
async function fetchChallenge(companyId: string): Promise<Challenge> {
  if (!BILL_API_CONFIGURED) throw new Error('not_configured');
  let lastCode: BillApiError = 'network';
  for (const base of WORKER_ENDPOINTS) {
    let data: { ok: boolean; session?: string; captchaImage?: string; captchaLength?: number; error?: string };
    try {
      data = await postJson(base, '/challenge', { company: companyId });
    } catch (err) {
      lastCode =
        err instanceof Error && err.message === 'upstream'
          ? 'upstream'
          : 'network';
      continue; // unreachable host -> try the fallback endpoint
    }
    if (data.ok && data.session && data.captchaImage) {
      activeWorkerUrl = base; // session is sealed by this Worker
      return {
        session: data.session,
        captchaImage: data.captchaImage,
        captchaLength:
          Number.isInteger(data.captchaLength) &&
          (data.captchaLength as number) >= 3 &&
          (data.captchaLength as number) <= 8
            ? data.captchaLength
            : undefined,
        fetchedAt: Date.now(),
      };
    }
    lastCode = (data.error as BillApiError) || 'upstream';
    // Upstream/PITC faults may be endpoint-specific; try the fallback.
    // A definitive answer (invalid company) is not retried elsewhere.
    if (!String(lastCode).startsWith('upstream')) break;
  }
  throw new Error(lastCode);
}

/** Start a fetch and register it in `inflight`; on success the challenge
 * lands in `ready` unless a takeChallenge claimed it first. */
function startFetch(companyId: string) {
  const entry = { promise: fetchChallenge(companyId), taken: false };
  inflight.set(companyId, entry);
  entry.promise.then(
    (challenge) => {
      inflight.delete(companyId);
      if (!entry.taken) ready.set(companyId, challenge);
    },
    () => {
      inflight.delete(companyId);
    },
  );
  return entry;
}

/**
 * Pre-fetch a captcha challenge for this company in the background, so
 * it is ready by the time the visitor presses Check Bill. No-op when a
 * fresh challenge is already ready or one is in flight. Warm failures
 * are SILENT: a background warm never shows an error — the entry is
 * cleared so a later attempt can retry.
 */
export function warmChallenge(companyId: string): void {
  const existing = ready.get(companyId);
  if (existing && isFresh(existing)) return;
  if (inflight.has(companyId)) return;
  startFetch(companyId);
}

/**
 * Take a challenge for this company: a fresh ready one returns instantly
 * (and is deleted — a challenge is consumed exactly once); otherwise the
 * in-flight request is awaited instead of starting a second one; otherwise
 * a new request starts. A stale ready challenge (>= 4 min) is discarded
 * and fetched fresh. Throws a BillApiError code (as Error.message) on any
 * failure.
 */
export async function takeChallenge(companyId: string): Promise<Challenge> {
  const existing = ready.get(companyId);
  if (existing) {
    ready.delete(companyId);
    if (isFresh(existing)) return existing;
    // Stale: fall through to a fresh fetch.
  }
  const entry = inflight.get(companyId);
  if (entry && !entry.taken) {
    entry.taken = true;
    return entry.promise;
  }
  const fresh = startFetch(companyId);
  fresh.taken = true;
  return fresh.promise;
}

/**
 * Submit the captcha the visitor read from PITC's image, together with
 * the reference number (validated server-side). On success the real bill
 * comes back; on a wrong code the Worker answers 'captcha' and the
 * visitor starts a fresh lookup (new captcha image).
 */
export async function checkBill(
  session: string,
  ref: string,
  captcha: string,
): Promise<BillCheckResult> {
  if (!BILL_API_CONFIGURED) throw new Error('not_configured');
  let data: { ok: boolean; bill?: RealBill; fullBillHtml?: string; error?: string };
  try {
    data = await postJson(activeWorkerUrl, '/bill/check', { session, ref, captcha });
  } catch (err) {
    throw new Error(err instanceof Error && err.message === 'upstream' ? 'upstream' : 'network');
  }
  if (!data.ok || !data.bill) {
    throw new Error((data.error as BillApiError) || 'upstream');
  }
  return { bill: data.bill, fullBillHtml: data.fullBillHtml ?? '' };
}

/** Human-readable message for a BillApiError code (shown in the checker). */
export function billApiErrorMessage(code: string): string {
  switch (code) {
    case 'not_configured':
      return 'Real-bill lookup is being connected. For now, use the official portal link below to see your bill.';
    case 'invalid_ref':
      return 'No bill was found for this reference number on the official portal. Please check the number and try again.';
    case 'captcha':
      return 'The security code did not match the official portal. A fresh code has been loaded — please try again.';
    case 'expired':
      return 'This lookup expired. Please start the check again for a fresh security code.';
    case 'network':
      return 'Could not reach the bill service. Please check your connection and try again.';
    case 'upstream':
    case 'upstream_form':
    case 'upstream_captcha':
    case 'upstream_post':
    case 'upstream_parse':
    default:
      return 'The official portal did not respond. Please try again in a little while.';
  }
}
