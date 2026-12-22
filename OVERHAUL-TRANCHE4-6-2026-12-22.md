# PakPortalOnline Master Overhaul — Tranches 4–6 (22 Dec 2026)

Tranche 2 pushed aeca3e8 and live-verified (sitemap 234,
/mobile-bills/ 200). Tranche 3 pushed 3361cb8 (government portal
pages images removed) and live-verified (figure/Wikimedia/emblem 0
on sampled institution + portal pages).

## Tranche 4 — Guides byline/date/sources + Urdu hreflang
- Every guide now shows: By PakPortalOnline editorial team · Last
  updated <guide date> · Official source: <link>.
- Article JSON-LD gains inLanguage where set; sitemap lastmod from
  guide modified/published dates.
- Urdu pair audited: distinct language variants, not duplicates —
  both kept. Added hreflang ur / ur-Latn / en / x-default across the
  Urdu, Roman-Urdu and English bill-check guides; html lang="ur" /
  "ur-Latn"; og:locale ur_PK on the Urdu page. No 301: deleting a
  distinct-language page would lose the Urdu-script intent.

## Tranche 5 — Tariff centralisation + DISCO/WASA audit
- FPA Rs 2.86 / QTA Rs 1.1948 (Dec 2026–Feb 2027) is the single
  current pair; stale November values (2.3673 / 0.5194) and November
  labels on December constants removed from home, hub, tools,
  estimator, meter tracker, net metering. Worked example corrected
  Rs 1,871 -> Rs 2,008. CURRENT_ADJUSTMENT_PERIOD added beside the
  rates in calculator.ts.
- DISCO audit: article similarity max 3.48% raw, whole-page max
  6.11% — under 10%, no de-duplication rewrite needed.
- WASA audit: article similarity max 5.74% raw; whole-page 14.81%
  is shared handoff/tab/sibling chrome on short pages, not
  swapped-name copy. No padding added to chase the chrome number.

## Tranche 6 — Institution batch audit
- 149 pages: min 739 words, 0 thin (<600), 0 bare-link, 1 H1 each,
  non-affiliation 149/149, official link 148/149 (WSSC KPK guide
  page deliberately internal). No noindex applied — none qualifies.
- Sources section now rendered on 148/149 (fallback from verified
  official URL for the 48 short-cohort pages).
- Watch item: BISE cluster whole-page similarity 15–28% (template
  skeleton + related links); article prose is board-specific.

## Verification
- lint clean, tests 101/101, build clean, sitemap 234.
- Dist checks: guide byline present, html lang ur/ur-Latn, hreflang
  set present, institution Sources 148/149, stale tariff value
  2.3673 in 0 dist pages.

## Owner-only items remaining (cannot be completed by agent)
See VERIFICATION_NEEDED.md: BISE subdomains/SMS codes, domicile fee,
Suthra rural fees, Railways booking subdomain, SNGPL/SSGC tariff
confirmation, helpline re-verification, Wi-Tribe retire decision,
AdSense publisher ID, domain/DNS/mailbox/CORS/GSC launch pack.
