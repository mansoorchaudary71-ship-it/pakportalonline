/**
 * Hub core — light shared hub code (perf split 2026-12-25).
 *
 * Portal list pages (homepage -> Punjab Government etc.) only need the
 * portal meta, the institution CARDS and PortalPage. They must not
 * download every institution's full page content, the search index or
 * the official-app data — those live behind hubTypes.ts /
 * InstitutionPage and load only on an institution page.
 *
 * This module therefore holds only: hub types, categories, the
 * disclaimer, the light portal sibling list and buildPortalRecord.
 * The full HUB_PORTALS metas + institution builders stay in
 * hubTypes.ts, which re-exports everything here so existing imports
 * keep working.
 */

import type { ContentBlock, RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { PortalPage } from "../../components/hub/PortalPage";

/* ------------------------------------------------------------------ */
/* Portals + categories                                                */
/* ------------------------------------------------------------------ */

export type HubPortalId = "pak" | "punjab" | "sindh" | "kpk" | "balochistan" | "ajk" | "gb";

export interface HubPortalMeta {
  id: HubPortalId;
  /** Portal name, e.g. "Pakistan — Federal & Nationwide". */
  name: string;
  /** Short label for cards/tabs, e.g. "Pakistan". */
  short: string;
  /** Portal route path. */
  path: string;
  /**
   * Original state/provincial emblem image (verified SVG in
   * public/emblems/, Wikimedia Commons originals — see
   * ~delivery-notes/hub-v2-emblems-reference-2026-12-10.md).
   * Referenced at /emblems/<name>.svg — never hotlinked, never
   * recoloured or cropped. Shown on a white/light badge only (the art
   * is dark green and vanishes on a dark-green chip).
   */
  emblem: string;
  /** <title> (unique, under ~60 chars). */
  title: string;
  /** meta description (unique, under ~160 chars). */
  description: string;
  /** Portal intro paragraphs (verified facts only). */
  intro: string[];
  /** Verified real-world photo (Wikimedia Commons, credited in the
   *  caption) shown between intro[0] and intro[1]. Same shape as
   *  HubInstitution.photo. Omit where no verified free image exists. */
  photo?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    variant?: "wide" | "card" | "inset";
    /** Insert after this many intro paragraphs (default 1). */
    after?: number;
  };
  /** Portal FAQs (only questions the verified facts can answer). */
  faqs: Array<{ q: string; a: string }>;
  /**
   * One contextual sentence with an internal link, rendered after the
   * intro paragraphs (e.g. a backlink to a rewritten institution page).
   */
  introLink?: { before: string; label: string; href: string; after: string };
  /**
   * Honest last-content-change date (YYYY-MM-DD) for the sitemap
   * <lastmod>. Set only when the portal page itself changed.
   */
  lastUpdated?: string;
  /** Per-portal og:image, site-relative (defaults to og-default.png). */
  ogImage?: string;
  /** Custom FAQ section heading (unique per portal). */
  faqHeading?: string;
  /**
   * Cluster sections for the unfiltered portal view (2026-12-13 hub
   * rewrite): cards are grouped under real cluster headings with a
   * short description, in this order. Categories not listed fall back
   * to HUB_CATEGORIES order with the category label as heading.
   */
  clusters?: Array<{
    /** One or more categories grouped under this heading. */
    categories: HubCategory[];
    heading: string;
    description: string;
    /**
     * 1–3 contextual in-prose links to anchor spoke pages, rendered
     * under the cluster description (2026-12-13 pilot pre-push fix).
     */
    anchorLinks?: Array<{
      before: string;
      label: string;
      href: string;
      after: string;
    }>;
  }>;
  /** Official sources for the hub page itself (visible Sources section). */
  sources?: Array<{ label: string; href: string }>;
}

/** Light portal list for sibling pills — id/short/path only, so the
 * portal index chunks never carry every portal's full meta. Keep in
 * sync with HUB_PORTALS in hubTypes.ts (hubSsr asserts the generated
 * portal indexes match the full data at build time). */
export const PORTAL_SIBLINGS: Array<{
  id: HubPortalId;
  short: string;
  path: string;
}> = [
  { id: "pak", short: "Pakistan", path: "/pak-portal/" },
  { id: "punjab", short: "Punjab", path: "/punjab-portal/" },
  { id: "sindh", short: "Sindh", path: "/sindh-portal/" },
  { id: "kpk", short: "Khyber Pakhtunkhwa", path: "/kpk-portal/" },
  { id: "balochistan", short: "Balochistan", path: "/balochistan-portal/" },
  { id: "ajk", short: "AJK", path: "/ajk-portal/" },
  { id: "gb", short: "Gilgit-Baltistan", path: "/gb-portal/" },
];

