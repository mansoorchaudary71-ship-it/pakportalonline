import {
  useState,
  useEffect,
  useRef,
  lazy,
  Suspense,
  FormEvent,
  ReactNode,
} from "react";
import {
  CheckCircle2,
  Check,
  Headphones,
  ArrowRight,
  Clock,
  AlertTriangle,
  Search,
  Gauge,
  CalendarDays,
  Droplets,
  ReceiptText,
  Flame,
  X,
} from "lucide-react";
import {
  FETCH_PROVIDERS,
  PROVIDERS,
  ProviderInfo,
  formatPKR,
  getProviderIdentity,
  validateReferenceNumber,
} from "../utils/providers";
import { EstimatorPanel } from "./tools/EstimatorPanel";
import {
  PEAK_PERIODS,
  peakHoursLabel,
  peakPeriodForMonth,
} from "../utils/peakHours";
import {
  TrackedBill,
  loadSavedRefs,
  saveSavedRefs,
  type SavedRef,
} from "../utils/billStorage";
import { CompanyIdentityCard, ProviderLogo } from "./ProviderIdentity";
import { TelecomCompanies } from "./TelecomCompanies";
import { HeroSearch } from "./HeroSearch";
// HubSearch is lazy: its code (and the search index it loads on first
// use) stays out of the client main chunk. The Suspense fallback mirrors
// the search bar, so the prerendered home page still shows it.
const HubSearch = lazy(() =>
  import("./hub/HubSearch").then((m) => ({ default: m.HubSearch })),
);
import { FAQS } from "../data/homeFaqs";
import { FaqAccordion } from "./ContentBlocks";
import { toHref, publicAsset } from "../router/router";
import { SourcesBlock } from "./PageMetaBlocks";
import {
  TEMPLATE_CONTENT_DATE,
  formatUpdatedDate,
} from "../router/pageMeta";
import { ensureWorkerPreconnect } from "../config/billApi";

interface HomeViewProps {
  onOpenProvider: (providerId: string, referenceNumber?: string) => void;
  onNavigateTab: (tab: "home" | "check" | "status" | "help") => void;
  trackedBills: TrackedBill[];
  recentRefs: Array<{
    providerId: string;
    providerName: string;
    referenceNumber: string;
  }>;
}

/**
 * Latest Bill Guides — article cards.
 * Restores the "Guides worth your units" teaser removed in Push 12
 * (commit ae86bb10), reborn as real cards linking to the six standalone
 * guide pages built in the A-to-Z push. Titles and excerpts are our own
 * guide copy (from src/data/routes/guides.ts) — nothing copied from
 * billhelp.pk. Cover art is a flat SVG illustration per guide
 * (public/guides/*.svg, no external images, no fake numbers or logos).
 * Date is the day the guide pages were published (3 Dec 2026,
 * commit 481bcf6c); attribution is PakPortalOnline only.
 */
const GUIDE_CARDS: Array<{
  path: string;
  pill: string;
  pillClass: string;
  cover: string;
  title: string;
  excerpt: string;
}> = [
  {
    path: "/guides/protected-vs-unprotected-electricity-slabs/",
    pill: "Slabs",
    pillClass: "bg-oneui-green-soft text-oneui-green-text",
    cover: "/guides/slabs.svg",
    title: "Protected vs Unprotected Electricity Slabs",
    excerpt:
      "Protected or unprotected? The 200-unit rule, the 6-month test and the 200-vs-201 unit bill jump — worked out from the Feb 2026 NEPRA tariff.",
  },
  {
    path: "/guides/electricity-bill-taxes-fca-qta-explained/",
    pill: "Taxes & FCA",
    pillClass: "bg-oneui-amber-soft text-oneui-amber-text",
    cover: "/guides/taxes-fca-qta.svg",
    title: "Electricity Bill Taxes, FCA & QTA Explained",
    excerpt:
      "Every line on your electricity bill explained: FPA/FCA, QTA, FC surcharge, fixed charge, 18% GST and income tax — plus the PTV fee, removed in July 2025.",
  },
  {
    path: "/guides/find-reference-number-consumer-id/",
    pill: "Reference No.",
    pillClass: "bg-oneui-sky-soft text-oneui-sky-text",
    cover: "/guides/find-reference-number.svg",
    title: "Find Your Reference Number & Consumer ID",
    excerpt:
      "Where the 14-digit reference number, the 10-digit consumer ID and K-Electric's 13-digit account number sit on your bill — and what to do if the bill is lost.",
  },
  {
    path: "/guides/wapda-peak-hours-schedule/",
    pill: "Peak Hours",
    pillClass: "bg-oneui-violet-soft text-oneui-violet-text",
    cover: "/guides/peak-hours.svg",
    title: "WAPDA Peak Hours Schedule 2026",
    excerpt:
      "Seasonal time-of-use peak hours for all DISCOs and K-Electric: Dec–Feb 5–9 PM, Mar–May and Sep–Nov 6–10 PM, Jun–Aug 7–11 PM, plus who actually pays them.",
  },
  {
    path: "/guides/new-electricity-connection-enc-guide/",
    pill: "New Connection",
    pillClass: "bg-oneui-teal-soft text-oneui-teal-text",
    cover: "/guides/new-connection.svg",
    title: "New Electricity Connection (ENC) Guide",
    excerpt:
      "Apply for a new electricity connection online on PITC's ENC portal: which portal for your DISCO, the documents, the demand notice and the timelines.",
  },
  {
    path: "/guides/utility-helplines-complaint-numbers/",
    pill: "Helplines",
    pillClass: "bg-oneui-red-soft text-oneui-red-text",
    cover: "/guides/helplines.svg",
    title: "Utility Helplines & Complaint Numbers",
    excerpt:
      "Every utility complaint number in one place: electricity 118, all 11 DISCO lines, gas 1199, PTCL 1218, WASA 1334, NEPRA and the Wafaqi Mohtasib.",
  },
];

/** Full bill guides, restored from the original One UI design:
 * plain-language help on reading bills, understanding slabs and
 * paying less next month. */
const GUIDES: Array<{ q: string; body: ReactNode }> = [
  {
    q: "Where is my reference number?",
    body: (
      <>
        <p>
          On every electricity bill, the <b>Reference No.</b> is printed in a
          box near the top-left, usually 14 digits (for example{" "}
          <span className="font-mono-tabular">24 15123 4567890 U</span> — type
          it as digits only, without spaces).
        </p>
        <p>
          <b>Lost all your bills?</b> Check a past JazzCash / Easypaisa /
          bank payment receipt — the reference number is on it. Or visit your
          local subdivision office with your CNIC and address, or call 118
          and search by the mobile number or CNIC linked to the connection.
        </p>
        <p>
          Every DISCO bill uses the same 14-digit reference number — there
          are no other formats on this site.
        </p>
      </>
    ),
  },
  {
    q: "How to read your electricity bill",
    body: (
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <b>Units consumed</b> — current meter reading minus the previous
          reading.
        </li>
        <li>
          <b>Cost of electricity</b> — your units charged at the slab rates
          for your category.
        </li>
        <li>
          <b>FPA (Fuel Price Adjustment)</b> — a monthly per-unit charge or
          credit based on fuel costs. It is the main reason two months with
          the same units cost differently.
        </li>
        <li>
          <b>GST and other government charges</b> — 18% GST on the energy,
          fixed, adjustment and surcharge lines. The Rs 35 TV fee and the
          electricity duty were removed from most Punjab bills in July 2025.
        </li>
        <li>
          <b>Amount within / after due date</b> — paying late adds a 10%
          surcharge. The two amounts are printed side by side.
        </li>
        <li>
          <b>Arrears</b> — anything unpaid from previous months, carried into
          this bill.
        </li>
      </ul>
    ),
  },
  {
    q: "What are FCA, QTA and FPA on my bill?",
    body: (
      <>
        <p>
          <b>FPA / FCA (Fuel Price Adjustment)</b> — the difference between
          the fuel cost assumed in the tariff and the actual fuel cost in an
          earlier month. December 2026–February 2027 bills carry Rs 2.86 per unit
          (NEPRA FFCA decision, 8 December 2026).
          It changes every month and is worked out on an earlier
          month&apos;s units, so two months with the same units can cost
          differently. Lifeline homes do not pay it.
        </p>
        <p>
          <b>QTA (Quarterly Tariff Adjustment)</b> — NEPRA revises the
          tariff every quarter for capacity payments and other fixed costs.
          December 2026–February 2027 bills carry Rs 1.1948 per unit. It is the
          same for every DISCO.
        </p>
        <p>
          <b>FC surcharge</b> — the debt servicing surcharge that pays off
          power-sector loans: Rs 3.23 per unit for unprotected homes, Rs 0.43
          for protected homes. On top of all of these comes 18% GST, and
          income tax of 7.5% only when the bill reaches Rs 25,000 and the
          consumer is not a filer.
        </p>
      </>
    ),
  },
  {
    q: "Protected vs unprotected — the 200-unit rule",
    body: (
      <>
        <p>
          If your home used <b>200 units or less in each of the last 6
          months</b>, you are a <b>protected</b> consumer and pay much lower
          rates: Rs 10.54/unit for the first 100 units and Rs 13.01/unit up
          to 200 (NEPRA tariff, February 2026).
        </p>
        <p>
          Cross 200 units even once and you become <b>unprotected</b> for the
          next 6 months — and unprotected bills charge <i>every</i> unit at
          the higher slab rate your total falls into. That is why a 201-unit
          bill can cost nearly double a 199-unit bill. Use the meter tracker
          above to stay on the right side of the line.
        </p>
      </>
    ),
  },
  {
    q: "7 ways to lower next month's bill",
    body: (
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          Set the AC to 26–27°C — each degree lower adds roughly 4–6% to its
          consumption.
        </li>
        <li>
          Shift ironing, washing and water pumping outside peak hours.
        </li>
        <li>
          Replace remaining old bulbs with LEDs and use fans with the AC to
          feel cooler at a higher setting.
        </li>
        <li>
          Check for a faulty meter or a neighbour&apos;s illegal connection if
          your units jump suddenly — complain on 118.
        </li>
        <li>
          Defrost the fridge and clean AC filters monthly; dirty filters make
          compressors run longer.
        </li>
        <li>
          Track your meter weekly with the tracker above — most savings come
          from catching one bad week.
        </li>
        <li>
          Stay under 200 units if you are close: protected status is worth
          thousands of rupees a month.
        </li>
      </ul>
    ),
  },
  {
    q: "Bill too high or reading wrong? What to do",
    body: (
      <>
        <p>
          First, photograph your meter and compare the reading with the bill
          — a wrong reading is the most common cause. Then register a
          complaint: call <b>118</b> or SMS <b>8118</b> and save the
          complaint number. Billing complaints are normally resolved within
          about 3 days; if yours is not, escalate through the PITC online
          complaint system (CCMS) and then to NEPRA with your complaint
          number.
        </p>
        <p>
          Never pay anyone personally by Easypaisa or JazzCash for a bill
          correction, meter or connection — that is always a scam. Official
          payments only go through banks, apps and counters.
        </p>
      </>
    ),
  },
];

