/**
 * SSR-only hub registration.
 *
 * Imported ONLY by `src/entry-server.tsx` (the prerender / server
 * entry) — never by the client bundle. It statically imports all five
 * portal data files and registers their routes (5 portals + 81
 * institution pages) into the route registry before the prerender
 * pass, so every hub route is prerendered and listed in the sitemap.
 *
 * The client instead lazy-loads portal data through `ensureHubRoutes`
 * in `src/router/routes.ts` (driven by the light search index), so the
 * hub data stays out of the main chunk (CI limit 921,600 bytes).
 */

import { registerRoutes } from "../../router/routes";
import { buildHubRecords as buildPakRecords } from "./hub-pak";
import { buildHubRecords as buildPunjabRecords } from "./hub-punjab";
import { buildHubRecords as buildSindhRecords } from "./hub-sindh";
import { buildHubRecords as buildKpkRecords } from "./hub-kpk";
import { buildHubRecords as buildBalochistanRecords } from "./hub-balochistan";
import { buildHubRecords as buildAjkRecords } from "./hub-ajk";
import { buildHubRecords as buildGbRecords } from "./hub-gb";

import { buildPortalIndexRecord as buildPakIndex } from "./index-pak";
import { buildPortalIndexRecord as buildPunjabIndex } from "./index-punjab";
import { buildPortalIndexRecord as buildSindhIndex } from "./index-sindh";
import { buildPortalIndexRecord as buildKpkIndex } from "./index-kpk";
import { buildPortalIndexRecord as buildBalochistanIndex } from "./index-balochistan";
import { buildPortalIndexRecord as buildAjkIndex } from "./index-ajk";
import { buildPortalIndexRecord as buildGbIndex } from "./index-gb";
import type { RouteRecord } from "../../router/routes";
import type { HubCard } from "./hubCore";

/**
 * Perf-split guard (2026-12-25): the generated light portal indexes
 * (index-<portal>.ts, what a portal list page loads) must match the
 * full hub data exactly — portal meta + card fields. A hub data edit
 * without regenerating (npx tsx scripts/generate-portal-index.ts)
 * fails the build here instead of shipping a stale portal list.
 */
function assertIndexMatches(
  portalId: string,
  full: RouteRecord[],
  indexRecord: RouteRecord,
): void {
  const fullPortal = full.find((r) => r.hubData?.kind === "portal");
  if (!fullPortal || fullPortal.hubData?.kind !== "portal") {
    throw new Error(`hubSsr: no full portal record for ${portalId}`);
  }
  if (indexRecord.hubData?.kind !== "portal") {
    throw new Error(`hubSsr: index record for ${portalId} is not a portal`);
  }
  const cardFields = (cards: HubCard[]) =>
    cards.map((c) => ({
      name: c.name,
      shortName: c.shortName,
      dept: c.dept,
      category: c.category,
      mode: c.mode,
      path: c.path,
      blurb: c.blurb,
      keywords: c.keywords,
      ...(c.isNew !== undefined ? { isNew: c.isNew } : {}),
    }));
  const fullJson = JSON.stringify({
    portal: fullPortal.hubData.portal,
    cards: cardFields(fullPortal.hubData.cards),
  });
  const indexJson = JSON.stringify({
    portal: indexRecord.hubData.portal,
    cards: cardFields(indexRecord.hubData.cards),
  });
  if (fullJson !== indexJson) {
    throw new Error(
      `hubSsr: portal index for ${portalId} is stale — run: npx tsx scripts/generate-portal-index.ts`,
    );
  }
}

const pakRecords = buildPakRecords();
const punjabRecords = buildPunjabRecords();
const sindhRecords = buildSindhRecords();
const kpkRecords = buildKpkRecords();
const balochistanRecords = buildBalochistanRecords();
const ajkRecords = buildAjkRecords();
const gbRecords = buildGbRecords();
assertIndexMatches("pak", pakRecords, buildPakIndex());
assertIndexMatches("punjab", punjabRecords, buildPunjabIndex());
assertIndexMatches("sindh", sindhRecords, buildSindhIndex());
assertIndexMatches("kpk", kpkRecords, buildKpkIndex());
assertIndexMatches("balochistan", balochistanRecords, buildBalochistanIndex());
assertIndexMatches("ajk", ajkRecords, buildAjkIndex());
assertIndexMatches("gb", gbRecords, buildGbIndex());

registerRoutes(pakRecords);
registerRoutes(punjabRecords);
registerRoutes(sindhRecords);
registerRoutes(kpkRecords);
registerRoutes(balochistanRecords);
registerRoutes(ajkRecords);
registerRoutes(gbRecords);

/**
 * Perf-split guard (2026-12-25): generated per-institution chunks
 * (inst/<slug>.ts, what an institution page loads) must match the
 * full hub data exactly. A hub edit without regenerating
 * (npx tsx scripts/generate-institution-chunks.ts) fails the build.
 */
{
  const chunkModules = import.meta.glob("./inst/*.ts", {
    eager: true,
  }) as Record<string, { buildRecord: () => RouteRecord }>;
  const all = [
    ...pakRecords,
    ...punjabRecords,
    ...sindhRecords,
    ...kpkRecords,
    ...balochistanRecords,
    ...ajkRecords,
    ...gbRecords,
  ].filter((r) => r.hubData?.kind === "institution");
  if (Object.keys(chunkModules).length !== all.length) {
    throw new Error(
      `hubSsr: institution chunk count ${Object.keys(chunkModules).length} != ${all.length} — run: npx tsx scripts/generate-institution-chunks.ts`,
    );
  }
  for (const full of all) {
    const slug = full.path
      .replace(/^\/institution\//, "")
      .replace(/\/$/, "");
    const mod = chunkModules[`./inst/${slug}.ts`];
    if (!mod) {
      throw new Error(
        `hubSsr: missing institution chunk ${slug} — run: npx tsx scripts/generate-institution-chunks.ts`,
      );
    }
    const chunk = mod.buildRecord();
    const pick = (r: RouteRecord) =>
      JSON.stringify({
        hubData: r.hubData,
        siblings: r.siblings ?? [],
        content: r.content,
        faq: r.faq,
        jsonLd: r.jsonLd,
        title: r.title,
        description: r.description,
      });
    if (pick(full) !== pick(chunk)) {
      throw new Error(
        `hubSsr: institution chunk ${slug} is stale — run: npx tsx scripts/generate-institution-chunks.ts`,
      );
    }
  }
}
