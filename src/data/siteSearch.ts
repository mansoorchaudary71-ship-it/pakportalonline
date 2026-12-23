/**
 * Site-wide search index for the homepage hero search.
 *
 * Combines every searchable page family on PakPortalOnline:
 * - hub institutions (SEARCH_INDEX: federal + 4 provincial portals)
 * - bill providers (PROVIDERS: DISCOs, gas, water, telecom, challan…)
 * - portal hubs, bill hubs, guides, tools and help pages (EXTRA below)
 *
 * This module is dynamic-imported on first hero-search use, so the
 * index stays out of the main chunk. Entries are deduped by path;
 * provider entries win over institution entries for the same page
 * (e.g. a DISCO bill page listed in both).
 */

import { SEARCH_INDEX } from "./hub/search-index";
import { PROVIDERS, CATEGORY_LABELS } from "../utils/providers";

export interface SiteSearchEntry {
  name: string;
  /** Short label / acronym shown as the result subtitle lead. */
  short: string;
  /** Context line (department, region, or page family). */
  dept: string;
  path: string;
  /** Badge label: portal, category, Guide, Tool… */
  badge: string;
  keywords: string;
}

const PORTAL_SHORT: Record<string, string> = {
  pak: "Pakistan",
  punjab: "Punjab",
  sindh: "Sindh",
  kpk: "Khyber Pakhtunkhwa",
  balochistan: "Balochistan",
};