/** Merged FAQ + guides list for the single FAQs section: the 4 FAQs first (in
 * their existing order), then the 6 guides (in their existing order). FAQ
 * answers stay verbatim; guide bodies are unchanged. */
const FAQ_ITEMS: Array<{ q: string; body: ReactNode }> = [
  ...FAQS.map((item) => ({
    q: item.q,
    body: <p>{item.a}</p>,
  })),
  ...GUIDES,
];

/** Centred section heading: pill eyebrow, H2 with a teal accent word,
 * short intro. */
function SectionHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <div className="space-y-3 text-center max-w-2xl mx-auto">
      <p className="banner-eyebrow inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
        {title}
      </h2>
      {intro && <p className="text-[15px] text-ink-2 leading-relaxed">{intro}</p>}
    </div>
  );
}

// Checker copy follows the reference design's per-company spec: the input
// label, the "(N digits)" suffix and the hint change with the selected
// company. The home lookup bar is the in-site fetch entry, so it lists
// only the 11 DISCOs — every one of them takes a 14-digit reference
// number. Handoff providers are reached from the provider grid below,
// where their own page validates the ID and opens the official portal.
function lookupSpec(provider: ProviderInfo): {
  label: string;
  len: number;
  hint: ReactNode;
} {
  const single =
    provider.expectedDigits.length === 1 ? provider.expectedDigits[0] : 0;
  if (provider.category === 'electricity') {
    return {
      label: 'Reference number',
      len: single,
      hint: (
        <>
          <b>{single} digits</b>, printed top-left on your bill — type without
          spaces.
        </>
      ),
    };
  }
  return {
    label: 'Consumer / account number',
    len: 0,
    hint: <>The consumer or account number printed on your bill.</>,
  };
}

/** Saved references, merged into the "Check your electricity bill" card
 * (user 2026-12-23: no separate Saved Reference Numbers section).
 * When the visitor types a reference number in the checker above, a
 * compact save row appears here — pick a label (Home / Shop / Office)
 * and press Save. Saved numbers stay as one-tap chips inside the same
 * card. Storage is unchanged: manually saved numbers keep the shared
 * pakportalonline_saved_refs_v1 key (see billStorage.ts), so numbers
 * saved before this merge still appear; tracked bills (App-owned) are
 * shown read-only with their nickname. Saving never touches the tracker. */

const REF_LABELS = ["Home", "Shop", "Office"] as const;

function SavedRefsInline({
  trackedBills,
  onOpenProvider,
  lookupProvider,
  lookupRef,
}: {
  trackedBills: TrackedBill[];
  onOpenProvider: (providerId: string, referenceNumber?: string) => void;
  lookupProvider: ProviderInfo;
  lookupRef: string;
}) {
  const [savedRefs, setSavedRefs] = useState<SavedRef[]>(() => loadSavedRefs());
  const [label, setLabel] = useState<string>("Home");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState<string | null>(null);

  const persist = (next: SavedRef[]) => {
    setSavedRefs(next);
    saveSavedRefs(next);
  };

  const cleanedRef = lookupRef.replace(/[\s-]/g, "");

  // The "Saved as …" confirmation belongs to the number just saved;
  // typing a different number clears it.
  useEffect(() => {
    if (justSaved && cleanedRef !== justSaved) setJustSaved(null);
  }, [cleanedRef, justSaved]);
  const alreadySaved =
    cleanedRef.length > 0 &&
    (savedRefs.some(
      (r) =>
        r.providerId === lookupProvider.id &&
        r.referenceNumber === cleanedRef,
    ) ||
      trackedBills.some(
        (b) =>
          b.providerId === lookupProvider.id &&
          b.referenceNumber === cleanedRef,
      ));

  const handleSave = () => {
    const validation = validateReferenceNumber(lookupProvider, lookupRef);
    if (!validation.valid) {
      setSaveError(
        validation.error || "Please check the reference number format.",
      );
      setJustSaved(null);
      return;
    }
    if (alreadySaved) {
      setSaveError("That number is already saved.");
      setJustSaved(null);
      return;
    }
    setSaveError(null);
    persist([
      { providerId: lookupProvider.id, referenceNumber: validation.cleaned, label },
      ...savedRefs,
    ]);
    setJustSaved(validation.cleaned);
  };

  const removeSaved = (target: SavedRef) => {
    persist(
      savedRefs.filter(
        (r) =>
          !(
            r.providerId === target.providerId &&
            r.referenceNumber === target.referenceNumber
          ),
      ),
    );
  };

  // Tracked bills first (nickname as label), then manually saved refs.
  const chips: Array<SavedRef & { tracked: boolean }> = [
    ...trackedBills.map((b) => ({
      providerId: b.providerId,
      referenceNumber: b.referenceNumber,
      label: b.nickname || b.providerName,
      tracked: true,
    })),
    ...savedRefs.map((r) => ({ ...r, tracked: false })),
  ];

  return (
    <div className="mt-4 border-t border-[#e3eaf3] pt-4">
      {cleanedRef.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {alreadySaved ? (
            !justSaved && (
            <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0b2d54]">
              <Check className="h-4 w-4 text-[#cca125]" aria-hidden="true" />
              This number is saved — tap it below next month.
            </p>
            )
          ) : (
            <>
              <span className="text-[13px] font-semibold text-[#071c36]">
                Save this number for next month:
              </span>
              <label className="sr-only" htmlFor="save-ref-label">
                Label
              </label>
              <select
                id="save-ref-label"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="min-h-[40px] cursor-pointer rounded-[4px] border border-[#dbe3ee] bg-white px-3 text-sm font-semibold text-[#071c36] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125]"
              >
                {REF_LABELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex min-h-[40px] items-center justify-center rounded-[4px] bg-[#0b2d54] px-5 text-sm font-extrabold text-white transition hover:bg-[#071c36] active:scale-[0.97]"
              >
                Save number
              </button>
              <span className="text-xs text-ink-3">
                Saved only in this browser.
              </span>
            </>
          )}
        </div>
      )}
      {saveError && (
        <p
          role="alert"
          className="mt-2.5 flex items-center gap-2 rounded-[4px] bg-oneui-red-soft px-4 py-2 text-sm font-semibold text-oneui-red-text"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{saveError}</span>
        </p>
      )}
      {justSaved && !saveError && (
        <p className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0b2d54]">
          <Check className="h-4 w-4 text-[#cca125]" aria-hidden="true" />
          Saved as {label} — one tap below checks it next month.
        </p>
      )}
      {chips.length > 0 ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-ink-3">
            Saved numbers
          </span>
          {chips.map((chip) => {
            const p = PROVIDERS.find((x) => x.id === chip.providerId);
            return (
              <span
                key={`${chip.providerId}-${chip.referenceNumber}`}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#dbe3ee] bg-[#f4f7fb] py-1.5 pl-3 pr-1.5 text-xs"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenProvider(chip.providerId, chip.referenceNumber)
                  }
                  className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-[#0b2d54]"
                  aria-label={`Check ${chip.label} bill, ${p?.name ?? chip.providerId} ${chip.referenceNumber}`}
                >
                  <span className="font-semibold text-[#0b2d54]">{chip.label}</span>
                  <span className="text-ink-2">{p?.name ?? chip.providerId}</span>
                  <span className="font-mono-tabular font-semibold">
                    {chip.referenceNumber}
                  </span>
                </button>
                {!chip.tracked && (
                  <button
                    type="button"
                    onClick={() => removeSaved(chip)}
                    aria-label={`Remove saved number ${chip.label}`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] text-sm leading-none text-ink-3 hover:bg-oneui-red-soft hover:text-oneui-red-text"
                  >
                    ×
                  </button>
                )}
              </span>
            );
          })}
        </div>
      ) : (
        cleanedRef.length === 0 && (
          <p className="text-xs text-ink-3">
            Type your reference number above and you can save it here —
            Home, Shop or Office — for one-tap checks next month.
          </p>
        )
      )}
    </div>
  );
}