/* ------------------------------------------------------------------ */
/* Categories (the filter tabs + on-page badge)                        */
/* ------------------------------------------------------------------ */

/**
 * One category per topical cluster (2026-12-13 taxonomy fix). The
 * label is the short, plain badge shown on the institution page, the
 * portal card and the search result — it must say what the service
 * actually is (a welfare card is "Welfare & Cash Support", never
 * "Municipal & Citizen Portals"; a BISE result is "Board Results",
 * never "Jobs"). `short` is the filter-tab wording.
 */
export type HubCategory =
  | "utilities"
  | "welfare"
  | "health"
  | "boards"
  | "scholarships"
  | "jobs"
  | "land"
  | "transport"
  | "tax"
  | "services"
  | "complaints"
  | "verification";

/** In-content schematic diagram ids (inline SVG, src/data/hub/diagrams.ts).
 * One per institution page at most, only where it helps the user find the
 * input the official portal asks for. All diagrams are schematic only,
 * with fictitious numbers, captioned as samples — never a real document.
 *
 * v2.1 (2026-12-11): every document TYPE has its own layout — bills,
 * receipts, roll slips, challans, cards, forms and certificates no
 * longer share one template. Within a type, per-board / per-authority /
 * per-scheme variants differ in the verified details (board name, form
 * number, fee, key inputs). Retired v2 ids: bill-reference, challan-psid,
 * health-card (no real card number exists — the verified check is CNIC
 * by SMS), land-fard, licence-card, tax-form, loan-form,
 * scholarship-form, roll-number-slip. */
export type DiagramId =
  | "bill-electric"
  | "bill-gas"
  | "bill-water"
  | "parcel-receipt"
  | "roll-bbte-quetta"
  | "roll-bbise-quetta"
  | "roll-kpbte"
  | "roll-kpttb"
  | "roll-pbte"
  | "roll-pec"
  | "roll-sbte-karachi"
  | "roll-sindh-ttb"
  | "roll-bise-peshawar"
  | "roll-bise-abbottabad"
  | "roll-bise-mardan"
  | "roll-bise-swat"
  | "roll-bise-bannu"
  | "roll-bise-kohat"
  | "roll-bise-malakand"
  | "roll-bise-dikhan"
  | "roll-bise-lahore"
  | "roll-bise-rawalpindi"
  | "roll-bise-multan"
  | "roll-bise-faisalabad"
  | "roll-bise-gujranwala"
  | "roll-bise-bahawalpur"
  | "roll-bise-sargodha"
  | "roll-bise-sahiwal"
  | "roll-bise-dgkhan"
  | "roll-biek-karachi"
  | "roll-bsek-karachi"
  | "roll-bise-hyderabad"
  | "roll-bise-sukkur"
  | "roll-bise-larkana"
  | "roll-bise-mirpurkhas"
  | "challan-traffic-kp"
  | "challan-traffic-sindh"
  | "challan-32a-punjab"
  | "challan-32a-sindh"
  | "challan-32a-balochistan"
  | "challan-32a-kp"
  | "psid-fpsc"
  | "psid-kppsc"
  | "psid-spsc"
  | "psid-ppsc"
  | "psid-bpsc"
  | "psid-epay-punjab"
  | "psid-epay-sindh"
  | "cnic-card"
  | "eobi-card"
  | "fard-punjab"
  | "fard-kp"
  | "fard-sindh"
  | "fard-balochistan"
  | "fard-pulse"
  | "licence-punjab"
  | "licence-kp"
  | "licence-sindh"
  | "licence-quetta"
  | "licence-food"
  | "tax-fbr-atl"
  | "tax-bst03"
  | "tax-kst03"
  | "tax-pra"
  | "tax-sst03"
  | "loan-housing"
  | "loan-business-pmyb"
  | "loan-business-ehsaas"
  | "loan-akhuwat"
  | "loan-asaan-karobar"
  | "loan-apni-chhat"
  | "scholarship-beef"
  | "scholarship-hec"
  | "scholarship-wwf"
  | "scholarship-honhaar"
  | "scholarship-peef"
  | "scholarship-sef"
  | "imei-phone"
  | "prize-bond"
  | "domicile-receipt"
  | "vehicle-reg-balochistan"
  | "vehicle-reg-kp"
  | "degree-certificate"
  | "tracking-receipt"
  | "himmat-flow";

