/**
 * Page-meta QA gate (2026-12-23 content workflow).
 *
 * Every route must carry ONE honest updated date, identical in three
 * places: the visible "Last updated" line, the JSON-LD `dateModified`,
 * and the sitemap `<lastmod>`. Route records in src/data/** already set
 * `lastmod` where the page's real last-content-change date is known
 * (guides, institutions, portals, trust pages) — those dates are kept
 * exactly as they are.
 *
 * The 52 routes that had no date (11 DISCO + 26 provider/info pages,
 * 7 pillar hubs, help-center/terms/disclaimer, the 4 tools, home and
 * /guides/) gained real visible content on 2026-12-23 from the shared
 * templates: a labelled Sources block, an exact visible updated date,
 * related-guide/portal strips and (tools) FAQPage schema matching the
 * visible FAQs. Their honest last-content-change date is therefore
 * 2026-12-23, applied here at registration so the data files stay the
 * single source for everything else. A future route registered without
 * a `lastmod` would inherit this template-change date — set `lastmod`
 * in its record instead; scripts/prerender.mjs fails the build if any
 * route ends up without a date or without JSON-LD dateModified.
 */

import type { RouteRecord } from "./routes";
import { SITE_URL } from "./router";

/** Date the shared templates gained Sources/date/related content. */
export const TEMPLATE_CONTENT_DATE = "2026-12-23";

/** The route's single updated date (YYYY-MM-DD), after enrichment. */
export function routeUpdatedDate(route: RouteRecord): string {
  return route.lastmod ?? TEMPLATE_CONTENT_DATE;
}

/** "23 December 2026" from an ISO date, for visible updated lines. */
export function formatUpdatedDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

/** Schema types that can honestly carry the page's dateModified. */
const DATEABLE_TYPES = [
  "Article",
  "WebPage",
  "CollectionPage",
  "AboutPage",
  "ContactPage",
  "WebApplication",
  "WebSite",
];

/**
 * Enrich one route record in place (idempotent): fill a missing
 * `lastmod`, mirror it into JSON-LD `dateModified`, and give tool
 * pages the FAQPage schema their visible FAQs already show. Existing
 * dates and schema are never overwritten.
 */
export function enrichRouteMeta(route: RouteRecord): RouteRecord {
  if (!route.lastmod) route.lastmod = TEMPLATE_CONTENT_DATE;
  const date = route.lastmod;

  const hasDateModified = route.jsonLd.some(
    (obj) => typeof obj.dateModified === "string",
  );
  if (!hasDateModified) {
    const target = DATEABLE_TYPES.map((type) =>
      route.jsonLd.find((obj) => obj["@type"] === type),
    ).find(Boolean);
    if (target) {
      target.dateModified = date;
    } else {
      route.jsonLd.push({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: route.title,
        url: route.canonical || `${SITE_URL}${route.path}`,
        dateModified: date,
      });
    }
  }

  // Tool pages render their FAQs visibly (ToolFaq keeps every answer
  // in the DOM, collapsed like FaqAccordion), and the record's `faq`
  // is the same array the component renders — so the FAQPage schema
  // matches the visible questions and answers exactly.
  if (
    route.kind === "tool" &&
    route.faq &&
    route.faq.length > 0 &&
    !route.jsonLd.some((obj) => obj["@type"] === "FAQPage")
  ) {
    route.jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: route.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return route;
}