/** Bill hub overview cards on the home page, including the mobile
 * bills pillar card. Individual telecom companies still appear only
 * after pressing the blue Telecommunications Companies tab above. */
const HUB_CARDS: Array<{ href: string; title: string; text: string }> = [
  {
    href: "/electricity-bills/",
    title: "Electricity",
    text: "All 11 DISCOs — live bill check, the Feb 2026 tariff and the slab guides.",
  },
  {
    href: "/gas-bills/",
    title: "Gas",
    text: "SNGPL & SSGC — who serves you, the OGRA tariff and helpline 1199.",
  },
  {
    href: "/water-bills/",
    title: "Water & Sanitation",
    text: "WASA by city and KWSC Karachi — helpline 1334 and the official portals.",
  },
  {
    href: "/mobile-bills/",
    title: "Mobile Bills",
    text: "Jazz, Ufone, Telenor & Zong — postpaid bill checks and helplines 111, 333, 345 and 310.",
  },
  {
    href: "/suthra-punjab/",
    title: "Municipal / Civic",
    text: "Suthra Punjab sanitation — the monthly fee, PSID bill check and helpline 1139.",
  },
];

/** The 5 government & citizen services portals (the hub). Counts are
 * the verified institution counts per portal (10 Dec 2026, v2): 35 +
 * 64 + 29 + 29 + 20 = 177 listings (175 unique pages — SNGPL and SSGC
 * each appear on two portals).
 *
 * NOTE: this list is deliberately hardcoded here instead of importing
 * HUB_PORTALS from src/data/hub/hubTypes.ts — that module statically
 * imports InstitutionPage + PortalPage, so importing it would pull the
 * whole hub chunk into the client main chunk. The emblem paths below
 * mirror hubTypes.ts and must stay in sync with it.
 *
 * Emblems are the verified ORIGINAL state/provincial emblem SVGs in
 * public/emblems/ — never hotlinked, never recoloured or cropped. */
const PORTAL_CARDS: Array<{
  href: string;
  title: string;
  text: string;
  count: number;
  /** Distinct institution categories in this portal (counted from
   * src/data/hub/hub-<portal>{,-v2}.ts, verified 2026-12-15:
   * pak 35/10, punjab 64/11, sindh 29/9, kpk 29/9, balochistan 20/9). */
  categories: number;
  eyebrow: string;
  /** Local original emblem, e.g. "/emblems/punjab.svg". */
  emblem: string;
}> = [
  {
    href: "/pak-portal/",
    title: "Pakistan",
    text: "Federal & nationwide — FBR filer check, PTA IMEI, BISP 8171, HEC attestation, FPSC and more.",
    count: 57,
    categories: 10,
    eyebrow: "Federal Portal",
    emblem: "/emblems/pakistan.svg",
  },
  {
    href: "/punjab-portal/",
    title: "Punjab",
    text: "PLRA land record & Fard, e-Stamping, DLIMS licence, Dastak, PPSC and all 9 BISE boards.",
    count: 76,
    categories: 11,
    eyebrow: "Provincial Portal",
    emblem: "/emblems/punjab.svg",
  },
  {
    href: "/sindh-portal/",
    title: "Sindh",
    text: "Sindh Zameen land record, TRACS e-challan, driving licence, SPSC and the 5 BISE boards.",
    count: 42,
    categories: 11,
    eyebrow: "Provincial Portal",
    emblem: "/emblems/sindh.svg",
  },
  {
    href: "/kpk-portal/",
    title: "Khyber Pakhtunkhwa",
    text: "eFard land record, Zama KP tax app, e-challan, driving licence, KPPSC and 8 BISE boards.",
    count: 39,
    categories: 11,
    eyebrow: "Provincial Portal",
    emblem: "/emblems/khyber-pakhtunkhwa.svg",
  },
  {
    href: "/balochistan-portal/",
    title: "Balochistan",
    text: "Q-WASA water, land record guide, excise vehicle verification, BPSC and BBISE results.",
    count: 28,
    categories: 9,
    eyebrow: "Provincial Portal",
    emblem: "/emblems/balochistan.svg",
  },
  {
    href: "/ajk-portal/",
    title: "Azad Kashmir",
    text: "AJK PSC jobs, BISE Mirpur results, AJK Police complaints and the AJK government portal.",
    count: 4,
    categories: 4,
    eyebrow: "Regional Portal",
    emblem: "/emblems/pakistan.svg",
  },
  {
    href: "/gb-portal/",
    title: "Gilgit-Baltistan",
    text: "KIU examination board results, GB Police, government departments and GB job routes.",
    count: 4,
    categories: 4,
    eyebrow: "Regional Portal",
    emblem: "/emblems/pakistan.svg",
  },
];

/**
 * Home grid filters — DISCOs only (user 2026-12-23: "Remove all tabs
 * other than Discos tabs"). The main grid shows electricity
 * distribution companies only: the 11 PITC DISCOs plus K-Electric.
 * Every other provider card lives in a tab below the grid —
 * Telecommunications, Gas, Water & Sanitation, e-Challan & Vehicle —
 * never in the main grid, not under any filter, not via search.
 * Their own pages and hubs are untouched.
 */
type PortalFilterKey =
  | "all"
  | "federal"
  | "punjab"
  | "sindh"
  | "kpk"
  | "balochistan";

const PORTAL_FILTERS: Array<{ key: PortalFilterKey; label: string }> = [
  { key: "all", label: "All DISCOs" },
  { key: "federal", label: "Federal" },
  { key: "punjab", label: "Punjab" },
  { key: "sindh", label: "Sindh" },
  { key: "kpk", label: "KPK" },
  { key: "balochistan", label: "Balochistan" },
];

const FEDERAL_PROVIDER_IDS = new Set(["iesco"]);

/** Gas companies — cards live only in the Gas tab below. */
const GAS_PROVIDER_IDS = new Set(["sngpl", "ssgc"]);

/** Water & sanitation — WASA companies, KWSC and Suthra Punjab;
 * cards live only in the Water & Sanitation tab below. */
const WATER_PROVIDER_IDS = new Set([
  "wasa-lahore",
  "wasa-fsd",
  "wasa-rwp",
  "wasa-multan",
  "wasa-gujranwala",
  "kwsc",
  "suthra-punjab",
]);

/** e-Challan & vehicle checks — cards live only in that tab below. */
const ECHALLAN_PROVIDER_IDS = new Set([
  "punjab-echallan",
  "islamabad-echallan",
  "punjab-vehicle",
  "sindh-vehicle",
]);

const PROVINCE_PROVIDER_IDS: Record<
  "punjab" | "sindh" | "kpk" | "balochistan",
  ReadonlySet<string>
> = {
  punjab: new Set(["lesco", "mepco", "fesco", "gepco"]),
  sindh: new Set(["hesco", "sepco", "ke"]),
  kpk: new Set(["pesco", "hazeco", "tesco"]),
  balochistan: new Set(["qesco"]),
};

function providerMatchesPortalFilter(
  provider: ProviderInfo,
  filter: PortalFilterKey,
): boolean {
  // Main grid is DISCOs only — every non-electricity provider belongs
  // in its tab below the grid.
  if (provider.category !== "electricity") {
    return false;
  }
  switch (filter) {
    case "all":
      return true;
    case "federal":
      return FEDERAL_PROVIDER_IDS.has(provider.id);
    default:
      return PROVINCE_PROVIDER_IDS[filter].has(provider.id);
  }
}

/** Human category words so search matches what people type ("gas",
 * "water", "telecom") as well as the registry category key. */
const CATEGORY_SEARCH_WORDS: Record<ProviderInfo["category"], string> = {
  electricity: "electricity electric disco wapda bill",
  gas: "gas sui bill",
  water: "water wasa sewerage bill",
  internet: "telecom internet broadband ptcl bill",
  cellular: "telecom cellular mobile sim bill",
  sanitation: "sanitation water municipal civic bill",
  vehicle: "vehicle car registration mtmis excise verification",
  challan: "challan e-challan traffic fine ticket",
  other: "portal service bill",
};