export const HUB_CATEGORIES: Array<{
  id: HubCategory | "all";
  label: string;
  short: string;
}> = [
  { id: "all", label: "All Institutions", short: "All" },
  { id: "utilities", label: "Utility Bills", short: "Utility Bills" },
  { id: "welfare", label: "Welfare & Cash Support", short: "Welfare" },
  { id: "health", label: "Health & Insurance", short: "Health" },
  { id: "boards", label: "Board Results", short: "Boards" },
  { id: "scholarships", label: "Scholarships & Students", short: "Scholarships" },
  { id: "jobs", label: "Jobs & Courses", short: "Jobs & Courses" },
  { id: "land", label: "Land & Revenue", short: "Land & Revenue" },
  { id: "transport", label: "Transport & Vehicle", short: "Transport" },
  { id: "tax", label: "Tax, Business & Payments", short: "Tax & Business" },
  { id: "services", label: "ID & Everyday Services", short: "Everyday Services" },
  { id: "complaints", label: "Complaints & Helplines", short: "Complaints" },
  { id: "verification", label: "Professional Verification", short: "Verification" },
];

export function categoryLabel(id: HubCategory): string {
  return HUB_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

/* ------------------------------------------------------------------ */
/* Institution data                                                    */
/* ------------------------------------------------------------------ */

/**
 * One card on a portal page. Already-live pages (the 28 existing bill /
 * vehicle pages) are cards only — their pages are NOT rebuilt; the card
 * links to the existing route.
 */
export interface HubCard {
  /** Display name, e.g. "PTA DIRBS — IMEI Check". */
  name: string;
  /** Short name for compact cards, e.g. "PTA DIRBS". */
  shortName: string;
  /** Owning department / company. */
  dept: string;
  category: HubCategory;
  /** "A" = Instant Check (the 10 verified DISCO pages only). "B" = Official Portal. */
  mode: "A" | "B";
  /** Internal route path (trailing slash). */
  path: string;
  /** One-line verified blurb for the card. */
  blurb: string;
  /** Search keywords (name, acronym, task words). */
  keywords: string;
  /** True when this card's page is newly built by the hub (vs already live). */
  isNew?: boolean;
}

/** A new institution page: a HubCard plus the verified page content. */
export interface HubInstitution extends HubCard {
  /** URL slug (no slashes), e.g. "pta-dirbs-imei-check". */
  slug: string;
  portal: HubPortalId;
  /** Official portal URL (verified 10 Dec 2026). Omitted only for
   * app-only services, which have no website (Zama KP). */
  officialUrl?: string;
  /** Short official host label for the CTA, e.g. "dirbs.pta.gov.pk". */
  officialLabel?: string;
  /**
   * Internal CTA instead of an external portal link — for guide pages
   * whose useful next step is another page on this site (e.g. the WSSC
   * hub page routes to the WSSP Peshawar bill page). When set, the
   * external CTA is not rendered.
   */
  ctaInternal?: { label: string; href: string };
  /** App-only service (no website) — Zama KP. */
  isAppOnly?: boolean;
  /** Guide-only page: no online lookup exists (Balochistan land, WSSC hub). */
  isGuideOnly?: boolean;
  /** Information-only page: no check portal exists (NHMP, RAAST, BoR Punjab). */
  isInfoOnly?: boolean;
  /**
   * Index-verified only: the official address is confirmed by indexed
   * official pages / recent guides; the direct fetch failed from the
   * research network (NOT proof of absence). Flagged on the page; a
   * live-browser re-check is recommended before push.
   */
  indexVerified?: boolean;
  /** <title> (unique, under ~60 chars). */
  title: string;
  /** meta description (unique, under ~160 chars). */
  description: string;
  /** Verified overview paragraphs (2–4). */
  intro: string[];
  /** Verified real-world photo (Wikimedia Commons, credited in the
   *  caption) shown between the intro sections. Omit where no
   *  verified free image exists — never fill with an unverified one. */
  photo?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    variant?: "wide" | "card" | "inset";
    /** Insert after this many intro paragraphs (default 1). */
    after?: number;
  };
  /** Verified how-to steps, English. Empty when no steps exist. */
  stepsEn: string[];
  /** Verified required inputs / documents checklist. */
  inputs: string[];
  /** Verified warnings / caveats (scams, limits, conflicts). */
  warnings: string[];
  /** Verified helpline, e.g. "0800-55055". */
  helpline?: string;
  /** FAQs — only questions the verified facts can answer. */
  faqs: Array<{ q: string; a: string }>;
  /** Related institution slugs in the same portal (internal links). */
  related: string[];
  /** In-content schematic diagram (inline SVG from diagrams.ts), shown
   * where it helps the user find the input the portal asks for. */
  diagram?: DiagramId;
  /* ---- Opt-in long-form guide extensions (2026-12-13, Himmat Card).
   * Every field is optional and backward-compatible: pages that set
   * none of them render exactly as before. ---- */
  /** Custom H1 (defaults to `name`). */
  h1?: string;
  /** Quick-facts box shown between the header and the CTA. */
  quickFacts?: Array<{ label: string; value: string }>;
  /**
   * Custom article body. When set, it replaces the generated
   * intro/inputs/steps/warnings blocks (intro[0] still renders as the
   * header lead paragraph) — for full guides whose structure the
   * template cannot express.
   */
  sections?: ContentBlock[];
  /** Blocks rendered after the FAQ section (e.g. related programmes). */
  afterFaq?: ContentBlock[];
  /** Official sources line rendered at the end of the article. */
  sources?: Array<{ label: string; href: string }>;
  /**
   * Real last-edit date (YYYY-MM-DD): drives the WebPage JSON-LD
   * dateModified, the visible "Last updated" line (with `sources`)
   * and the sitemap <lastmod>. Honest dates only.
   */
  lastUpdated?: string;
  /** Visible date wording; defaults to "Last updated". */
  dateLabel?: "Last updated" | "Last verified";
  /**
   * Opt-in GovernmentService JSON-LD. Set only where the provider,
   * service type and served area are verified from official sources.
   */
  governmentService?: {
    serviceType: string;
    areaServed: string;
    providerUrl?: string;
  };
  /** Hide the category badge (e.g. "Welfare & Cash Support"). */
  hideCategoryBadge?: boolean;
  /** Custom CTA button label (drops the generic CTA heading). */
  ctaLabel?: string;
  /** Custom note under the CTA button. */
  ctaNote?: string;
  /** Hide the raw official URL printed under the CTA button. */
  hideCtaUrl?: boolean;
  /** Per-page og:image, site-relative (defaults to og-default.png). */
  ogImage?: string;
  /** Page shows Urdu script (Nastaliq) content. */
  usesUrdu?: boolean;
  /** Custom FAQ section heading. */
  faqHeading?: string;
  /**
   * One contextual sentence with an internal link, rendered right
   * after the intro paragraphs (backlink to a related guide).
   */
  introLink?: { before: string; label: string; href: string; after: string };
  /** Verification evidence: file + row, e.g. "hub-verify-pak-punjab-2026-12-10.md, PAK table, PTA DIRBS row". */
  evidence: string;
}

