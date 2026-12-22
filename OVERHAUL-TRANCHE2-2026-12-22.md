# PakPortalOnline Master Overhaul — Tranche 2 (22 Dec 2026)

Tranche 1 was pushed first (commit 54a8620) and preview-verified live
(new bundle, 14-digit example, Legal & Transparency, Other Bills &
Services, sitemap 233) before this tranche started.

## Done in tranche 2
1. New `/mobile-bills/` hub (P1): Jazz/Zong/Telenor/Ufone postpaid
   routing, operator table (check channel, balance code, helpline),
   postpaid-vs-prepaid explanation, missing-SMS steps, payment
   guidance, 6 FAQs, HowTo + FAQ + Breadcrumb + CollectionPage JSON-LD.
   Every code/helpline/URL transcribed from the existing verified
   operator pages in `src/data/routes/info.ts` — nothing new invented.
2. Jazz/Zong/Telenor/Ufone breadcrumbs repointed Help Center ->
   Mobile Bills (`/mobile-bills/`).
3. Internet hub now shows internet/fibre companies only; mobile
   operators moved to the mobile hub (homepage telecom tab unchanged,
   still shows both groups behind the tab).
4. Header Bills dropdown: K-Electric, SNGPL, SSGC added as provider
   items plus Gas/Water/Internet/Mobile/Vehicle hub links. Mobile
   drawer "More" expanded with all bill hubs, Guides, Help Center.
5. Footer: new Bills column (Electricity, K-Electric, Gas, Water,
   Internet, Mobile, Vehicle & e-Challan).
6. Guides index grouped topically: Bills / Taxes, slabs and tariff
   lines / Solar and net metering / Gas / Sanitation / Complaints and
   helplines / Urdu guides — all 23 guides in exactly one group
   (machine-checked, none dropped or duplicated).
7. Homepage stat updated 233 -> 234 portals & tools (new route);
   sitemap regenerated at 234 URLs including `/mobile-bills/`.

## Verification
- `npm run lint` clean, `npm test` 101/101, `npm run build` clean,
  sitemap 234 URLs.
- Dist crawl: 234 indexable routes, every route exactly 1 H1,
  0 JSON-LD parse errors, 0 orphan indexable routes (the only
  zero-inbound pages are the 5 legacy noindex redirect stubs).
  `/mobile-bills/` rendered 1,338 words.
- Route reconciliation regenerated:
  `ROUTE-RECONCILIATION-2026-12-22.csv` (234 routes).

## Still remaining (next tranches, honestly)
- 149 institution-guide batch rewrite/noindex decisions.
- DISCO generic-section de-duplication; WASA swapped-name check.
- Guides named author byline + review date + official sources per
  guide (grouping done; byline/date/sources not yet).
- Urdu duplicate consolidation (301 + lang/dir/hreflang decision).
- Tariff centralisation with notification citations.
- Everything in `VERIFICATION_NEEDED.md` needing owner/live checks.