/** Portal hubs, bill hubs, guides, tools and help pages. */
const EXTRA: SiteSearchEntry[] = [
  { name: "Pakistan Portal — Federal Government Services", short: "Pakistan Portal", dept: "Federal government services", path: "/pak-portal/", badge: "Portal", keywords: "pakistan federal government portal services wafaq" },
  { name: "Punjab Portal — Punjab Government Services", short: "Punjab Portal", dept: "Punjab government services", path: "/punjab-portal/", badge: "Portal", keywords: "punjab government portal services province" },
  { name: "Sindh Portal — Sindh Government Services", short: "Sindh Portal", dept: "Sindh government services", path: "/sindh-portal/", badge: "Portal", keywords: "sindh government portal services province karachi" },
  { name: "KPK Portal — Khyber Pakhtunkhwa Services", short: "KPK Portal", dept: "Khyber Pakhtunkhwa government services", path: "/kpk-portal/", badge: "Portal", keywords: "kpk khyber pakhtunkhwa government portal services province peshawar" },
  { name: "Balochistan Portal — Balochistan Services", short: "Balochistan Portal", dept: "Balochistan government services", path: "/balochistan-portal/", badge: "Portal", keywords: "balochistan government portal services province quetta" },
  { name: "AJK Portal — Azad Kashmir Services", short: "AJK Portal", dept: "Azad Jammu & Kashmir services", path: "/ajk-portal/", badge: "Portal", keywords: "ajk azad kashmir portal services muzaffarabad" },
  { name: "Gilgit-Baltistan Portal — GB Services", short: "GB Portal", dept: "Gilgit-Baltistan services", path: "/gb-portal/", badge: "Portal", keywords: "gilgit baltistan gb portal services" },
  { name: "AJK Electricity Bill Check", short: "AJK Electricity", dept: "Bill provider", path: "/ajk-electricity-bill/", badge: "Bills", keywords: "ajk electricity bill check azad kashmir reference customer id" },
  { name: "Electricity Bills — All DISCO Companies", short: "Electricity Bills", dept: "Bill hub", path: "/electricity-bills/", badge: "Bills", keywords: "electricity bill disco wapda check duplicate" },
  { name: "Gas Bills — SNGPL & SSGC", short: "Gas Bills", dept: "Bill hub", path: "/gas-bills/", badge: "Bills", keywords: "gas bill sngpl ssgc duplicate check" },
  { name: "Water Bills — WASA Companies", short: "Water Bills", dept: "Bill hub", path: "/water-bills/", badge: "Bills", keywords: "water bill wasa kwsc check" },
  { name: "Internet Bills — PTCL, Nayatel, StormFiber", short: "Internet Bills", dept: "Bill hub", path: "/internet-bills/", badge: "Bills", keywords: "internet fibre bill ptcl nayatel stormfiber transworld worldcall" },
  { name: "Mobile Bills — Jazz, Zong, Telenor, Ufone", short: "Mobile Bills", dept: "Bill hub", path: "/mobile-bills/", badge: "Bills", keywords: "mobile postpaid bill jazz zong telenor ufone" },
  { name: "Vehicle & Challan Checks", short: "Vehicle & Challan", dept: "Bill hub", path: "/vehicle-challan/", badge: "Bills", keywords: "vehicle verification echallan e-challan challan check punjab sindh" },
  { name: "Guides — Bill Help Articles", short: "Guides", dept: "All guides", path: "/guides/", badge: "Guide", keywords: "guides articles help bill" },
  { name: "Protected vs Unprotected Electricity Slabs", short: "Electricity Slabs", dept: "Guide", path: "/guides/protected-vs-unprotected-electricity-slabs/", badge: "Guide", keywords: "protected unprotected slab 200 units tariff" },
  { name: "Electricity Tax, FCA & QTA on Your Bill", short: "FCA & QTA Explained", dept: "Guide", path: "/guides/electricity-bill-taxes-fca-qta-explained/", badge: "Guide", keywords: "fca fpa qta tax gst surcharge bill lines" },
  { name: "Reference Number & Consumer ID", short: "Find Reference Number", dept: "Guide", path: "/guides/find-reference-number-consumer-id/", badge: "Guide", keywords: "reference number consumer id lost bill find" },
  { name: "WAPDA Peak Hours Schedule", short: "Peak Hours Schedule", dept: "Guide", path: "/guides/wapda-peak-hours-schedule/", badge: "Guide", keywords: "peak hours wapda schedule timing" },
  { name: "New Electricity Connection (ENC) Guide", short: "New Connection ENC", dept: "Guide", path: "/guides/new-electricity-connection-enc-guide/", badge: "Guide", keywords: "new connection enc apply meter" },
  { name: "Utility Helpline Numbers", short: "Helplines", dept: "Guide", path: "/guides/utility-helplines-complaint-numbers/", badge: "Guide", keywords: "helpline complaint number 118 1199 1218 1334" },
  { name: "Wrong Meter Reading? Correct Your Bill", short: "Wrong Meter Reading", dept: "Guide", path: "/guides/correct-wrong-meter-reading-overbilling/", badge: "Guide", keywords: "wrong reading overbilling correction complaint" },
  { name: "Net Metering & Solar Export Units", short: "Net Metering Guide", dept: "Guide", path: "/guides/net-metering-solar-import-export-readings/", badge: "Guide", keywords: "net metering solar export import units net billing" },
  { name: "Check Electricity Bill Online in Pakistan", short: "Check Bill Online", dept: "Guide", path: "/guides/check-electricity-bill-online-pakistan/", badge: "Guide", keywords: "check electricity bill online pakistan duplicate" },
  { name: "Duplicate Electricity Bill Download", short: "Duplicate Bill", dept: "Guide", path: "/guides/duplicate-electricity-bill-download/", badge: "Guide", keywords: "duplicate bill download print copy" },
  { name: "SNGPL & SSGC Duplicate Gas Bill", short: "Duplicate Gas Bill", dept: "Guide", path: "/guides/sngpl-ssgc-duplicate-gas-bill/", badge: "Guide", keywords: "duplicate gas bill sngpl ssgc download" },
  { name: "LESCO Detection Bill", short: "Detection Bill", dept: "Guide", path: "/guides/lesco-detection-bill/", badge: "Guide", keywords: "detection bill lesco theft fine" },
  { name: "Electricity Bill Installment Plan", short: "Bill Installments", dept: "Guide", path: "/guides/electricity-bill-installment-plan/", badge: "Guide", keywords: "installment plan qist bill payment" },
  { name: "Check Electricity Bill by CNIC", short: "Bill by CNIC", dept: "Guide", path: "/guides/check-electricity-bill-by-cnic/", badge: "Guide", keywords: "check bill cnic id card" },
  { name: "Suthra Punjab Fee Rates", short: "Suthra Punjab Fees", dept: "Guide", path: "/guides/suthra-punjab-fee-rates/", badge: "Guide", keywords: "suthra punjab fee rates sanitation" },
  { name: "Apply for Net Metering (LESCO)", short: "Net Metering Apply", dept: "Guide", path: "/guides/net-metering-apply-lesco/", badge: "Guide", keywords: "apply net metering lesco solar application" },
  { name: "Electricity Meter Name Change", short: "Meter Name Change", dept: "Guide", path: "/guides/electricity-meter-name-change/", badge: "Guide", keywords: "meter name change transfer ownership" },
  { name: "SNGPL Gas Tariff Rates", short: "Gas Tariff Rates", dept: "Guide", path: "/guides/sngpl-gas-tariff-rates/", badge: "Guide", keywords: "sngpl gas tariff rates slab price" },
  { name: "Check Electricity Bill from Abroad", short: "Bill from Abroad", dept: "Guide", path: "/guides/check-electricity-bill-from-abroad/", badge: "Guide", keywords: "check bill abroad overseas pakistani" },
  { name: "How to Reduce Electricity Bill", short: "Reduce Bill", dept: "Guide", path: "/guides/how-to-reduce-electricity-bill/", badge: "Guide", keywords: "reduce save electricity bill units tips" },
  { name: "Winter Electricity Bill Tips", short: "Winter Bill Tips", dept: "Guide", path: "/guides/winter-electricity-bill-tips/", badge: "Guide", keywords: "winter bill tips heater geyser" },
  { name: "How to Check Your Electricity Bill", short: "Check Your Bill", dept: "Guide", path: "/guides/bijli-ka-bill-check-karne-ka-tarika/", badge: "Guide", keywords: "how to check electricity bill steps" },
  { name: "Electricity Bill Calculator", short: "Bill Calculator", dept: "Tool", path: "/tools/electricity-bill-calculator/", badge: "Tool", keywords: "calculator units estimate bill amount slab" },
  { name: "Net Metering Calculator", short: "Net Metering Calculator", dept: "Tool", path: "/tools/net-metering-calculator/", badge: "Tool", keywords: "net metering calculator solar export credit" },
  { name: "Meter Reading Tracker & Bill Predictor", short: "Meter Tracker", dept: "Tool", path: "/tools/meter-reading-tracker/", badge: "Tool", keywords: "meter reading tracker predictor units" },
  { name: "Peak & Off-Peak Hours Tool", short: "Peak Hours Tool", dept: "Tool", path: "/tools/peak-hours/", badge: "Tool", keywords: "peak off peak hours tool timing" },
  { name: "Help Center — Helplines & Complaints", short: "Help Center", dept: "Help", path: "/help-center/", badge: "Help", keywords: "help center helpline complaint support" },
];