/** What a route record carries for a hub page (read by the components). */
export interface HubPortalLight {
  id: HubPortalId;
  name: string;
  short: string;
  path: string;
}

export type HubData =
  | {
      kind: "institution";
      institution: HubInstitution;
      /** Perf split (2026-12-25): precomputed per-institution chunk
       * fields so the page never downloads the whole portal hub,
       * search index or official-apps data. */
      portalLight?: HubPortalLight;
      relatedServices?: Array<{ name: string; path: string }>;
      officialApp?: import("../officialApps").OfficialApp | null;
    }
  | { kind: "portal"; portal: HubPortalMeta; cards: HubCard[] };

/** The independent-directory disclaimer, shown in the footer and on
 * every institution (handoff) page. */
export const HUB_DISCLAIMER =
  "PakPortalOnline is an independent information & utility platform. It is not affiliated with any federal or provincial government department, and it does not act on behalf of any department. Official portals open on the department's own website — always check the address before entering personal information.";


/** Full RouteRecord for one portal (pillar) page. */
export function buildPortalRecord(
  portal: HubPortalMeta,
  cards: HubCard[],
): RouteRecord {
  return {
    path: portal.path,
    title: portal.title,
    description: portal.description,
    canonical: `${SITE_URL}${portal.path}`,
    ogTitle: portal.title,
    ogDescription: portal.description,
    ogImage: portal.ogImage,
    lastmod: portal.lastUpdated,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: portal.name,
            item: `${SITE_URL}${portal.path}`,
          },
        ],
      },
      ...(portal.lastUpdated
        ? [
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: portal.title,
              description: portal.description,
              url: `${SITE_URL}${portal.path}`,
              inLanguage: "en-PK",
              dateModified: portal.lastUpdated,
              isPartOf: {
                "@type": "WebSite",
                name: "PakPortalOnline",
                url: `${SITE_URL}/`,
              },
            },
          ]
        : []),
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: portal.name,
        itemListElement: cards.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          url: `${SITE_URL}${c.path}`,
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: portal.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
    kind: "hub",
    component: PortalPage,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: portal.name },
    ],
    siblings: PORTAL_SIBLINGS.filter((p) => p.id !== portal.id).map((p) => ({
      label: `${p.short} Portal`,
      href: p.path,
    })),
    siblingHeading: "Other government portals",
    heading: portal.name,
    lookup: "informational",
    hubData: { kind: "portal", portal, cards },
  };
}
