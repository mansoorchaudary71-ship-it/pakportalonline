/**
 * Prerender step — runs AFTER `vite build` and AFTER the SSR server
 * bundle build, as the last step of `npm run build`:
 *
 *   vite build && vite build --ssr src/entry-server.tsx --outDir dist-server && node scripts/prerender.mjs
 *
 * For every registered route it renders the App to a string (idle
 * initial state — no Worker calls, no network) and writes
 * dist/<route>/index.html: the fully-rendered content inside #root plus
 * the route's <head> (title, meta, canonical, OG, JSON-LD). It also
 * writes dist/404.html (GitHub Pages fallback) and dist/sitemap.xml
 * from the real registry, and persists public/sitemap.xml for the repo.
 *
 * Asset paths: Vite emits relative asset refs (base './'). A nested
 * page (depth 1+) rebases them with '../' so they still resolve.
 * dist/404.html is served at ANY depth, so its refs use absolute root refs instead. Plain `vite preview` / a static server
 * serving dist/ at a domain root will still render every page.
 *
 * CI-safe: no browser, no network, only node + the built bundles.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
// The SSR build should emit dist-server/entry-server.js (pinned by
// vite.config.ts), but newer Vite/Rolldown versions may hash it into
// dist-server/assets/entry-server-<hash>.js instead — that broke the
// Cloudflare build with ERR_MODULE_NOT_FOUND. Resolve dynamically so
// the prerender step works with either layout.
function resolveServerEntry() {
  const direct = path.join(root, "dist-server", "entry-server.js");
  if (fs.existsSync(direct)) return direct;
  const assetsDir = path.join(root, "dist-server", "assets");
  if (fs.existsSync(assetsDir)) {
    const match = fs
      .readdirSync(assetsDir)
      .filter((f) => /^entry-server-[A-Za-z0-9_-]+\.js$/.test(f))
      .sort()
      .at(-1);
    if (match) return path.join(assetsDir, match);
  }
  throw new Error(
    "prerender: no SSR entry found in dist-server/ (expected entry-server.js or assets/entry-server-*.js)",
  );
}
const serverEntry = resolveServerEntry();

const SITE_URL = "https://pakportalonline.com";

const { render, getAllRoutes } = await import(serverEntry);

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
if (!template.includes('<div id="root"></div>')) {
  throw new Error("prerender: dist/index.html has no empty #root div");
}
if (
  !template.includes("<!-- ROUTE_HEAD_START -->") ||
  !template.includes("<!-- ROUTE_HEAD_END -->")
) {
  throw new Error("prerender: dist/index.html is missing ROUTE_HEAD markers");
}

function injectHead(html, head) {
  return html.replace(
    /<!-- ROUTE_HEAD_START -->[\s\S]*?<!-- ROUTE_HEAD_END -->/,
    `<!-- ROUTE_HEAD_START -->\n    ${head}\n    <!-- ROUTE_HEAD_END -->`,
  );
}

function injectRoot(html, appHtml) {
  return html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`,
  );
}

/** Rebase relative asset refs (src="./ / href="./) for a page at `depth`. */
function rebaseAssets(html, depth) {
  if (depth === 0) return html;
  const prefix = "../".repeat(depth);
  return html.replace(/(src|href)="\.\//g, `$1="${prefix}`);
}

/** 404.html can be served at any depth — use absolute root refs. */
function absolutizeAssets(html) {
  return html.replace(/(src|href)="\.\//g, '$1="/');
}

function routeDepth(routePath) {
  if (routePath === "/") return 0;
  return routePath.replace(/^\/|\/$/g, "").split("/").length;
}

function writePage(outPath, html) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
  console.log(`prerender: ${path.relative(root, outPath)}`);
}


// Perf (2026-12-25): modulepreload the route's lazy chunk(s) so the
// (portal list pages preload only their light index chunk — full
// institution content loads on the institution page itself)
// browser downloads portal/institution/DISCO data in parallel with the
// main bundle instead of only after it executes (portal pages felt
// slow: main JS + up to ~750 KB hub data loaded serially).
const viteManifest = (() => {
  try {
    return JSON.parse(
      fs.readFileSync(path.join(distDir, ".vite", "manifest.json"), "utf8"),
    );
  } catch {
    return {};
  }
})();
function chunkFilesForSource(source, seen = new Set(), out = []) {
  const entry = viteManifest[source];
  if (!entry || seen.has(source)) return out;
  seen.add(source);
  if (entry.file && source !== "index.html") out.push(entry.file);
  for (const dep of entry.imports ?? []) chunkFilesForSource(dep, seen, out);
  return out;
}
function preloadLinksForRoute(route) {
  const sources = [];
  const hub = route.hubData;
  if (hub?.kind === "portal" && hub.portal?.id)
    sources.push(`src/data/hub/index-${hub.portal.id}.ts`);
  else if (hub?.kind === "institution")
    sources.push(
      `src/data/hub/inst/${route.path.replace(/^\/institution\//, "").replace(/\/$/, "")}.ts`,
    );
  else if (route.path === "/") sources.push("src/components/HomeView.tsx");
  else if (route.kind === "disco") sources.push("src/data/routes/disco.ts");
  else if (route.path.startsWith("/guides/"))
    sources.push("src/data/routes/guides.ts");
  else if (route.path.startsWith("/tools/"))
    sources.push("src/data/routes/tools.ts");
  const files = [...new Set(sources.flatMap((src) => chunkFilesForSource(src)))];
  return files
    .map((f) => `<link rel="modulepreload" href="./${f}" />`)
    .join("\n    ");
}

const routes = getAllRoutes();
console.log(`prerender: ${routes.length} route(s)`);

// QA gate (2026-12-23): every route must carry one honest updated
// date — sitemap <lastmod> and JSON-LD dateModified, identical. The
// registry enrichment (src/router/pageMeta.ts) fills both; fail the
// build rather than ship a page missing either.
for (const route of routes) {
  const dateModified = (route.jsonLd ?? [])
    .map((obj) => obj.dateModified)
    .find((d) => typeof d === "string");
  if (!route.lastmod || !dateModified) {
    throw new Error(
      `prerender: route ${route.path} is missing ${!route.lastmod ? "lastmod" : "JSON-LD dateModified"} (QA gate)`,
    );
  }
  if (dateModified !== route.lastmod) {
    throw new Error(
      `prerender: route ${route.path} dateModified ${dateModified} != lastmod ${route.lastmod} (QA gate)`,
    );
  }
}

for (const route of routes) {
  const { html, head } = render(route.path);
  const depth = routeDepth(route.path);
  let page = injectHead(template, [head, preloadLinksForRoute(route)].filter(Boolean).join("\n    "));
  if (route.lang) page = page.replace('<html lang="en">', `<html lang="${route.lang}">`);
  page = injectRoot(page, html);
  page = rebaseAssets(page, depth);
  const outPath =
    route.path === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.path, "index.html");
  writePage(outPath, page);
}

// 404 fallback (GitHub Pages serves it for any unknown path).
{
  const { html } = render("/__not-found__");
  const head = [
    `<title>Page not found — PakPortalOnline</title>`,
    `<meta name="description" content="That page does not exist on PakPortalOnline. Check a duplicate electricity bill for any of the 11 DISCOs, free and without sign-up." />`,
    `<meta name="robots" content="noindex" />`,
    `<link rel="canonical" href="${SITE_URL}/" />`,
  ].join("\n    ");
  let page = injectHead(template, head);
  page = injectRoot(page, html);
  page = absolutizeAssets(page);
  writePage(path.join(distDir, "404.html"), page);
}

// Sitemap from the real registry (not hand-typed).
{
  const urls = routes
    .map(
      (r) =>
        `  <url>\n    <loc>${SITE_URL}${r.path}</loc>${
          r.lastmod ? `\n    <lastmod>${r.lastmod}</lastmod>` : ""
        }\n  </url>`,
    )
    .join("\n");
  const sitemap =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(root, "public", "sitemap.xml"), sitemap);
  console.log(`prerender: sitemap.xml (${routes.length} URL(s))`);
}

console.log("prerender: done");
