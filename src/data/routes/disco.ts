/**
 * The 11 PITC DISCO pages — full working lookup via DiscoPage.
 *
 * Every fact comes from src/utils/providers.ts (region, helpline,
 * smsCode, officialUrl, idHint) or from site copy that already exists
 * (HomeView guides, GuidesView FAQS, the LESCO proof page). Nothing is
 * invented: no rate, helpline, coverage area or portal URL appears here
 * that is not in one of those two sources.
 *
 * Each page carries 6 FAQs (7 where a GSC query needed one more).
 * The sets are built from the same verified
 * fact pool but each company mixes different angles (coverage, helpline,
 * lost bill, security code, late payment, SMS alerts, arrears, payment
 * status, duplicate-bill acceptance) so no two pages share a set.
 *
 * SEO overrides: a few pages need query wording the generated title /
 * description cannot carry (QESCO = "Quetta electricity", IESCO =
 * "Rawalpindi"). DISCO_SEO_OVERRIDES below holds them; everything else
 * keeps the generated title/description.
 */

import { createElement } from "react";
import { PROVIDERS, type ProviderInfo } from "../../utils/providers";
import type { ContentBlock, RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { DiscoPage } from "../../components/DiscoPage";
import { DISCO_UNIQUE } from "./discoUnique";

const ELECTRICITY_HUB = "/electricity-bills/";

/**
 * One verified Wikimedia Commons photo per DISCO — the company's home
 * city or signature landmark — keyed by provider id so each of the 11
 * pages shows a different image. Inserted into discoContent after the
 * coverage paragraph. Captions credit photographer and licence.
 */
const DISCO_PHOTOS: Record<string, ContentBlock> = {
  lesco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/The_Mall_Road_Lahore_%2814470571497%29.jpg/500px-The_Mall_Road_Lahore_%2814470571497%29.jpg.webp",
    variant: "wide",
    alt: "The Mall Road in Lahore, the city LESCO serves",
    caption: "The Mall Road, Lahore \u2014 LESCO's home city. Photo: Muhammad Imran Saeed, CC BY 2.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  iesco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Faisal_Mosque_in_Islamabad.jpg/500px-Faisal_Mosque_in_Islamabad.jpg.webp",
    variant: "card",
    alt: "Faisal Mosque in Islamabad, in IESCO's service area",
    caption: "Faisal Mosque, Islamabad \u2014 IESCO serves the capital and Rawalpindi. Photo: Guilhem Vellut, CC BY 2.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  mepco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Clock_Tower_-_Ghanta_Ghar%2C_Multan_-_Multan_Pakistan.jpg/500px-Clock_Tower_-_Ghanta_Ghar%2C_Multan_-_Multan_Pakistan.jpg.webp",
    variant: "inset",
    alt: "The Ghanta Ghar clock tower in Multan, MEPCO's home city",
    caption: "Ghanta Ghar, Multan \u2014 MEPCO's home city. Photo: Junaidahmadj, CC BY-SA 3.0, via Wikimedia Commons.",
    width: 900,
    height: 1024,
  },
  fesco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Clock_Tower_Faisalabad_by_Usman_Nadeem.jpg/500px-Clock_Tower_Faisalabad_by_Usman_Nadeem.jpg.webp",
    variant: "wide",
    alt: "The clock tower in Faisalabad, FESCO's home city",
    caption: "The Faisalabad clock tower \u2014 FESCO's home city. Photo: Usman Nadeem, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 632,
  },
  gepco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Gujranwala_flyover.jpg/500px-Gujranwala_flyover.jpg.webp",
    variant: "card",
    alt: "The Jinnah Interchange flyover lit up in the evening in Gujranwala",
    caption: "Jinnah Interchange, Gujranwala \u2014 GEPCO's home city. Photo: Faraz Ishfaq Shah, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  pesco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Old_Peshawar_City.jpg/500px-Old_Peshawar_City.jpg.webp",
    variant: "wide",
    alt: "A street in the old city of Peshawar, PESCO's home city",
    caption: "The old city of Peshawar \u2014 PESCO's home city. Photo: Omer Wazir, CC BY-SA 2.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  hesco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Kacha_Qila_Hyderabad%2C_Sindh%2C_Pakistan%2C_built_by_Ghulam_Shah_Kalhoro_in_18th_Century.jpg/500px-Kacha_Qila_Hyderabad%2C_Sindh%2C_Pakistan%2C_built_by_Ghulam_Shah_Kalhoro_in_18th_Century.jpg.webp",
    variant: "card",
    alt: "Kacha Qila fort in Hyderabad, Sindh, HESCO's home city",
    caption: "Kacha Qila, Hyderabad \u2014 HESCO's home city. Photo: SpeakingArch, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  hazeco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Abbottabad_View.JPG/500px-Abbottabad_View.JPG.webp",
    variant: "wide",
    alt: "A view over Abbottabad from Shimla Hill, in HAZECO's Hazara service area",
    caption: "Abbottabad from Shimla Hill \u2014 the heart of HAZECO's Hazara area. Photo: Fraz.khalid1, CC0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  sepco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Sukkur_Skyline_along_the_shores_of_the_River_Indus.jpg/500px-Sukkur_Skyline_along_the_shores_of_the_River_Indus.jpg.webp",
    variant: "wide",
    alt: "The Sukkur skyline seen across the River Indus, SEPCO's home city",
    caption: "Sukkur across the Indus \u2014 SEPCO's home city. Photo: Nomi887, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 405,
  },
  qesco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Valley_Quetta.jpg/500px-Valley_Quetta.jpg.webp",
    variant: "card",
    alt: "The Quetta valley ringed by mountains, QESCO's home city",
    caption: "The Quetta valley \u2014 QESCO's home city. Photo: Dr mohsin, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  tesco: {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/KhyberPassPakistan.jpg/500px-KhyberPassPakistan.jpg.webp",
    variant: "wide",
    alt: "The Khyber Pass climbing into the mountains in Khyber district, served by TESCO",
    caption: "The Khyber Pass \u2014 TESCO serves Khyber and the other tribal districts. Photo: James Mollison, CC BY-SA 2.5, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
};

