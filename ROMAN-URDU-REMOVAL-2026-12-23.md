# PakPortalOnline — Roman Urdu removal, English sitewide (staged 2026-12-23)

Order: remove Roman Urdu from the whole website and use appropriate English.
Status: **push approved by bhai 2026-12-23 (tap received).**

## What was found
Roman Urdu was not only the hero. Audit found:
- Homepage hero H1 + sub-line, and the bill-checker panel line.
- 149 `stepsUr` Roman Urdu step arrays on institution pages (English `stepsEn` already beside them), rendered under "Tariqa — Roman Urdu mein".
- 18 "Roman Urdu mein mukhtasar rehnumai" summary sections + 7 more "Roman Urdu guide/summary" sections (incl. Sehat Card, Himmat Card, PLRA fard, Sindh e-stamp, BISE Lahore, Ehsaas Naujawan, Apni Chhat Apna Ghar).
- 84 inline "Roman Urdu mein: …" sentences inside otherwise-English paragraphs.
- 11 Roman Urdu FAQs duplicating English FAQs (helplines, net metering, meter name change, bill from abroad, reduce bill, winter bill, SNGPL tariff, Punjab/Islamabad e-challan, Sindh vehicle).
- One full Roman Urdu guide page: `/guides/bijli-ka-bill-check-karne-ka-tarika/` (lang ur-Latn), plus Roman labels linking to it.

## What was done
- Hero: "All of Pakistan's portals, in one place." + English sub-line. Checker line in English.
- Institution pages: `stepsUr` field, data and renderer removed; English steps remain. Roman summary/guide sections and inline Roman sentences removed (English content around them kept; 2 empty paragraphs cleaned).
- Roman FAQs removed; their English equivalents remain.
- Roman guide page converted fully to English: "How to Check Your Electricity Bill" — same slug, same structure, facts, links, HowTo and FAQs in English; `lang: ur-Latn` removed; hreflang `ur-Latn` alternates removed; modified 2026-12-23 (sitemap lastmod updated). Link labels in guides/pillars/index now English.
- Official scheme names kept as-is (Apna Ghar, Apni Chhat Apna Ghar, Apni Zameen Apna Ghar) — these are programme names, not Roman Urdu copy. Slugs/URLs unchanged, so no page or link breaks.

## Urdu script — kept
Urdu-script content is untouched (character counts identical before/after):
- `/bijli-ka-bill-check-karne-ka-tariqa/` Urdu guide (7,653 Urdu chars in guides.ts).
- Urdu snippets in discoUnique (4,473), info (1,472), hub-punjab-v2 (642), hub-kpk-v2 (208), hub-pak (170), guidesIndex (81), disco (16).
- Sehat Sahulat Urdu-script section kept; only its Roman twin was removed.

## Verification
- `grep "Roman Urdu|ur-Latn|stepsUr" src` → zero. Roman-word audit (karein/kholein/tamam/aik/bijli/tarika/kaise/kyun/chahiye…) → zero visible copy (only slugs/cover filename).
- Lint clean, tests 101/101, build clean, sitemap 234 URLs.
- Dist check: no "Roman Urdu"/hero Roman/checker Roman in built HTML/JS; English hero + converted guide present; Urdu guide present.

## Changed files (17 src + sitemap)
src/components/HomeView.tsx; src/data/hub/hubTypes.ts; hub-balochistan{,-v2}.ts; hub-kpk{,-v2}.ts; hub-pak{,-v2}.ts; hub-punjab{,-v2}.ts; hub-sindh{,-v2}.ts; src/data/routes/guides.ts; guidesIndex.ts; info.ts; pillars.ts; src/router/routes.ts; public/sitemap.xml.

## Watch item for bhai
The converted guide now overlaps the existing English guide `/guides/check-electricity-bill-online-pakistan/` in topic (wording differs). Options later: keep both, or 301 the converted slug into the main English guide. No page was deleted in this tranche, per standing rule.

Backup of pre-change source: /tmp/pakportal-src-before-roman-removal-20261223.tgz (ephemeral).
