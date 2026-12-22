# PakPortalOnline Master Overhaul — Tranche 1 (staged, not pushed, no domain launch)

Date: 22 Dec 2026. Sources read in full: `MyBillPak_SEO_AdSense_Audit_Report.pdf` (13 pp, preliminary) and `mybillpak-seo-adsense-audit.pdf` (14 pp, 232 URLs, 14 read) from `~/workspace/user/files/`. Both audits are preliminary/partial by their own admission; every defect below was re-verified in this repo before fixing.

## Fixed in this tranche (staged locally)
1. Editorial notes purged: BISE Multan "cited two ways / until a live check confirms / published sources" (4 spots) replaced with the audit's clean reader text; one more board page cleaned; Railways/domicile/Suthra "published sources disagree" phrasing rewritten as reader guidance. Dist grep: 0 occurrences.
2. Typo Muthbadil → Mutabadil (all board pages, 2 files).
3. Homepage reference example 13-digit `24 15123 456789 U` → 14-digit `24 15123 4567890 U` (3 files).
4. 10-digit input hints removed: saved-ref placeholder, BillChecker label now shows the provider's own verified format example (`input.primary.example`), TrackedBills hint.
5. Blanket "New" badges: `isNew: true` removed from all 149 institution cards (10 data files).
6. Grammar: "1 instant bill checks" → dynamic singular/plural in PortalPage.
7. Provider count reconciled to the registry (35 = 11 PITC DISCOs + 24 handoff incl. 4 vehicle/e-Challan): About list completed, Privacy "other 20" → 24. Terms already agreed.
8. About/Privacy/Cookie AdSense wording: "no advertising / stays free" removed; present-tense third-party ads (Google AdSense) + opt-out disclosure; broken Privacy third-party sentence fixed; Wikimedia image requests disclosed (127 refs) in Privacy + Cookie; cookie-banner storage key explained.
9. Legal sibling heading: company/legal pages now "Legal & Transparency" instead of "More bills in this category" (provider info pages keep their heading).
10. DISCO sibling block: "Check another electricity bill" now lists electricity only (11 DISCOs + K-Electric); new separate "Other Bills & Services" block (Gas/Water/Internet/Vehicle hubs) via `otherSiblings`.
11. Brand migration verified: no mybillpak/MyBillPak in src, index.html, robots, sitemap, ads.txt (one code comment only); canonicals/OG/JSON-LD already pakportalonline.com. Sample-bill label already present on homepage showcase.

## Verification
- `npm run lint` clean, `npm test` 101/101, `npm run build` clean, sitemap 233 URLs.
- Route reconciliation: `ROUTE-RECONCILIATION-2026-12-22.csv` — 233 routes, 0 missing from dist, every route exactly 1 H1, 0 routes under 300 rendered words.
- `VERIFICATION_NEEDED.md` lists everything needing owner/live confirmation.

## Not done yet (next tranches, honestly)
- /mobile-bills/ hub + breadcrumb repoint; header nav additions (K-Electric, SNGPL/SSGC, ISP group).
- 149 institution-guide batch rewrite/noindex decisions; DISCO generic-section de-duplication beyond sibling fix; WASA swapped-name check; guides author/date/sources + grouping; Urdu duplicate consolidation.
- Tariff centralisation with notification citations; schema validation pass; orphan/internal-link crawl.
- Nothing pushed; preview unchanged. Domain launch not touched (CNAME/DNS/mailbox/CORS remain owner steps).
