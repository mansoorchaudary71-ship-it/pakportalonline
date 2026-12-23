/**
 * PageMetaBlocks — the labelled Sources block and the related-links
 * strips added by the 2026-12-23 content-workflow QA gate.
 *
 * Sources are never invented here: every URL is reused from the page's
 * own existing data — the route record's content links, the provider
 * registry (src/utils/providers.ts), the hub institution/portal data,
 * or the official-source link the tool/guide templates already show.
 * The date printed under the sources is the route's single updated
 * date (src/router/pageMeta.ts), identical to its JSON-LD
 * dateModified and sitemap lastmod.
 */

import type { ContentBlock, RouteRecord } from "../router/routes";
import { toHref } from "../router/router";
import { formatUpdatedDate, routeUpdatedDate } from "../router/pageMeta";
import { PROVIDERS, getProviderById } from "../utils/providers";

export interface SourceLink {
  label: string;
  href: string;
}

/* ------------------------------------------------------------------ */
/* Sources collection                                                  */
/* ------------------------------------------------------------------ */

/** Hosts that are never an official source for page facts. */
const NON_SOURCE_HOSTS = [
  "pakportalonline.com",
  "wa.me",
  "play.google.com",
  "apps.apple.com",
  "wikimedia.org",
];

function isSourceUrl(href: string): boolean {
  if (!/^https?:\/\//.test(href)) return false;
  try {
    const host = new URL(href).hostname;
    return !NON_SOURCE_HOSTS.some(
      (h) => host === h || host.endsWith(`.${h}`),
    );
  } catch {
    return false;
  }
}

function collectFromBlocks(
  blocks: ContentBlock[] | undefined,
  add: (label: string, href: string) => void,
): void {
  for (const block of blocks ?? []) {
    if (block.type === "richParagraph") {
      for (const seg of block.segments) {
        if ("href" in seg && isSourceUrl(seg.href)) add(seg.label, seg.href);
      }
    } else if (block.type === "links") {
      for (const item of block.items) {
        if (isSourceUrl(item.href)) add(item.label, item.href);
      }
    } else if (block.type === "cta" && isSourceUrl(block.href)) {
      add(block.label, block.href);
    }
  }
}

/**
 * Official-source links the four tool templates already print beside
 * their results (EstimatorPanel / MeterTrackerTool / NetMeteringTool /
 * PeakHoursTool) — reused verbatim, labels included.
 */
const TOOL_SOURCES: Record<string, SourceLink[]> = {
  "/tools/electricity-bill-calculator/": [
    { label: "NEPRA — uniform tariff and adjustments", href: "https://www.nepra.org.pk" },
  ],
  "/tools/meter-reading-tracker/": [
    {
      label: "NEPRA Consumer Service Manual — the meter-reading rules",
      href: "https://nepra.org.pk/Legislation/7-Manuals/Amendment%20in%20Consumer%20Service%20Mannual%20CSM-2021%2014-05-2025.PDF",
    },
  ],
  "/tools/net-metering-calculator/": [
    { label: "PITC net billing portal — apply for net billing", href: "https://nmp.pitc.com.pk" },
  ],
  "/tools/peak-hours/": [
    { label: "NEPRA — the regulator that sets the tariff", href: "https://www.nepra.org.pk" },
  ],
};

/**
 * Each guide's official source — the `source` field in
 * src/data/routes/guides.ts, already printed in the guide header
 * ("Official source: …") but not carried on the route record, so the
 * Sources block reuses it verbatim from here. Keep in sync with
 * guides.ts when a guide's source changes.
 */
const GUIDE_SOURCES: Record<string, SourceLink[]> = {
  "/guides/protected-vs-unprotected-electricity-slabs/": [{ label: "NEPRA uniform tariff S.R.O. 279(I)/2026", href: "https://www.nepra.org.pk" }],
  "/guides/electricity-bill-taxes-fca-qta-explained/": [{ label: "NEPRA uniform tariff S.R.O. 279(I)/2026", href: "https://www.nepra.org.pk" }],
  "/guides/find-reference-number-consumer-id/": [{ label: "Official bill portal (PITC)", href: "https://bill.pitc.com.pk" }],
  "/guides/wapda-peak-hours-schedule/": [{ label: "NEPRA schedule of tariff", href: "https://www.nepra.org.pk" }],
  "/guides/new-electricity-connection-enc-guide/": [{ label: "PITC ENC portal", href: "https://enc.com.pk" }],
  "/guides/utility-helplines-complaint-numbers/": [{ label: "PITC complaint system", href: "https://ccms.pitc.com.pk/complaint" }],
  "/guides/correct-wrong-meter-reading-overbilling/": [{ label: "PITC complaint system (CCMS)", href: "https://ccms.pitc.com.pk/complaint" }],
  "/guides/net-metering-solar-import-export-readings/": [{ label: "NEPRA (Prosumer) Regulations, 2026 — SRO 251(I)/2026", href: "https://www.nepra.org.pk" }],
  "/guides/check-electricity-bill-online-pakistan/": [{ label: "PITC official bill portal", href: "https://bill.pitc.com.pk" }],
  "/guides/duplicate-electricity-bill-download/": [{ label: "PITC official bill portal", href: "https://bill.pitc.com.pk" }],
  "/guides/sngpl-ssgc-duplicate-gas-bill/": [{ label: "SNGPL official site", href: "https://www.sngpl.com.pk" }],
  "/guides/lesco-detection-bill/": [{ label: "NEPRA Consumer Service Manual", href: "https://www.nepra.org.pk" }],
  "/guides/electricity-bill-installment-plan/": [{ label: "NEPRA Consumer Service Manual, clause 6.8 (PDF)", href: "https://nepra.org.pk/Legislation/7-Manuals/Amendment%20in%20Consumer%20Service%20Mannual%20CSM-2021%2014-05-2025.PDF" }],
  "/guides/check-electricity-bill-by-cnic/": [{ label: "Official bill portal (PITC)", href: "https://bill.pitc.com.pk" }],
  "/guides/suthra-punjab-fee-rates/": [{ label: "Suthra Punjab (official portal)", href: "https://suthra.punjab.gov.pk" }],
  "/guides/net-metering-apply-lesco/": [{ label: "NEPRA (Prosumer) Regulations, 2026 — SRO 251(I)/2026", href: "https://www.nepra.org.pk" }],
  "/guides/electricity-meter-name-change/": [{ label: "NEPRA Consumer Service Manual (LESCO copy)", href: "https://lesco.gov.pk/DCS/CONSUMER%20SERVICE%20MANUAL%20(CSM)%20NOV-2025.pdf" }],
  "/guides/sngpl-gas-tariff-rates/": [{ label: "OGRA domestic gas sale prices notification, 29 June 2025", href: "https://www.ogra.org.pk" }],
  "/guides/check-electricity-bill-from-abroad/": [{ label: "State Bank of Pakistan — Roshan Digital Account", href: "https://www.sbp.org.pk" }],
  "/guides/how-to-reduce-electricity-bill/": [{ label: "NEPRA uniform tariff S.R.O. 279(I)/2026", href: "https://www.nepra.org.pk" }],
  "/guides/winter-electricity-bill-tips/": [{ label: "NEPRA schedule of tariff", href: "https://www.nepra.org.pk" }],
  "/guides/bijli-ka-bill-check-karne-ka-tarika/": [{ label: "PITC official bill portal", href: "https://bill.pitc.com.pk" }],
  "/bijli-ka-bill-check-karne-ka-tariqa/": [{ label: "PITC official bill portal", href: "https://bill.pitc.com.pk" }],
};

/** Pillar hubs: the official portals behind the checks they group. */
function pillarSources(path: string): SourceLink[] {
  switch (path) {
    case "/electricity-bills/":
      return [
        { label: "PITC official bill portal — duplicate DISCO bills", href: "https://bill.pitc.com.pk" },
        { label: "NEPRA — tariff and adjustments", href: "https://www.nepra.org.pk" },
      ];
    case "/mobile-bills/":
      return PROVIDERS.filter((p) => p.category === "cellular").map((p) => ({
        label: `${p.name} — official website`,
        href: p.officialUrl,
      }));
    case "/guides/":
      return [
        { label: "PITC official bill portal", href: "https://bill.pitc.com.pk" },
        { label: "NEPRA — tariff, adjustments and consumer rules", href: "https://www.nepra.org.pk" },
      ];
    case "/help-center/":
      // The official complaint link HelpCenter already prints.
      return [
        { label: "PITC complaint system", href: "https://ccms.pitc.com.pk/complaint" },
      ];
    default:
      return [];
  }
}

/**
 * Trust/company pages have no external official source in their data —
 * their source is PakPortalOnline's own published method. Link that
 * (an existing page) instead of inventing an outside authority.
 */
const INTERNAL_SOURCE_PAGES = new Set([
  "/about/",
  "/contact/",
  "/disclaimer/",
  "/methodology/",
  "/changelog/",
]);

/** Every official source already attached to this route's own data. */
export function collectSources(route: RouteRecord): SourceLink[] {
  const out: SourceLink[] = [];
  const seen = new Set<string>();
  const add = (label: string, href: string) => {
    const key = href.replace(/\/$/, "");
    if (!label || seen.has(key)) return;
    seen.add(key);
    out.push({ label, href });
  };

  // Hub institution/portal data fields (verified official links).
  if (route.hubData?.kind === "institution") {
    const inst = route.hubData.institution;
    for (const s of inst.sources ?? []) add(s.label, s.href);
    if (inst.officialUrl) add(`${inst.dept} — official portal`, inst.officialUrl);
  } else if (route.hubData?.kind === "portal") {
    for (const s of route.hubData.portal.sources ?? []) add(s.label, s.href);
  }

  // Provider registry: the page's own provider (DISCO/info pages).
  const handoff = route.content?.find((b) => b.type === "handoff");
  const provider =
    PROVIDERS.find((p) => p.route === route.path) ??
    (handoff?.type === "handoff" ? getProviderById(handoff.provider) : undefined);
  if (provider) {
    add(`${provider.name} — official website`, provider.officialUrl);
    if (provider.portalUrl && provider.portalUrl !== provider.officialUrl) {
      add(`${provider.name} — official bill portal`, provider.portalUrl);
    }
  }

  // The official source the tool/guide template already prints.
  for (const s of TOOL_SOURCES[route.path] ?? []) add(s.label, s.href);
  for (const s of GUIDE_SOURCES[route.path] ?? []) add(s.label, s.href);

  // External links already inside the page's own content blocks.
  collectFromBlocks(route.content, add);
  collectFromBlocks(route.findId, add);
  for (const s of pillarSources(route.path)) add(s.label, s.href);

  if (out.length === 0 && INTERNAL_SOURCE_PAGES.has(route.path)) {
    add("PakPortalOnline methodology — how pages are checked", "/methodology/");
    if (route.path !== "/about/") add("About PakPortalOnline", "/about/");
  }

  return out.slice(0, 8);
}

/** True when the record's content already carries a Sources section. */
export function hasSourcesHeading(route: RouteRecord): boolean {
  return (route.content ?? []).some(
    (b) => b.type === "heading" && b.text.trim().toLowerCase() === "sources",
  );
}

/* ------------------------------------------------------------------ */
/* Sources block                                                       */
/* ------------------------------------------------------------------ */

export function SourcesBlock({
  sources,
  date,
  note,
}: {
  sources: SourceLink[];
  /** ISO updated date — identical to dateModified/lastmod. */
  date: string;
  note?: string;
}) {
  if (sources.length === 0) return null;
  return (
    <section aria-label="Sources" className="space-y-3">
      <h2 className="text-lg font-semibold text-ink">Sources</h2>
      <ul className="list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-ink-2">
        {sources.map((s) => {
          const internal = s.href.startsWith("/");
          return (
            <li key={s.href}>
              <a
                href={internal ? toHref(s.href) : s.href}
                {...(internal
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="font-medium text-oneui-text hover:underline"
              >
                {s.label}
              </a>{" "}
              <span className="text-sm text-ink-3 break-all">
                ({internal ? s.href : s.href.replace(/^https?:\/\//, "")})
              </span>
            </li>
          );
        })}
      </ul>
      <p className="text-sm leading-relaxed text-ink-2">
        {note ??
          "The official links above are the sources this page is based on."}{" "}
        Last updated{" "}
        <time dateTime={date}>{formatUpdatedDate(date)}</time>. Check the
        official portal for the latest update.
      </p>
    </section>
  );
}

/** Sources block for a route, from its own data (PageShell/Institution). */
export function RouteSources({ route }: { route: RouteRecord }) {
  return (
    <SourcesBlock sources={collectSources(route)} date={routeUpdatedDate(route)} />
  );
}

/* ------------------------------------------------------------------ */
/* Related guides & tools (institution pages)                          */
/* ------------------------------------------------------------------ */

interface RelatedLink {
  label: string;
  href: string;
}

/**
 * Category → guide/tool pool. Every slug exists in
 * src/data/routes/guides.ts or src/data/routes/tools.ts (verified
 * 2026-12-23). Pools are rotated by the institution slug so inlinks
 * spread across guides instead of clustering on one.
 */
const GUIDE_POOLS: Record<string, RelatedLink[]> = {
  utilities: [
    { label: "How to check your electricity bill online", href: "/guides/check-electricity-bill-online-pakistan/" },
    { label: "Find your reference number & consumer ID", href: "/guides/find-reference-number-consumer-id/" },
    { label: "Duplicate electricity bill download", href: "/guides/duplicate-electricity-bill-download/" },
    { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
    { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
    { label: "SNGPL & SSGC duplicate gas bill guide", href: "/guides/sngpl-ssgc-duplicate-gas-bill/" },
    { label: "Meter Reading Tracker", href: "/tools/meter-reading-tracker/" },
    { label: "Peak & Off-Peak Hours tool", href: "/tools/peak-hours/" },
  ],
  complaints: [
    { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
    { label: "Correct a wrong meter reading or overbilling", href: "/guides/correct-wrong-meter-reading-overbilling/" },
    { label: "Electricity bill installment plan guide", href: "/guides/electricity-bill-installment-plan/" },
    { label: "Find your reference number & consumer ID", href: "/guides/find-reference-number-consumer-id/" },
  ],
  tax: [
    { label: "Electricity bill taxes, FCA and QTA explained", href: "/guides/electricity-bill-taxes-fca-qta-explained/" },
    { label: "SNGPL gas tariff rates guide", href: "/guides/sngpl-gas-tariff-rates/" },
    { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
    { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
  ],
  transport: [
    { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
    { label: "Find your reference number & consumer ID", href: "/guides/find-reference-number-consumer-id/" },
    { label: "Check your electricity bill from abroad", href: "/guides/check-electricity-bill-from-abroad/" },
    { label: "How to check your electricity bill online", href: "/guides/check-electricity-bill-online-pakistan/" },
  ],
};

const DEFAULT_GUIDE_POOL: RelatedLink[] = [
  { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
  { label: "Find your reference number & consumer ID", href: "/guides/find-reference-number-consumer-id/" },
  { label: "How to check your electricity bill online", href: "/guides/check-electricity-bill-online-pakistan/" },
  { label: "Check electricity bill by CNIC — what works", href: "/guides/check-electricity-bill-by-cnic/" },
  { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
  { label: "Duplicate electricity bill download", href: "/guides/duplicate-electricity-bill-download/" },
];

function rotate<T>(pool: T[], seed: string, count: number): T[] {
  if (pool.length <= count) return pool;
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const start = hash % pool.length;
  return [...pool.slice(start), ...pool.slice(0, start)].slice(0, count);
}

/**
 * "Related guides & tools" strip for institution pages — breaks the
 * institution↔guide island with topical, category-based links.
 */
export function RelatedGuidesTools({
  category,
  slug,
}: {
  category: string;
  slug: string;
}) {
  const pool = GUIDE_POOLS[category] ?? DEFAULT_GUIDE_POOL;
  const links = rotate(pool, slug, 4);
  return (
    <section aria-label="Related guides and tools" className="space-y-3">
      <h2 className="text-lg font-semibold text-ink">Related guides &amp; tools</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={toHref(l.href)}
              className="flex min-h-[44px] items-center rounded-2xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink-2 transition-colors hover:border-oneui hover:text-oneui-text"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Related portals & services (guide pages, reciprocal)                */
/* ------------------------------------------------------------------ */

/**
 * Guide → portal/institution links. Institution slugs verified in
 * src/data/hub/search-index.ts (nepra-electricity-complaint,
 * ogra-gas-complaint); portal and bill paths are registered routes.
 */
function guideRelatedLinks(path: string): RelatedLink[] {
  if (path === "/guides/") {
    return [
      { label: "Pakistan federal services portal", href: "/pak-portal/" },
      { label: "Punjab government services portal", href: "/punjab-portal/" },
      { label: "Sindh government services portal", href: "/sindh-portal/" },
      { label: "Khyber Pakhtunkhwa services portal", href: "/kpk-portal/" },
    ];
  }
  if (/gas|sngpl|ssgc/.test(path)) {
    return [
      { label: "Gas bills — SNGPL & SSGC", href: "/gas-bills/" },
      { label: "SNGPL bill check", href: "/sngpl-bill/" },
      { label: "SSGC bill check", href: "/ssgc-bill/" },
      { label: "OGRA gas complaint guide", href: "/institution/ogra-gas-complaint/" },
    ];
  }
  if (/suthra/.test(path)) {
    return [
      { label: "Suthra Punjab services", href: "/suthra-punjab/" },
      { label: "Suthra Punjab bill check", href: "/suthra-punjab-bill/" },
      { label: "Punjab government services portal", href: "/punjab-portal/" },
      { label: "Help Center — helplines & complaints", href: "/help-center/" },
    ];
  }
  if (/net-metering/.test(path)) {
    return [
      { label: "Net Metering Calculator", href: "/tools/net-metering-calculator/" },
      { label: "Electricity bills in Pakistan", href: "/electricity-bills/" },
      { label: "NEPRA electricity complaint guide", href: "/institution/nepra-electricity-complaint/" },
      { label: "Pakistan federal services portal", href: "/pak-portal/" },
    ];
  }
  if (/peak-hours/.test(path)) {
    return [
      { label: "Peak & Off-Peak Hours tool", href: "/tools/peak-hours/" },
      { label: "Electricity bills in Pakistan", href: "/electricity-bills/" },
      { label: "NEPRA electricity complaint guide", href: "/institution/nepra-electricity-complaint/" },
      { label: "Pakistan federal services portal", href: "/pak-portal/" },
    ];
  }
  if (/helpline|overbilling|installment|detection|name-change/.test(path)) {
    return [
      { label: "Help Center — helplines & complaints", href: "/help-center/" },
      { label: "NEPRA electricity complaint guide", href: "/institution/nepra-electricity-complaint/" },
      { label: "Electricity bills in Pakistan", href: "/electricity-bills/" },
      { label: "Pakistan federal services portal", href: "/pak-portal/" },
    ];
  }
  return [
    { label: "Electricity bills in Pakistan", href: "/electricity-bills/" },
    { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
    { label: "NEPRA electricity complaint guide", href: "/institution/nepra-electricity-complaint/" },
    { label: "Pakistan federal services portal", href: "/pak-portal/" },
  ];
}

/** Reciprocal strip on guide pages, back into portals/institutions. */
export function RelatedPortalsServices({ path }: { path: string }) {
  const links = guideRelatedLinks(path).filter((l) => l.href !== path);
  return (
    <section aria-label="Related portals and services" className="space-y-3">
      <h2 className="text-lg font-semibold text-ink">
        Related portals &amp; services
      </h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={toHref(l.href)}
              className="flex min-h-[44px] items-center rounded-2xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink-2 transition-colors hover:border-oneui hover:text-oneui-text"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
