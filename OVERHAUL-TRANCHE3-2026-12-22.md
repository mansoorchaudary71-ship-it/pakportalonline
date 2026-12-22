# PakPortalOnline Master Overhaul — Tranche 3 (22 Dec 2026)

Tranche 2 pushed first (commit aeca3e8, 12 files); preview deploy was
still pending at last check (sitemap still 233, /mobile-bills/ 404) —
GitHub Pages deploy lag, recheck before claiming live.

## Done in tranche 3 — remove all images inside government portal pages
Owner order 2026-12-22: "Remove all images inside government portal pages."

1. Portal hub pages (5): government emblem image and portal photo
   figure removed from `PortalPage.tsx` header/intro.
2. Institution pages (149): photo injection removed from
   `buildInstitutionBlocks` in `hubTypes.ts`; `image`/`svgFigure`
   blocks filtered out of long-form sections; schematic diagram
   render removed from `InstitutionPage.tsx`; render-level filter on
   content/afterFaq blocks as a belt-and-braces guard.
3. Photo/diagram data fields remain in the data files (unused) so
   nothing else breaks; no content text, routes, or tools removed.

## Verification
- `npm run lint` clean, `npm test` 101/101, `npm run build` clean,
  sitemap 234 URLs.
- Dist crawl: 0 Wikimedia content images, 0 `<figure>` tags, 0 emblem
  images across all 149 institution pages + 5 portal hub pages.
- Remaining `<img>` on those pages are only the site-wide header
  Bills-dropdown DISCO logos (navigation, every page) — not page
  content. Wikimedia string remains only in the CSP header.

## Still remaining (next tranches, honestly)
- 149 institution-guide batch rewrite/noindex decisions.
- DISCO generic-section de-duplication; WASA swapped-name check.
- Guides named author byline + review date + official sources.
- Urdu duplicate consolidation; tariff centralisation.
- Privacy/Cookie Wikimedia disclosure can be narrowed once guide/
  DISCO page images are decided (those pages still carry images).