function discoSiblings(selfId: string) {
  // Electricity only (11 PITC DISCOs + K-Electric) under
  // "Check another electricity bill" — gas/water/telecom/vehicle
  // links live in the separate otherSiblings block below.
  return PROVIDERS.filter(
    (p) => p.id !== selfId && p.category === "electricity",
  ).map((p) => ({
    label: `${p.name} Bill`,
    href: p.route,
  }));
}

/**
 * Province/region portal for each DISCO's service area, so a bill
 * page also routes readers to that province's government services
 * (land, boards, welfare, complaints). HAZECO's verified region —
 * Abbottabad, Mansehra, Haripur, Battagram, Kohistan — is Hazara
 * division in Khyber Pakhtunkhwa, hence the KPK portal.
 */
const PROVINCE_PORTAL: Record<string, { label: string; href: string }> = {
  lesco: { label: "Punjab Government Services Portal", href: "/punjab-portal/" },
  fesco: { label: "Punjab Government Services Portal", href: "/punjab-portal/" },
  gepco: { label: "Punjab Government Services Portal", href: "/punjab-portal/" },
  mepco: { label: "Punjab Government Services Portal", href: "/punjab-portal/" },
  iesco: { label: "Punjab Government Services Portal", href: "/punjab-portal/" },
  hesco: { label: "Sindh Government Services Portal", href: "/sindh-portal/" },
  sepco: { label: "Sindh Government Services Portal", href: "/sindh-portal/" },
  pesco: { label: "Khyber Pakhtunkhwa Government Services Portal", href: "/kpk-portal/" },
  tesco: { label: "Khyber Pakhtunkhwa Government Services Portal", href: "/kpk-portal/" },
  hazeco: { label: "Khyber Pakhtunkhwa Government Services Portal", href: "/kpk-portal/" },
  qesco: { label: "Balochistan Government Services Portal", href: "/balochistan-portal/" },
};