function buildIndex(): SiteSearchEntry[] {
  const byPath = new Map<string, SiteSearchEntry>();
  // Institutions first, then providers/extras overwrite same-path
  // entries with the more specific bill-page label.
  for (const e of SEARCH_INDEX) {
    byPath.set(e.path, {
      name: e.name,
      short: e.short,
      dept: e.dept,
      path: e.path,
      badge: PORTAL_SHORT[e.portal] ?? e.portal,
      keywords: e.keywords,
    });
  }
  for (const p of PROVIDERS) {
    byPath.set(p.route, {
      name: `${p.name} — ${p.fullName}`,
      short: p.name,
      dept: p.region,
      path: p.route,
      badge: CATEGORY_LABELS[p.category] ?? p.category,
      keywords: `${p.name} ${p.fullName} bill check duplicate ${p.region}`,
    });
  }
  for (const e of EXTRA) byPath.set(e.path, e);
  return [...byPath.values()];
}

export const SITE_SEARCH_INDEX: SiteSearchEntry[] = buildIndex();

/** Ranked token search: exact/prefix name matches first. */
export function searchSite(
  entries: SiteSearchEntry[],
  query: string,
  limit = 8,
): SiteSearchEntry[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const tokens = q.split(/\s+/);
  const scored: Array<{ e: SiteSearchEntry; score: number }> = [];
  for (const e of entries) {
    const name = e.name.toLowerCase();
    const short = e.short.toLowerCase();
    const hay = `${name} ${short} ${e.dept} ${e.badge} ${e.keywords}`.toLowerCase();
    if (!tokens.every((tok) => hay.includes(tok))) continue;
    let score = 0;
    if (short === q || name === q) score += 100;
    if (short.startsWith(q)) score += 60;
    if (name.startsWith(q)) score += 50;
    if (name.includes(q)) score += 30;
    if (short.includes(q)) score += 25;
    // Province/federal portal hubs surface first for province queries.
    if (e.badge === "Portal" && name.includes(q)) score += 45;
    for (const tok of tokens) {
      if (short.startsWith(tok)) score += 8;
      else if (name.includes(tok)) score += 5;
      else if (e.keywords.toLowerCase().includes(tok)) score += 2;
    }
    scored.push({ e, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || a.e.name.localeCompare(b.e.name))
    .slice(0, limit)
    .map((s) => s.e);
}
