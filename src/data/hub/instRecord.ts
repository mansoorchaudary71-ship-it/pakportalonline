/**
 * Light institution-record builder (perf split 2026-12-25).
 * Imported by the generated per-institution chunks
 * (src/data/hub/inst/<slug>.ts) so an institution page downloads only
 * its own content — not the whole portal hub chunk, the search index
 * or the official-apps data. hubTypes.ts re-exports/wraps this for
 * the SSR registry, so prerendered HTML is identical either way.
 */
import type { ContentBlock, RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { InstitutionPage } from "../../components/hub/InstitutionPage";
import type {
  HubCard,
  HubInstitution,
  HubPortalLight,
  HubPortalMeta,
} from "./hubCore";
import type { OfficialApp } from "../officialApps";

export interface InstitutionChunkData {
  institution: HubInstitution;
  portalLight: HubPortalLight;
  relatedServices: Array<{ name: string; path: string }>;
  officialApp: OfficialApp | null;
  siblings: Array<{ label: string; href: string }>;
}

export function buildInstitutionRecordFromChunk(
  data: InstitutionChunkData,
): RouteRecord {
  return buildInstitutionRecord(
    data.institution,
    data.portalLight,
    new Map(),
    data,
  );
}

/** "13 December 2026" from an ISO date, for the visible sources line. */
function formatIsoDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

/** Visible Sources section + last-verified line appended to guides. */
function sourcesBlocks(inst: HubInstitution): ContentBlock[] {
  // Short-cohort pages without a hand-written sources list still get a
  // Sources section from their verified official portal URL.
  const sources =
    inst.sources && inst.sources.length > 0
      ? inst.sources
      : inst.officialUrl
        ? [{ label: `${inst.dept} — official portal`, href: inst.officialUrl }]
        : [];
  if (sources.length === 0) return [];
  const blocks: ContentBlock[] = [
    { type: "heading", level: 2, text: "Sources" },
    {
      type: "links",
      items: sources.map((s) => ({ label: s.label, href: s.href })),
    },
  ];
  blocks.push({
    type: "paragraph",
    text:
      `${inst.lastUpdated ? `${inst.dateLabel ?? "Last updated"} ${formatIsoDate(inst.lastUpdated)}. ` : ""}` +
      "Check the official portal for the latest update.",
  });
  return blocks;
}

/** Article body for an institution page, as ContentBlocks. */
export function buildInstitutionBlocks(inst: HubInstitution): ContentBlock[] {
  // Long-form guide: the custom sections ARE the article (intro[0]
  // renders as the header lead in InstitutionPage).
  if (inst.sections) {
    // Government portal pages carry no images (owner order 2026-12-22):
    // image/svgFigure blocks in long-form sections are dropped.
    const blocks: ContentBlock[] = inst.sections.filter(
      (b) => b.type !== "image" && b.type !== "svgFigure",
    );
    blocks.push(...sourcesBlocks(inst));
    return blocks;
  }
  const blocks: ContentBlock[] = [];
  inst.intro.forEach((p) => {
    blocks.push({ type: "paragraph", text: p });
  });
  if (inst.introLink) {
    blocks.push({
      type: "richParagraph",
      segments: [
        { text: inst.introLink.before },
        { label: inst.introLink.label, href: inst.introLink.href },
        { text: inst.introLink.after },
      ],
    });
  }
  if (inst.indexVerified) {
    blocks.push({
      type: "callout",
      tone: "info",
      text: "Verification note: this portal's address is confirmed by the department's own indexed pages and by recent guides that read the live site. Our research network could not open the portal directly, so the address is published as verified-by-index — please check it opens for you on the official portal.",
    });
  }
  if (inst.isInfoOnly) {
    blocks.push({
      type: "callout",
      tone: "info",
      text: "This is an information page only. There is no public online check portal for this service — the page explains what exists, what does not, and where to go instead.",
    });
  }
  if (inst.isGuideOnly) {
    blocks.push({
      type: "callout",
      tone: "info",
      text: "This is a guide page. There is no public online lookup for this service — the page explains the in-person or alternative route step by step.",
    });
  }
  if (inst.isAppOnly) {
    blocks.push({
      type: "callout",
      tone: "info",
      text: "This service has no website. It is a mobile app — the page explains how to get the app and use it. Do not trust any website claiming to be this service.",
    });
  }
  if (inst.inputs.length > 0) {
    blocks.push({ type: "heading", level: 2, text: "What you need" });
    blocks.push({ type: "list", items: inst.inputs });
  }
  if (inst.stepsEn.length > 0) {
    blocks.push({
      type: "heading",
      level: 2,
      text: `How to use the official ${inst.shortName} portal`,
    });
    blocks.push({ type: "list", ordered: true, items: inst.stepsEn });
  }
  for (const w of inst.warnings) {
    blocks.push({ type: "callout", tone: "warning", text: w });
  }
  if (inst.helpline) {
    blocks.push({
      type: "paragraph",
      text: `Helpline: ${inst.helpline}. Helplines are published by the department — never share passwords or OTPs with anyone who calls you claiming to be from the department.`,
    });
  }
  blocks.push(...sourcesBlocks(inst));
  return blocks;
}

/** BreadcrumbList + HowTo (where steps exist) + FAQPage JSON-LD. */
export function buildInstitutionJsonLd(
  inst: HubInstitution,
  portal: Pick<HubPortalMeta, "name" | "path">,
): Array<Record<string, unknown>> {
  const out: Array<Record<string, unknown>> = [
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
        {
          "@type": "ListItem",
          position: 3,
          name: inst.name,
          item: `${SITE_URL}${inst.path}`,
        },
      ],
    },
  ];
  if (inst.lastUpdated) {
    out.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: inst.title,
      description: inst.description,
      url: `${SITE_URL}${inst.path}`,
      inLanguage: "en-PK",
      dateModified: inst.lastUpdated,
      isPartOf: { "@type": "WebSite", name: "PakPortalOnline", url: `${SITE_URL}/` },
    });
  }
  if (inst.governmentService) {
    out.push({
      "@context": "https://schema.org",
      "@type": "GovernmentService",
      name: inst.name,
      serviceType: inst.governmentService.serviceType,
      areaServed: inst.governmentService.areaServed,
      provider: {
        "@type": "GovernmentOrganization",
        name: inst.dept,
        ...(inst.governmentService.providerUrl
          ? { url: inst.governmentService.providerUrl }
          : {}),
      },
      ...(inst.officialUrl ? { url: inst.officialUrl } : {}),
    });
  }
  if (inst.stepsEn.length > 0) {
    out.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to use the official ${inst.shortName} portal`,
      step: inst.stepsEn.map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text,
      })),
    });
  }
  if (inst.faqs.length > 0) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: inst.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return out;
}

/**
 * Full RouteRecord for one institution page. `cardsByPath` resolves the
 * `related` slugs to sibling pills (same portal, internal links).
 */
export interface InstitutionChunkExtra {
  portalLight?: HubPortalLight;
  relatedServices?: Array<{ name: string; path: string }>;
  officialApp?: OfficialApp | null;
  siblings?: Array<{ label: string; href: string }>;
}

export function buildInstitutionRecord(
  inst: HubInstitution,
  portal: Pick<HubPortalMeta, "name" | "short" | "path">,
  cardsByPath: Map<string, HubCard>,
  extra?: InstitutionChunkExtra,
): RouteRecord {
  const siblings =
    extra?.siblings ??
    inst.related
      .map(
      (slug) =>
        // New hub pages live under /institution/<slug>/; already-live
        // pages keep their own path (/<slug>/), e.g. the Sindh vehicle
        // verification page. Try the hub path first, then the live path.
        cardsByPath.get(`/institution/${slug}/`) ??
        cardsByPath.get(`/${slug}/`),
    )
    .filter((c): c is HubCard => Boolean(c))
    .map((c) => ({ label: c.shortName, href: c.path }));
  return {
    path: inst.path,
    title: inst.title,
    description: inst.description,
    canonical: `${SITE_URL}${inst.path}`,
    ogTitle: inst.title,
    ogDescription: inst.description,
    ogImage: inst.ogImage,
    lastmod: inst.lastUpdated,
    usesUrdu: inst.usesUrdu,
    jsonLd: buildInstitutionJsonLd(inst, portal),
    kind: "hub",
    component: InstitutionPage,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: portal.short, href: portal.path },
      { label: inst.shortName },
    ],
    siblings: siblings.length > 0 ? siblings : undefined,
    siblingHeading: `More ${portal.short} services`,
    heading: inst.h1 ?? inst.name,
    content: buildInstitutionBlocks(inst),
    faq: inst.faqs,
    lookup: "informational",
    hubData: {
      kind: "institution",
      institution: inst,
      portalLight: extra?.portalLight,
      relatedServices: extra?.relatedServices,
      officialApp: extra?.officialApp,
    },
  };
}