/**
 * Guides/tools block appended to every DISCO page (topical cluster):
 * the calculator and the three bill guides a reader checking a bill
 * needs next, plus the province portal for non-electricity services.
 * Slugs verified against src/data/routes/tools.ts and guides.ts.
 */
function discoGuideBlocks(p: ProviderInfo): ContentBlock[] {
  const portal = PROVINCE_PORTAL[p.id];
  return [
    { type: "heading", level: 2, text: `Guides and tools for your ${p.name} bill` },
    {
      type: "paragraph",
      text: `Checking the bill is only the first step. Estimate next month's amount before it arrives with the electricity bill calculator, download a duplicate if the paper bill is lost, find the reference number if you cannot locate it on an old bill, and read how protected and unprotected slabs decide what each unit costs.${portal ? ` For provincial services beyond electricity — land record, board results, welfare cards and complaints — the ${portal.label} gathers the official routes for your area.` : ""}`,
    },
    {
      type: "links",
      items: [
        { label: "Electricity Bill Calculator — estimate your bill", href: "/tools/electricity-bill-calculator/" },
        { label: "Duplicate electricity bill download guide", href: "/guides/duplicate-electricity-bill-download/" },
        { label: "Find your reference number and consumer ID", href: "/guides/find-reference-number-consumer-id/" },
        { label: "Protected vs unprotected electricity slabs", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
        ...(portal ? [{ label: portal.label, href: portal.href }] : []),
      ],
    },
  ];
}

const OTHER_BILLS = [
  { label: "Gas Bills", href: "/gas-bills/" },
  { label: "Water Bills", href: "/water-bills/" },
  { label: "Internet Bills", href: "/internet-bills/" },
  { label: "Vehicle & e-Challan", href: "/vehicle-challan/" },
];

/** The 4 steps under "How to check your {name} bill" — shared by the
 * visible ordered list in discoContent and the HowTo JSON-LD below, so
 * the schema always matches the visible steps verbatim. */
function discoCheckSteps(p: ProviderInfo): string[] {
  return [
    `Find your 14-digit reference number in the top-left box of any previous ${p.name} bill.`,
    "Enter the 14 digits in the checker above — no spaces, no dashes, no trailing R/U letter.",
    "Type the security code shown by the checker, exactly as it appears.",
    "Your real bill appears on this page, with the amount, due date and a Download PDF button.",
  ];
}

function discoJsonLd(p: ProviderInfo, faqs: Array<{ q: string; a: string }>) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Electricity Bills",
          item: `${SITE_URL}${ELECTRICITY_HUB}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `${p.name} Bill`,
          item: `${SITE_URL}/${p.id}-bill/`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${p.name} Bill Checker — PakPortalOnline`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to check your ${p.name} bill`,
      step: discoCheckSteps(p).map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text,
      })),
    },
  ];
}

const DISCLAIMERS: Record<string, string> = {
  "lesco": "PakPortalOnline is independent and is not run by LESCO, PITC or NEPRA. Your bill is issued by LESCO and fetched here from its official portal.",
  "iesco": "This helper site has no affiliation with IESCO, PITC, NEPRA or any government department. IESCO issues the bill; the checker only displays the official copy.",
  "mepco": "Not an official MEPCO service: PakPortalOnline is an independent guide, and every bill shown here comes from the company portal that MEPCO itself operates.",
  "fesco": "FESCO does not operate this website. PakPortalOnline is independent, unauthorised by FESCO or PITC, and simply retrieves your bill from the official source.",
  "gepco": "Independent of GEPCO, PITC and NEPRA, this page is a helper only. Billing decisions and records remain entirely with GEPCO.",
  "pesco": "PakPortalOnline is not part of PESCO or any government body. The duplicate you see is PESCO’s own bill, pulled from its official portal.",
  "hazeco": "This site is not affiliated with HAZECO, PITC or NEPRA. HAZECO issues your bill; the checker fetches the official copy for you.",
  "hesco": "An independent helper, not a HESCO service: PakPortalOnline has no endorsement from HESCO, PITC or NEPRA, and bills come from the official portal.",
  "sepco": "SEPCO does not run PakPortalOnline. This independent page only displays the bill SEPCO issued, retrieved from its official system.",
  "qesco": "Not affiliated with QESCO, PITC, NEPRA or the government — PakPortalOnline is independent, and your QESCO bill is fetched from the official portal.",
  "tesco": "PakPortalOnline is independent of TESCO and PITC. Your bill belongs to TESCO’s records; this page merely shows the official duplicate."
};


/**
 * December 2026 – February 2027 bill increase (verified 26 Dec 2026
 * against the official NEPRA notifications):
 *  - Forward-Looking Fuel Charges Adjustment (FFCA) Rs 2.86/kWh,
 *    S.R.O. 2353(I)/2026 dated 8 Dec 2026, for Oct–Dec 2026 fuel
 *    costs, charged on Dec 2026–Feb 2027 bills on the units billed
 *    in each month, shown as a separate bill line. The notification
 *    lists no exempt consumer category.
 *  - Quarterly Tariff Adjustment (QTA) Rs 1.1948/kWh for the 3rd
 *    quarter of CY 2026, S.R.O. 2356(I)/2026 dated 9 Dec 2026,
 *    billed Dec 2026–Feb 2027 to all consumer categories except
 *    lifeline consumers, units billed under the incremental
 *    consumption package, and prepaid consumers.
 * Both also apply to K-Electric consumers for the same period.
 */
function decFebBlocks(p: ProviderInfo): ContentBlock[] {
  return [
    {
      type: "heading",
      level: 2,
      text: `Why your ${p.name} bill is higher from December 2026 to February 2027`,
    },
    {
      type: "paragraph",
      text: `Two NEPRA charges are added to ${p.name} bills for the December 2026, January 2027 and February 2027 billing months. The Forward-Looking Fuel Charges Adjustment (FFCA) is Rs 2.86 per unit: NEPRA approved it for October to December 2026 fuel costs (S.R.O. 2353(I)/2026, 8 December 2026), it is charged on the units billed in each of those three months, and it is shown as a separate line on the bill. The Quarterly Tariff Adjustment (QTA) is Rs 1.1948 per unit for the third quarter of 2026 (S.R.O. 2356(I)/2026, 9 December 2026), also billed over December 2026 to February 2027. Together they add Rs 4.0548 per unit before any tax lines.`,
    },
    {
      type: "table",
      headers: ["Units billed in the month", "FFCA at Rs 2.86/unit", "QTA at Rs 1.1948/unit", "Extra before taxes"],
      rows: [
        ["200 units", "Rs 572", "Rs 238.96", "Rs 810.96"],
        ["300 units", "Rs 858", "Rs 358.44", "Rs 1,216.44"],
        ["500 units", "Rs 1,430", "Rs 597.40", "Rs 2,027.40"],
      ],
    },
    {
      type: "paragraph",
      text: `Worked example: a ${p.name} home billed for 300 units in January 2027 pays 300 × Rs 2.86 = Rs 858 of FFCA plus 300 × Rs 1.1948 = Rs 358.44 of QTA, an extra Rs 1,216.44 before taxes. The QTA does not apply to lifeline consumers, units billed under the incremental consumption package, or prepaid consumers. The FFCA notification lists no exempt category, so check the FFCA line on your own printed bill. If a bill for this period was issued before the QTA notification, NEPRA allows the QTA to be applied in the following month.`,
    },
    {
      type: "richParagraph",
      segments: [
        { text: "Sources (checked 26 December 2026): " },
        {
          label: "NEPRA S.R.O. 2353(I)/2026 — FFCA Rs 2.86/kWh (8 December 2026)",
          href: "https://nepra.org.pk/tariff/Tariff/Notifications/2026/12%20Dec/SRO2353(I)2026%20FFCA%20XWDISCOs%20Oct-2026%20to%20Dec-2026%20Dated%2008-12-2026.PDF",
        },
        { text: " and " },
        {
          label: "NEPRA S.R.O. 2356(I)/2026 — QTA Rs 1.1948/kWh (9 December 2026)",
          href: "https://nepra.org.pk/tariff/Tariff/Notifications/2026/12%20Dec/SRO%202356(I)-2026%20Dated%2009-12-2026.pdf",
        },
        { text: ". Your printed bill remains the final authority." },
      ],
    },
  ];
}

function discoContent(p: ProviderInfo): ContentBlock[] {
  const unique = DISCO_UNIQUE[p.id];
  if (!unique) throw new Error(`disco.ts: missing unique content for ${p.id}`);
  const blocks: ContentBlock[] = [
    { type: "paragraph", text: unique.intro },
  ];
  for (const section of unique.sections) {
    blocks.push({ type: "heading", level: 2, text: section.h });
    for (const para of section.paras) {
      blocks.push({ type: "paragraph", text: para });
    }
    if (section.list && section.list.length > 0) {
      blocks.push({ type: "list", ordered: true, items: section.list });
    }
  }
  blocks.push(...decFebBlocks(p));
  blocks.push(...discoGuideBlocks(p));
  blocks.push(
    { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
    { type: "list", ordered: true, lang: "ur", items: unique.urdu },
    {
      type: "callout",
      tone: "info",
      text: DISCLAIMERS[p.id] ?? `Independent helper site, not affiliated with ${p.name} or PITC.`,
    },
  );
  return blocks;
}

/* Per-company SEO overrides (GSC query wording the generated
 * title/description cannot carry). Title/description fall back to the
 * generated values when a field is absent here. */
const DISCO_SEO_OVERRIDES: Record<
  string,
  { title?: string; description?: string; heading?: string }
> = {
  qesco: {
    title: "Quetta Electricity Bill Check Online 2026 | PakPortalOnline",
    heading: "Quetta Electricity Bill (QESCO) — Check Duplicate Bill Online",
    description:
      "Check your Quetta electricity bill online — QESCO duplicate bill with the 14-digit reference no. Quetta and nearby areas, free, no sign-up.",
  },
  iesco: {
    description:
      "Check your IESCO bill online — 14-digit reference no. Islamabad, Rawalpindi and nearby areas, free, no sign-up; your real bill from the official portal.",
  },
};

function buildDiscoRecord(p: ProviderInfo): RouteRecord {
  const faqs = DISCO_UNIQUE[p.id]?.faqs;
  // First city of the verified service region, for the meta description.
  const area = p.region.split(",")[0];
  if (!faqs || faqs.length < 6) {
    throw new Error(`disco.ts: missing FAQs for ${p.id}`);
  }
  const override = DISCO_SEO_OVERRIDES[p.id] ?? {};
  const title =
    override.title ?? `${p.name} Bill Check Online 2026 | PakPortalOnline`;
  const description =
    override.description ??
    `Check your ${p.name} duplicate bill online — 14-digit reference no. ${area} and nearby areas, free, no sign-up; your real bill from the official portal.`;
  return {
    path: `/${p.id}-bill/`,
    title,
    description,
    heading: override.heading,
    canonical: `${SITE_URL}/${p.id}-bill/`,
    ogTitle: title,
    ogDescription: description,
    jsonLd: discoJsonLd(p, faqs),
    kind: "disco",
    component: (props) =>
      createElement(DiscoPage, { providerId: p.id, ...props }),
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Electricity Bills", href: ELECTRICITY_HUB },
      { label: `${p.name} Bill` },
    ],
    siblings: discoSiblings(p.id),
    otherSiblings: OTHER_BILLS,
    content: discoContent(p),
    faq: faqs,
    lookup: "working",
    /** The Urdu bill guide below needs the Nastaliq fallback font. */
    usesUrdu: true,
  };
}

export const routes: RouteRecord[] = PROVIDERS.filter((p) =>
  [
    "lesco",
    "iesco",
    "mepco",
    "fesco",
    "gepco",
    "pesco",
    "hazeco",
    "hesco",
    "sepco",
    "qesco",
    "tesco",
  ].includes(p.id),
).map(buildDiscoRecord);