function providerMatchesQuery(provider: ProviderInfo, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    provider.id,
    provider.name,
    provider.fullName,
    provider.category,
    CATEGORY_SEARCH_WORDS[provider.category],
    provider.region,
    getProviderIdentity(provider).scopeLabel ?? "",
  ]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function HomeView({
  onOpenProvider,
  onNavigateTab,
  trackedBills,
  recentRefs,
}: HomeViewProps) {
  // Provider grid: every company in the registry, filtered by the
  // portal tabs and the instant search below. DISCOs fetch the bill
  // in-site; every other provider hands off to its own verified
  // portal from its page.
  const [providerTab, setProviderTab] = useState<PortalFilterKey>("all");
  const [providerQuery, setProviderQuery] = useState("");
  const categoryProviders: ProviderInfo[] = PROVIDERS.filter(
    (p) =>
      providerMatchesPortalFilter(p, providerTab) &&
      providerMatchesQuery(p, providerQuery),
  );
  const activeFilterLabel =
    PORTAL_FILTERS.find((f) => f.key === providerTab)?.label ?? "All DISCOs";

  const providerById = (id: string) => PROVIDERS.find((p) => p.id === id);
  const [telecomOpen, setTelecomOpen] = useState(false);
  const [gasOpen, setGasOpen] = useState(false);
  const [wasaOpen, setWasaOpen] = useState(false);
  const [echallanOpen, setEchallanOpen] = useState(false);
  const gasProviders = PROVIDERS.filter((p) => GAS_PROVIDER_IDS.has(p.id));
  const wasaProviders = PROVIDERS.filter((p) => WATER_PROVIDER_IDS.has(p.id));
  const echallanProviders = PROVIDERS.filter((p) =>
    ECHALLAN_PROVIDER_IDS.has(p.id),
  );

  // Saved bills from before the site became electricity-only may name a
  // company that no longer exists — never render those cards.
  const visibleTrackedBills = trackedBills.filter((b) =>
    providerById(b.providerId),
  );

  // Home bill lookup: type a reference number, land on the company page with it.
  const [lookupProviderId, setLookupProviderId] = useState<string>("iesco");
  const [lookupRef, setLookupRef] = useState<string>("");
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lookupProvider =
    FETCH_PROVIDERS.find((p) => p.id === lookupProviderId) || FETCH_PROVIDERS[0];
  const spec = lookupSpec(lookupProvider);

  const handleLookupSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateReferenceNumber(lookupProvider, lookupRef);
    if (!validation.valid) {
      setLookupError(
        validation.error || "Please check the reference number format.",
      );
      return;
    }
    setLookupError(null);
    // Land on the company page with the reference number; the checker there
    // fetches the real bill in-site (the official portal's security code is
    // typed once on our page). No other website opens.
    onOpenProvider(lookupProvider.id, validation.cleaned);
  };

  const handleChip = (term: string) => {
    // Companies that live in a tab below the grid open that tab
    // instead of searching the grid, where they no longer appear.
    const tabTargets: Record<string, [() => void, string]> = {
      SNGPL: [() => setGasOpen(true), "gas-tab"],
      PTCL: [() => setTelecomOpen(true), "telecom-tab"],
      WASA: [() => setWasaOpen(true), "wasa-tab"],
      "e-Challan": [() => setEchallanOpen(true), "echallan-tab"],
    };
    const target = tabTargets[term];
    if (target) {
      setProviderQuery("");
      target[0]();
      requestAnimationFrame(() =>
        document
          .getElementById(target[1])
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
      return;
    }
    setProviderQuery(term);
    document
      .getElementById("providers")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const lookupInputRef = useRef<HTMLInputElement>(null);
  const handleClearLookupRef = () => {
    setLookupRef("");
    setLookupError(null);
    lookupInputRef.current?.focus();
  };

  // Peak hours: live Pakistan time (Asia/Karachi), checked every 30 s.
  // The clock starts after mount so the server HTML and the first
  // client render match (no hydration mismatch from the live time).
  // Windows come from the single source of truth in
  // src/utils/peakHours.ts (four NEPRA periods).
  const [mounted, setMounted] = useState(false);
  const [pkNow, setPkNow] = useState<Date | null>(null);
  useEffect(() => {
    setMounted(true);
    setPkNow(new Date());
    const timer = window.setInterval(() => setPkNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  const pkParts = pkNow
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "numeric",
        minute: "2-digit",
        hour12: false,
        month: "numeric",
      }).formatToParts(pkNow)
    : [];
  const pkHour = Number(pkParts.find((p) => p.type === "hour")?.value ?? 0);
  const pkMonth = Number(pkParts.find((p) => p.type === "month")?.value ?? 1);
  const peakPeriod = peakPeriodForMonth(pkMonth);
  const inPeak =
    mounted &&
    pkHour >= peakPeriod.startHour &&
    pkHour < peakPeriod.endHour;
  const pkClock = pkNow
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(pkNow)
    : "--:--";

  return (
    <div>
      {/* Hero — Idea 1A: full-bleed Faisal Mosque, Islamabad photo edge to
          edge (left/right screen), transparent header
          overlay it (Header.tsx), centre heading, rectangular search
          bar, quick chips, rectangular stats table. */}
      <section id="bill-checker" className="relative w-full overflow-hidden bg-[#071c36] text-white">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Ali_Mujtaba_WLM2021_FAISAL_MOSQUE_4.jpg/1280px-Ali_Mujtaba_WLM2021_FAISAL_MOSQUE_4.jpg.webp"
          srcSet="https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Ali_Mujtaba_WLM2021_FAISAL_MOSQUE_4.jpg/960px-Ali_Mujtaba_WLM2021_FAISAL_MOSQUE_4.jpg.webp 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Ali_Mujtaba_WLM2021_FAISAL_MOSQUE_4.jpg/1280px-Ali_Mujtaba_WLM2021_FAISAL_MOSQUE_4.jpg.webp 1280w, https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Ali_Mujtaba_WLM2021_FAISAL_MOSQUE_4.jpg/1920px-Ali_Mujtaba_WLM2021_FAISAL_MOSQUE_4.jpg.webp 1920w"
          sizes="100vw"
          alt="Faisal Mosque in Islamabad, Pakistan"
          width={1920}
          height={801}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,28,54,0.78),rgba(7,28,54,0.34)_42%,rgba(7,28,54,0.86))]"
        />
        <div className="relative z-[2] mx-auto flex min-h-[640px] w-full max-w-[1280px] flex-col px-4 pb-9 pt-[128px] sm:px-6 md:min-h-[700px] md:pt-[136px]">
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#cca125]">
              Pakistan Online Portals &amp; Services
            </p>
            <h1 className="font-heading mt-[13px] text-[40px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-[55px] lg:text-[64px]">
              All of Pakistan’s portals,
              <br />
              in one place.
            </h1>
            <p className="mt-[13px] max-w-[620px] text-[15.5px] leading-[1.55] text-white/95">
              Electricity, gas, water, telecom and government online
              services — search official portals, check your bill and go
              straight to the right service.
            </p>
          </div>

          <HeroSearch />

          <div className="mt-[14px] flex flex-wrap justify-center gap-[9px]">
            {["LESCO", "SNGPL", "PTCL", "WASA", "e-Challan"].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleChip(chip)}
                className="rounded-[4px] border border-white/55 bg-[rgba(7,28,54,0.42)] px-[13px] py-2 text-[12.5px] font-bold text-white backdrop-blur-sm transition hover:bg-[rgba(7,28,54,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125]"
              >
                {chip}
              </button>
            ))}
          </div>

          <dl className="mx-auto mt-4 grid w-full max-w-[1060px] grid-cols-2 overflow-hidden rounded-[4px] bg-white/[0.97] text-left text-[#0f172a] sm:grid-cols-4">
            {[
              ["309", "PORTALS & TOOLS"],
              ["11", "DISCO COMPANIES"],
              ["5", "PROVINCES"],
              ["100%", "FREE TO USE"],
            ].map(([big, small], i) => (
              <div
                key={small}
                className={`px-[18px] py-[13px] ${i > 0 ? "border-l border-[#dbe3ee]" : ""} ${i >= 2 ? "max-sm:border-t max-sm:border-[#dbe3ee]" : ""} ${i === 2 ? "max-sm:border-l-0" : ""}`}
              >
                <dd className="font-heading text-[22px] font-extrabold leading-tight text-[#071c36]">
                  {big}
                </dd>
                <dt className="text-[11px] font-bold tracking-[0.04em] text-[#64748b]">
                  {small}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Below-hero content keeps the site container. */}
      <div className="mx-auto w-full max-w-[1060px] space-y-20 px-[18px] pb-12 pt-10 sm:space-y-24 sm:pt-12">
        {/* Bill checker — same lookup logic, rectangular navy/gold panel */}
        <section aria-label="Check your electricity bill" className="rounded-[4px] border border-[#dbe3ee] bg-white p-5 shadow-[0_14px_36px_rgba(7,28,54,0.10)] sm:p-7">
          <h2 className="font-heading text-xl font-extrabold tracking-[-0.01em] text-[#071c36]">
            Check your electricity bill
          </h2>
          <p className="mt-1 text-[13.5px] text-ink-3">
            Choose your company and enter the reference number — your bill will appear here.
          </p>
          <form onSubmit={handleLookupSubmit} className="mt-5">
            <div className="flex flex-col gap-2 rounded-[4px] border border-[#dbe3ee] bg-[#f4f7fb] p-2 sm:flex-row sm:items-center">
              <label className="sr-only" htmlFor="home-company-select">
                Electricity company
              </label>
              <select
                id="home-company-select"
                value={lookupProviderId}
                onChange={(e) => {
                  setLookupProviderId(e.target.value);
                  setLookupError(null);
                }}
                className="min-h-[48px] shrink-0 cursor-pointer rounded-[4px] bg-white py-3 pl-4 pr-9 text-[15px] font-bold text-[#071c36] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125]"
              >
                {FETCH_PROVIDERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <div className="flex min-w-0 flex-1 items-center gap-1 rounded-[4px] bg-white pl-3">
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  ref={lookupInputRef}
                  value={lookupRef}
                  onFocus={ensureWorkerPreconnect}
                  onChange={(e) => {
                    setLookupRef(e.target.value);
                    setLookupError(null);
                  }}
                  placeholder="Reference number"
                  aria-label={spec.label}
                  className="min-w-0 flex-1 bg-transparent py-3 text-lg font-semibold font-mono-tabular text-ink placeholder:text-[15px] placeholder:font-normal placeholder:tracking-normal placeholder:text-ink-3 focus:outline-none"
                />
                {lookupRef.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearLookupRef}
                    aria-label="Clear reference number"
                    className="mr-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#e8eef6] text-[#0b2d54] transition-colors hover:bg-[#d7e2f0]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#cca125] px-8 text-base font-extrabold text-[#071c36] transition hover:brightness-110 active:scale-[0.97] sm:w-auto"
              >
                <span>Check bill</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {lookupError ? (
              <p
                role="alert"
                className="mt-3 flex items-center gap-2 rounded-[4px] bg-oneui-red-soft px-4 py-2 text-sm font-semibold text-oneui-red-text"
              >
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{lookupError}</span>
              </p>
            ) : (
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-ink-3">
                <span>{spec.hint}</span>
                <a
                  href="#providers"
                  className="font-semibold text-[#0b2d54] underline decoration-[#cca125] decoration-2 underline-offset-4 hover:text-[#071c36]"
                >
                  Browse all DISCOs
                </a>
              </p>
            )}
          </form>
          <SavedRefsInline
            trackedBills={visibleTrackedBills}
            onOpenProvider={onOpenProvider}
            lookupProvider={lookupProvider}
            lookupRef={lookupRef}
          />
        </section>

      {/* 2. DISCOs — instant search + filter tabs above the grid; all
          other companies live in the tabs below the grid */}
      <section id="providers" aria-label="Electricity companies" className="scroll-mt-20">
        <div className="flex items-baseline justify-between gap-3 mx-1 mb-[14px]">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
              Electricity Companies (DISCOs)
            </h2>
            <p className="text-[13.5px] font-normal text-ink-3 mt-0.5">
              Search, filter, then tap a company to check its bill — gas, water, telecom and challan companies are in the tabs below
            </p>
          </div>
          <span
            className="text-[13px] font-medium text-ink-3 whitespace-nowrap"
            aria-live="polite"
          >
            {categoryProviders.length}{" "}
            {categoryProviders.length === 1 ? "company" : "companies"}
          </span>
        </div>

        <figure className="mb-4 overflow-hidden rounded-[4px] border border-[#dbe3ee]">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Badshahi_mosque_of_Lahore%2C_Pakistan.jpg/1280px-Badshahi_mosque_of_Lahore%2C_Pakistan.jpg.webp"
            srcSet="https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Badshahi_mosque_of_Lahore%2C_Pakistan.jpg/960px-Badshahi_mosque_of_Lahore%2C_Pakistan.jpg.webp 960w, https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Badshahi_mosque_of_Lahore%2C_Pakistan.jpg/1280px-Badshahi_mosque_of_Lahore%2C_Pakistan.jpg.webp 1280w"
            sizes="(max-width: 1060px) 100vw, 1060px"
            alt="Badshahi Mosque in Lahore, Pakistan"
            width={1280}
            height={847}
            loading="lazy"
            decoding="async"
            className="h-[180px] w-full object-cover object-center sm:h-[240px]"
          />
        </figure>

        <div className="relative mb-3">
          <Search
            className="w-5 h-5 text-ink-3 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label className="sr-only" htmlFor="portal-search">
            Search electricity companies by name
          </label>
          <input
            id="portal-search"
            type="search"
            value={providerQuery}
            onChange={(e) => setProviderQuery(e.target.value)}
            placeholder="Search DISCOs — LESCO, IESCO, HESCO…"
            autoComplete="off"
            className="w-full min-h-[52px] pl-12 pr-12 rounded-2xl bg-white border border-line text-[15px] font-medium text-ink placeholder:text-ink-3 shadow-oneui focus:outline-none focus:border-oneui"
          />
          {providerQuery && (
            <button
              type="button"
              onClick={() => setProviderQuery("")}
              aria-label="Clear portal search"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-full text-ink-3 hover:text-ink hover:bg-surface-3 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filter electricity companies"
          className="flex gap-1 overflow-x-auto rounded-xl bg-[#F1F5F9] border border-line p-1 mb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PORTAL_FILTERS.map((tab) => {
            const active = tab.key === providerTab;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setProviderTab(tab.key)}
                className={`flex-none inline-flex items-center h-9 px-3.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-white text-ink border border-oneui shadow-sm"
                    : "text-ink-2 hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {categoryProviders.length > 0 ? (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {categoryProviders.map((provider) => (
              <CompanyIdentityCard
                key={provider.id}
                provider={provider}
                onOpen={onOpenProvider}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-line shadow-oneui p-8 text-center space-y-3">
            <p className="text-base font-semibold text-ink">
              No DISCOs match
              {providerQuery.trim()
                ? ` “${providerQuery.trim()}”`
                : ""}{" "}
              in {activeFilterLabel}.
            </p>
            <p className="text-sm text-ink-2">
              Try another company name — for example LESCO or IESCO —
              or clear the search to see every DISCO again. Gas, water,
              telecom and e-challan companies are in the tabs below.
            </p>
            <button
              type="button"
              onClick={() => {
                setProviderQuery("");
                setProviderTab("all");
              }}
              className="min-h-[40px] px-5 rounded-full bg-oneui text-white text-sm font-medium inline-flex items-center justify-center hover:bg-oneui-dark transition-colors"
            >
              Show all DISCOs
            </button>
          </div>
        )}

        {/* Telecommunications Companies — L6 Sky Blue Tower light tab (user
            2026-12-16), full width below the DISCO grid, no company
            names on the tab; opens the existing telecom/internet hub. */}
        <button
          type="button"
          onClick={() => setTelecomOpen((v) => !v)}
          aria-expanded={telecomOpen}
          id="telecom-tab"
          aria-label="Telecommunications Companies — mobile, internet and fibre bills"
          className="group relative mt-10 flex h-[172px] w-full items-center gap-3 overflow-hidden rounded-[22px] border border-[#cca125]/50 p-4 text-left text-white shadow-[0_16px_36px_rgba(7,28,54,0.35)] transition-transform hover:-translate-y-0.5 sm:gap-5 sm:p-6"
          style={{
            background:
              "linear-gradient(120deg, #071c36 0%, #0b2d54 58%, #123a68 100%)",
          }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 500 148"
            preserveAspectRatio="xMaxYMid slice"
            aria-hidden="true"
          >
            <defs>
              <filter id="telecom-glow">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <g fill="#ffffff" opacity=".14"><ellipse cx="300" cy="24" rx="34" ry="10"/><ellipse cx="322" cy="18" rx="22" ry="9"/><ellipse cx="452" cy="34" rx="30" ry="9"/><ellipse cx="472" cy="28" rx="18" ry="8"/></g>
            <g fill="#e8c766">
              <circle cx="90" cy="18" r="1.4" />
              <circle cx="210" cy="11" r="1.2" />
              <circle cx="310" cy="20" r="1.5" />
              <circle cx="470" cy="14" r="1.2" />
            </g>
            <g className="telecom-trail-glow" fill="none" strokeLinecap="round" filter="url(#telecom-glow)">
              <path d="M-10 124 C150 46,300 154,510 50" stroke="#cca125" strokeWidth="2.4" opacity=".8" />
              <path d="M-10 140 C180 84,340 164,510 86" stroke="#7ea6d8" strokeWidth="2" opacity=".75" />
              <path d="M-10 106 C140 24,300 128,510 28" stroke="#e8c766" strokeWidth="1.6" opacity=".55" />
            </g>
            {/* Signal packets gliding along the fibre trails (refined
                glare demo 2026-12-16); hidden under reduced motion. */}
            <circle className="telecom-pulse" r="3" fill="#e8c766" color="#e8c766">
              <animateMotion dur="7.6s" repeatCount="indefinite" path="M-10 124 C150 46,300 154,510 50" />
              <animate attributeName="opacity" values="0;.85;.85;0" keyTimes="0;.14;.86;1" dur="7.6s" repeatCount="indefinite" />
            </circle>
            <circle className="telecom-pulse" r="2.4" fill="#ffffff" color="#ffffff">
              <animateMotion dur="7.6s" begin="2.4s" repeatCount="indefinite" path="M-10 140 C180 84,340 164,510 86" />
              <animate attributeName="opacity" begin="2.4s" values="0;.85;.85;0" keyTimes="0;.14;.86;1" dur="7.6s" repeatCount="indefinite" />
            </circle>
            <circle className="telecom-pulse" r="2.5" fill="#cca125" color="#cca125">
              <animateMotion dur="6.4s" begin="1.6s" repeatCount="indefinite" path="M-10 106 C140 24,300 128,510 28" />
              <animate attributeName="opacity" begin="1.6s" values="0;.85;.85;0" keyTimes="0;.14;.86;1" dur="6.4s" repeatCount="indefinite" />
            </circle>
            <circle className="telecom-pulse" r="2.2" fill="#e8c766" color="#e8c766">
              <animateMotion dur="7.6s" begin="4.6s" repeatCount="indefinite" path="M-10 124 C150 46,300 154,510 50" />
              <animate attributeName="opacity" begin="4.6s" values="0;.85;.85;0" keyTimes="0;.14;.86;1" dur="7.6s" repeatCount="indefinite" />
            </circle>
            <g fill="#123a68">
              <rect x="272" y="96" width="36" height="52" />
              <rect x="314" y="108" width="26" height="40" />
              <rect x="446" y="84" width="40" height="64" />
              <rect x="0" y="126" width="500" height="22" />
            </g>
            <g fill="#e8c766" opacity=".9">
              <rect x="282" y="106" width="5" height="6" />
              <rect x="294" y="120" width="5" height="6" />
              <rect x="456" y="96" width="5" height="6" />
              <rect x="470" y="112" width="5" height="6" />
              <rect x="456" y="124" width="5" height="6" />
            </g>
            <g fill="#ffffff" opacity=".85">
              <rect x="322" y="118" width="4" height="5" />
              <rect x="282" y="134" width="4" height="5" />
            </g>
            <g fill="none" stroke="#d7e0ec" strokeWidth="3.2" strokeLinecap="round">
              <path d="M392 148 L412 54 L432 148 M398 118 H426 M403 90 H421 M407 66 H417 M398 118 L421 90 M426 118 L403 90" />
            </g>
            <circle className="telecom-beacon" cx="412" cy="49" r="5.5" fill="#cca125" filter="url(#telecom-glow)" />
            <g fill="none" strokeLinecap="round" filter="url(#telecom-glow)">
              <path className="telecom-arc" d="M392 34a28 28 0 0 1 40 0" stroke="#cca125" strokeWidth="1.6" />
              <path className="telecom-arc telecom-arc-2" d="M380 20a45 45 0 0 1 64 0" stroke="#7ea6d8" strokeWidth="1.6" />
              <path className="telecom-arc telecom-arc-3" d="M368 6a62 62 0 0 1 88 0" stroke="#e8c766" strokeWidth="1.6" />
            </g>
          </svg>
          <span
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(7,28,54,.88), rgba(7,28,54,.45) 52%, transparent 76%)",
            }}
            aria-hidden="true"
          />
          {/* Refined signal glare sweeping through the tab (8s cycle,
              soft band + mint echo; off under reduced motion). */}
          <span className="telecom-glare" aria-hidden="true" />
          <span className="telecom-glare telecom-glare-second" aria-hidden="true" />
          <span className="relative z-[3] grid h-[52px] w-[52px] flex-none place-items-center rounded-[16px] border border-[#cca125]/60 bg-[#071c36]/70 shadow-[0_4px_12px_rgba(7,28,54,0.35)] sm:h-[60px] sm:w-[60px] sm:rounded-[19px]">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#cca125" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 21 8 8h8l-4 13M9.4 14h5.2M10.4 10.5h3.2" />
              <path d="M5.5 5.5a9 9 0 0 1 13 0" />
            </svg>
          </span>
          <span className="relative z-[3] min-w-0 ">
            <span className="mb-1 block whitespace-nowrap text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#e8c766]">
              Check bill · Free
            </span>
            <span className="block max-w-[148px] sm:max-w-none text-[14px] sm:text-[23px] font-bold leading-[1.12] tracking-[-0.02em]">
              Telecommunications Companies
            </span>
            <span className="mt-2.5 flex flex-nowrap gap-1.5">
              {["Mobile", "Internet", "Fibre"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-[4px] border border-white/35 bg-white/10 px-2.5 py-1.5 text-[10px] sm:px-3 sm:text-[10.5px] font-bold text-white"
                >
                  {chip}
                </span>
              ))}
            </span>
          </span>
          <span className="relative z-[3] ml-auto flex-none rounded-[4px] bg-[#cca125] whitespace-nowrap px-2.5 py-2 text-[11px] sm:text-[12.5px] font-extrabold text-[#071c36] shadow-[0_8px_18px_rgba(204,161,37,0.35)] transition-transform group-hover:translate-x-0.5 sm:px-[17px] sm:py-[11px]">
            {telecomOpen ? "Close ↑" : "View companies ↓"}
          </span>
        </button>
        {telecomOpen && (
          <div className="mt-4 rounded-[4px] border border-[#d7e0ec] border-t-[3px] border-t-[#0b2d54] bg-surface p-4 sm:p-5">
            <TelecomCompanies includeWiTribe />
            <a href={toHref("/internet-bills/")} className="mt-4 inline-flex text-[13px] font-bold text-[#0b2d54] underline decoration-[#cca125] decoration-2 underline-offset-4">Open Telecommunications Companies hub →</a>
          </div>
        )}

        {/* Gas Companies tab — SNGPL/SSGC cards live only here, below
            the DISCO grid (user 2026-12-23), same pattern as telecom. */}
        <button
          type="button"
          id="gas-tab"
          onClick={() => setGasOpen((v) => !v)}
          aria-expanded={gasOpen}
          aria-label="Gas Companies — SNGPL and SSGC gas bills"
          className="group mt-4 flex w-full scroll-mt-24 items-center gap-3 rounded-[4px] border border-[#cca125]/50 p-4 text-left text-white shadow-[0_16px_36px_rgba(7,28,54,0.35)] transition-transform hover:-translate-y-0.5 sm:gap-5 sm:p-6"
          style={{
            background:
              "linear-gradient(120deg, #071c36 0%, #0b2d54 58%, #123a68 100%)",
          }}
        >
          <span className="grid h-[52px] w-[52px] flex-none place-items-center rounded-[4px] border border-[#cca125]/60 bg-[#071c36]/70 sm:h-[60px] sm:w-[60px]">
            <Flame className="h-7 w-7 text-[#cca125]" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="mb-1 block text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#e8c766] sm:text-[10px]">
              Check bill · Free
            </span>
            <span className="block text-[17px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[23px]">
              Gas Companies
            </span>
            <span className="mt-1 block text-[12.5px] font-medium text-white/75">
              SNGPL and SSGC — sui gas bills
            </span>
          </span>
          <span className="ml-auto flex-none whitespace-nowrap rounded-[4px] bg-[#cca125] px-2.5 py-2 text-[11px] font-extrabold text-[#071c36] shadow-[0_8px_18px_rgba(204,161,37,0.35)] transition-transform group-hover:translate-x-0.5 sm:px-[17px] sm:py-[11px] sm:text-[12.5px]">
            {gasOpen ? "Close ↑" : "View companies ↓"}
          </span>
        </button>
        {gasOpen && (
          <div className="mt-4 rounded-[4px] border border-[#d7e0ec] border-t-[3px] border-t-[#0b2d54] bg-surface p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
              {gasProviders.map((provider) => (
                <CompanyIdentityCard
                  key={provider.id}
                  provider={provider}
                  onOpen={onOpenProvider}
                />
              ))}
            </div>
            <a href={toHref("/gas-bills/")} className="mt-4 inline-flex text-[13px] font-bold text-[#0b2d54] underline decoration-[#cca125] decoration-2 underline-offset-4">Open Gas Bills hub →</a>
          </div>
        )}

        {/* Water & Sanitation tab — WASA cards live only here, below the
            main grid (user 2026-12-23), same pattern as telecom. */}
        <button
          type="button"
          id="wasa-tab"
          onClick={() => setWasaOpen((v) => !v)}
          aria-expanded={wasaOpen}
          aria-label="Water and Sanitation Companies — WASA, KWSC and Suthra Punjab bills"
          className="group mt-4 flex w-full scroll-mt-24 items-center gap-3 rounded-[4px] border border-[#cca125]/50 p-4 text-left text-white shadow-[0_16px_36px_rgba(7,28,54,0.35)] transition-transform hover:-translate-y-0.5 sm:gap-5 sm:p-6"
          style={{
            background:
              "linear-gradient(120deg, #071c36 0%, #0b2d54 58%, #123a68 100%)",
          }}
        >
          <span className="grid h-[52px] w-[52px] flex-none place-items-center rounded-[4px] border border-[#cca125]/60 bg-[#071c36]/70 sm:h-[60px] sm:w-[60px]">
            <Droplets className="h-7 w-7 text-[#cca125]" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="mb-1 block text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#e8c766] sm:text-[10px]">
              Check bill · Free
            </span>
            <span className="block text-[17px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[23px]">
              Water &amp; Sanitation Companies
            </span>
            <span className="mt-1 block text-[12.5px] font-medium text-white/75">
              WASA by city, KWSC Karachi and Suthra Punjab sanitation
            </span>
          </span>
          <span className="ml-auto flex-none whitespace-nowrap rounded-[4px] bg-[#cca125] px-2.5 py-2 text-[11px] font-extrabold text-[#071c36] shadow-[0_8px_18px_rgba(204,161,37,0.35)] transition-transform group-hover:translate-x-0.5 sm:px-[17px] sm:py-[11px] sm:text-[12.5px]">
            {wasaOpen ? "Close ↑" : "View companies ↓"}
          </span>
        </button>
        {wasaOpen && (
          <div className="mt-4 rounded-[4px] border border-[#d7e0ec] border-t-[3px] border-t-[#0b2d54] bg-surface p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
              {wasaProviders.map((provider) => (
                <CompanyIdentityCard
                  key={provider.id}
                  provider={provider}
                  onOpen={onOpenProvider}
                />
              ))}
            </div>
            <a href={toHref("/water-bills/")} className="mt-4 inline-flex text-[13px] font-bold text-[#0b2d54] underline decoration-[#cca125] decoration-2 underline-offset-4">Open Water Bills hub →</a>
          </div>
        )}

        {/* e-Challan tab — e-challan cards live only here, below the
            main grid (user 2026-12-23), same pattern as telecom. */}
        <button
          type="button"
          id="echallan-tab"
          onClick={() => setEchallanOpen((v) => !v)}
          aria-expanded={echallanOpen}
          aria-label="e-Challan and Vehicle — traffic challan and vehicle record checks"
          className="group mt-4 flex w-full scroll-mt-24 items-center gap-3 rounded-[4px] border border-[#cca125]/50 p-4 text-left text-white shadow-[0_16px_36px_rgba(7,28,54,0.35)] transition-transform hover:-translate-y-0.5 sm:gap-5 sm:p-6"
          style={{
            background:
              "linear-gradient(120deg, #071c36 0%, #0b2d54 58%, #123a68 100%)",
          }}
        >
          <span className="grid h-[52px] w-[52px] flex-none place-items-center rounded-[4px] border border-[#cca125]/60 bg-[#071c36]/70 sm:h-[60px] sm:w-[60px]">
            <ReceiptText className="h-7 w-7 text-[#cca125]" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="mb-1 block text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#e8c766] sm:text-[10px]">
              Check challan · Free
            </span>
            <span className="block text-[17px] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[23px]">
              e-Challan &amp; Vehicle
            </span>
            <span className="mt-1 block text-[12.5px] font-medium text-white/75">
              Traffic challan checks and vehicle record verification
            </span>
          </span>
          <span className="ml-auto flex-none whitespace-nowrap rounded-[4px] bg-[#cca125] px-2.5 py-2 text-[11px] font-extrabold text-[#071c36] shadow-[0_8px_18px_rgba(204,161,37,0.35)] transition-transform group-hover:translate-x-0.5 sm:px-[17px] sm:py-[11px] sm:text-[12.5px]">
            {echallanOpen ? "Close ↑" : "View portals ↓"}
          </span>
        </button>
        {echallanOpen && (
          <div className="mt-4 rounded-[4px] border border-[#d7e0ec] border-t-[3px] border-t-[#0b2d54] bg-surface p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
              {echallanProviders.map((provider) => (
                <CompanyIdentityCard
                  key={provider.id}
                  provider={provider}
                  onOpen={onOpenProvider}
                />
              ))}
            </div>
            <a href={toHref("/vehicle-challan/")} className="mt-4 inline-flex text-[13px] font-bold text-[#0b2d54] underline decoration-[#cca125] decoration-2 underline-offset-4">Open Vehicle &amp; Challan Checks hub →</a>
          </div>
        )}
      </section>


      {/* Bill hubs — telecom is behind its blue tab above, not a default card */}
      <section aria-label="Bill hubs">
        <SectionHead
          eyebrow="All Your Bills"
          title={
            <>
              Every Bill, <span className="text-[#0b2d54] underline decoration-[#cca125] decoration-4 underline-offset-4">One Place</span>
            </>
          }
          intro="Electricity, gas, water and civic services — each hub explains who supplies it, what it costs and where to check it."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {HUB_CARDS.map((hub) => (
            <a
              key={hub.href}
              href={toHref(hub.href)}
              className="disco-card group bg-surface rounded-[22px] border border-slate-200/80 dark:border-line shadow-sm p-5 space-y-1.5 text-left"
            >
              <h3 className="text-base font-semibold text-ink group-hover:text-oneui-text transition-colors">
                {hub.title}
              </h3>
              <p className="text-sm text-ink-2 leading-relaxed">{hub.text}</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui-text pt-1">
                Open hub
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          ))}
          <a
            href={toHref("/help-center/")}
            className="disco-card group bg-surface rounded-[22px] border border-slate-200/80 dark:border-line shadow-sm p-5 space-y-1.5 text-left"
          >
            <h3 className="text-base font-semibold text-ink group-hover:text-oneui-text transition-colors">
              Help Center
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Every utility helpline, SMS code and complaint portal — 118,
              1199, 1218, 1334, 1139 and the regulators — in one searchable
              table.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui-text pt-1">
              Search helplines
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>

      {/* Government & citizen services — the 5-portal hub: live search
          across all 177 institutions, then one card per portal. */}
      <section aria-label="Government and citizen services" className="space-y-8">
        <SectionHead
          eyebrow="Government Services"
          title={
            <>
              Government &amp; Citizen Services,{" "}
              <span className="text-[#0b2d54] underline decoration-[#cca125] decoration-4 underline-offset-4">
                All of Pakistan
              </span>
            </>
          }
          intro="Federal and provincial services in one place — land record, licences, results, jobs and welfare. Every page links to the department's own official portal; PakPortalOnline runs none of these services."
        />
        <Suspense
          fallback={
            <div className="space-y-3">
              <div className="search-bar flex min-w-0 items-center gap-1 rounded-full py-1.5 pl-6 pr-1.5">
                <input
                  type="search"
                  disabled
                  placeholder='Search all services — try "Fard", "Vehicle", "e-Stamp", "LESCO", "PPSC", "e-Pay", "IMEI"…'
                  aria-label="Search all government services"
                  className="min-w-0 flex-1 bg-transparent py-3 text-base font-medium text-ink placeholder:font-normal placeholder:text-ink-3 focus:outline-none"
                />
                <span className="search-bar-seg hidden cursor-default min-[420px]:block" aria-hidden="true">
                  All
                </span>
                <span className="search-bar-btn" aria-hidden="true">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-ink-3">
                Search 177 government services across Pakistan — by name,
                acronym or task.
              </p>
            </div>
          }
        >
          <HubSearch />
        </Suspense>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {PORTAL_CARDS.map((portal, i) => (
            <a
              key={portal.href}
              href={toHref(portal.href)}
              className="portal-card portal-4c disco-card group relative flex flex-col overflow-hidden text-left"
            >
              {/* 4C Vertical Index Rail (user 2026-12-15): rotated
                  index rail, centred emblem watermark, ruled stats,
                  underlined CTA. Hover: lift, gold border, rail
                  turns gold. */}
              <span className="portal-4c-rail" aria-hidden="true">
                <span>{String(i + 1).padStart(2, "0")} — {portal.eyebrow}</span>
              </span>
              <img
                src={publicAsset(portal.emblem)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="portal-4c-wm"
              />
              <span className="portal-4c-body relative z-[2] flex flex-1 flex-col">
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="medallion inline-flex h-11 w-11 shrink-0 items-center justify-center p-2">
                    <img
                      src={publicAsset(portal.emblem)}
                      alt={`${portal.title} government emblem`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <h3 className="font-display min-w-0 text-[24px] font-extrabold leading-tight tracking-tight text-[#0b2d54]">
                    {portal.title}
                  </h3>
                </span>
                <span className="portal-4c-rule" aria-hidden="true" />
                <p className="flex-1 text-[14px] leading-relaxed line-clamp-3 text-[#43536b]">
                  {portal.text}
                </p>
                <span className="portal-4c-stats mt-3 grid grid-cols-3">
                  <span className="portal-4c-stat min-w-0">
                    <b>{portal.count}</b>
                    <span>Services</span>
                  </span>
                  <span className="portal-4c-stat min-w-0">
                    <b>{portal.categories}</b>
                    <span>Groups</span>
                  </span>
                  <span className="portal-4c-stat min-w-0">
                    <b>Free</b>
                    <span>No login</span>
                  </span>
                </span>
                <span className="portal-4c-cta mt-3 inline-flex items-center gap-1.5 text-[14px] font-extrabold text-[#0b2d54]">
                  <u>Open portal</u>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </a>
          ))}
          <a
            href={toHref("/disclaimer/")}
            className="disco-card group bg-surface rounded-[22px] border border-slate-200/80 dark:border-line shadow-sm p-6 space-y-2 text-left"
          >
            <h3 className="text-[17px] font-semibold text-ink group-hover:text-oneui-text transition-colors">
              Independent directory
            </h3>
            <p className="text-[14px] text-ink-2 leading-relaxed line-clamp-4">
              PakPortalOnline is an independent information &amp; utility platform —
              not affiliated with any federal or provincial government
              department. Every portal link opens the department&apos;s own
              official website.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui-text pt-1">
              Read the disclaimer
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>

      {/* 5. Auto-saved references */}
      {(recentRefs.length > 0 || visibleTrackedBills.length > 0) && (
        <section
          aria-label="Auto-saved bill references"
          className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold tracking-[-0.01em]">
                Auto-Saved References
              </h2>
              <p className="text-xs sm:text-sm text-ink-2">
                One-tap duplicate bill check for your saved electricity
                accounts
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("status")}
              className="min-h-[36px] px-3.5 rounded-full bg-oneui-soft text-oneui-text text-xs font-medium inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              <span>Manage All ({visibleTrackedBills.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {visibleTrackedBills.slice(0, 4).map((bill) => (
              <button
                key={bill.id}
                type="button"
                onClick={() =>
                  onOpenProvider(bill.providerId, bill.referenceNumber)
                }
                className="p-4 rounded-2xl bg-surface-2 border border-line hover:border-oneui text-left transition-colors space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 min-w-0">
                    {providerById(bill.providerId) && (
                      <ProviderLogo
                        provider={providerById(bill.providerId)!}
                        size={24}
                      />
                    )}
                    <span className="text-xs font-medium text-oneui-text truncate">
                      {bill.providerName}
                    </span>
                  </span>
                  <span className="text-xs font-mono-tabular font-semibold text-ink shrink-0">
                    {formatPKR(bill.amount)}
                  </span>
                </div>
                <div className="text-sm font-medium truncate text-ink">
                  {bill.nickname}
                </div>
                <div className="flex items-center justify-between text-xs text-ink-3">
                  <span className="font-mono-tabular truncate">
                    {bill.referenceNumber}
                  </span>
                  <span className="inline-flex items-center gap-1 shrink-0 ml-2">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    <span>{bill.dueDate.slice(5)}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}


      {/* 7. Bill & Slab Estimator */}
      <section aria-label="Electricity bill and slab estimator" className="space-y-8">
        <SectionHead
          eyebrow="Estimate"
          title={
            <>
              Electricity Bill &amp; <span className="text-[#0b2d54] underline decoration-[#cca125] decoration-4 underline-offset-4">Slab Estimator</span>
            </>
          }
          intro="Type your units — or two meter readings — and see what the month should cost: energy, fixed charge, adjustments and taxes, line by line, on the current NEPRA tariff. The total updates as you type."
        />
        <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
          <EstimatorPanel idPrefix="estimator" />
        </div>
      </section>

      {/* 8. Peak hours */}
      <section aria-label="Electricity peak hours" className="space-y-8">
        <SectionHead
          eyebrow="Daily Info"
          title={
            <>
              Electricity Peak Hours <span className="text-oneui-text">Schedule</span>
            </>
          }
          intro="On time-of-use meters, units consumed during peak hours are billed at a higher rate. This block checks the clock for you — Pakistan time, updated live."
        />
        <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8 space-y-6">
          <div
            role="status"
            className="flex items-center gap-3 bg-surface-2 rounded-2xl border border-line px-4 py-3"
          >
            <span
              aria-hidden="true"
              className={`w-3 h-3 rounded-full shrink-0 ${
                inPeak ? "bg-oneui-red live-dot" : "bg-oneui-green"
              }`}
            />
            <div className="min-w-0">
              <div className="text-sm font-medium text-ink">
                {!mounted
                  ? "Checking Pakistan time…"
                  : inPeak
                    ? "Peak hours are on right now — electricity costs more per unit."
                    : "Off-peak right now — the cheaper window is open."}
              </div>
              <div className="text-xs text-ink-3">
                {mounted
                  ? `${peakPeriod.label} schedule · Pakistan time (Asia/Karachi).`
                  : "Pakistan time (Asia/Karachi)."}
              </div>
            </div>
            <span className="text-xs font-mono-tabular font-semibold text-ink-3 ml-auto shrink-0">
              {pkClock} PKT
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PEAK_PERIODS.map((period) => {
              const current = mounted && period.label === peakPeriod.label;
              return (
                <div
                  key={period.label}
                  className="bg-surface-2 rounded-2xl border border-line p-5 space-y-2"
                >
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="w-11 h-11 rounded-[12px] bg-oneui-amber-soft text-oneui-amber-text inline-flex items-center justify-center">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-base font-medium text-ink">
                      {period.label}
                    </span>
                    {current && (
                      <span className="ml-auto text-xs font-medium text-oneui-text bg-oneui-soft rounded-full px-3 py-1">
                        Current season
                      </span>
                    )}
                  </div>
                  <div className="text-xl font-semibold font-mono-tabular text-ink">
                    {peakHoursLabel(period)}
                  </div>
                  <p className="text-xs text-ink-3">{period.monthsLabel}</p>
                  <p className="text-sm text-ink-2">{period.blurb}</p>
                </div>
              );
            })}
          </div>

          <div>
            <h3 className="text-base font-medium text-ink mb-3">
              Ways to pay less during peak hours
            </h3>
            <ul className="space-y-3 text-sm text-ink-2">
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui-text" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Shift the heavy loads.</strong>{" "}
                  Run the washing machine, iron, water motor and dishwasher
                  outside the peak window — the same work costs less a few hours
                  later.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui-text" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Choose inverter appliances.</strong>{" "}
                  Inverter ACs, fridges and fans sip power instead of gulping
                  it, which matters most when every unit is priced at the peak
                  rate.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui-text" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Pre-cool before peak.</strong>{" "}
                  Run the AC a little cooler in the late afternoon, then raise
                  the thermostat during peak — the room holds its cool while the
                  meter slows down.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui-text" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Mind the silent draws.</strong>{" "}
                  Geysers, old freezers and rooms lit for nobody add up fastest
                  at peak prices; a quick walk-through at 7 PM pays for itself.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Helpline shortcuts */}
      <section aria-label="Helpline shortcuts">
        <div className="glow-card rounded-[4px] border border-[#cca125]/40 p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#e8c766]">
              Electricity Help
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.01em] text-white">
              Helplines &amp; Reference Guides
            </h2>
            <p className="text-sm text-slate-300">
              Need help finding your 14-digit reference number, SMS alert code,
              or official complaint helpline?
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("help")}
            className="w-full min-h-[42px] px-5 py-2 rounded-full border border-[#cca125]/60 bg-transparent text-[#f3dfa7] hover:bg-[#cca125]/15 font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Headphones className="w-4 h-4" aria-hidden="true" />
            <span>View Help Center &amp; Helplines</span>
          </button>
        </div>
      </section>

      {/* 10. Latest Bill Guides — article cards (restored Push 12 teaser, reborn as guide cards) */}
      <section aria-label="Latest bill guides" className="space-y-8">
        <SectionHead
          eyebrow="Bill Guides"
          title={
            <>
              Latest <span className="text-oneui-text">Bill Guides</span>
            </>
          }
          intro="Six plain-language guides to reading your bill, staying protected and dealing with the companies."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUIDE_CARDS.map((card) => (
            <a
              key={card.path}
              href={toHref(card.path)}
              className="disco-card group bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm overflow-hidden flex flex-col text-left"
            >
              <img
                src={publicAsset(card.cover)}
                alt={card.title}
                width={800}
                height={450}
                loading="lazy"
                className="h-36 sm:h-40 w-full object-cover shrink-0"
              />
              <div className="p-5 space-y-2.5 flex flex-col flex-1">
                <span
                  className={`self-start inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.08em] ${card.pillClass}`}
                >
                  {card.pill}
                </span>
                <h3 className="text-base font-semibold leading-snug tracking-[-0.01em] text-ink group-hover:text-oneui-text transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-ink-2 leading-relaxed line-clamp-2">
                  {card.excerpt}
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-2 border-t border-line px-5 py-3.5">
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-3">
                  <CalendarDays
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  />
                  3 Dec 2026 · PakPortalOnline
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui-text">
                  Read the guide
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="text-center">
          <a
            href={toHref("/guides/")}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-lg border border-line bg-surface text-sm font-medium text-ink-2 hover:border-oneui hover:text-oneui-text transition-colors"
          >
            Browse all bill guides
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 11. FAQs — same component and look as the DISCO pages' FAQ
          section (shared FaqAccordion). Content is the home's own 10
          items, unchanged and in their existing order. */}
      <section aria-label="Frequently asked questions" className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
          Frequently asked questions
        </h2>
        <FaqAccordion
          items={FAQ_ITEMS.map((item) => ({ q: item.q, a: item.body }))}
        />
      </section>

      {/*
        12. Sources + exact updated date (2026-12-23 QA gate) — the
        home page previously had neither. Both official links already
        appear on this page (PITC in the footer/checker flow, NEPRA
        beside the estimator); the date matches the home record's
        JSON-LD dateModified and sitemap lastmod.
      */}
      <p className="text-xs text-ink-3">
        Last updated:{" "}
        <time dateTime={TEMPLATE_CONTENT_DATE}>
          {formatUpdatedDate(TEMPLATE_CONTENT_DATE)}
        </time>
      </p>
      <SourcesBlock
        date={TEMPLATE_CONTENT_DATE}
        note="Duplicate electricity bills come from the official PITC portal; tariff and adjustment figures follow NEPRA. Each provider, guide and institution page lists its own official sources."
        sources={[
          {
            label: "PITC official bill portal — duplicate DISCO bills",
            href: "https://bill.pitc.com.pk",
          },
          {
            label: "NEPRA — tariff and adjustments",
            href: "https://www.nepra.org.pk",
          },
        ]}
      />
      </div>
    </div>
  );
}
