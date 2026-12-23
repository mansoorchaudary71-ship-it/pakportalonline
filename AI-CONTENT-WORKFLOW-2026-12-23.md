# PakPortalOnline — AI Content Workflow Implementation (23 Dec 2026)

Method: Ghulam Ali "AI Content writing masterclass" workflow locked in content skill §9 — research → unique information → outline → writing rules → QA gate — applied site-wide, no step skipped, verify-first throughout. Sales claims (speed/ranking promises) rejected.

## Step 1–2 Research + unique information
Competitor analysis of top pages for DISCO bill check (LESCO), institution portals (NADRA Pak Identity, PPSC), and electricity-bill guide. Table stakes confirmed present on PakPortal; gaps implemented: error-decoder tables on provider pages (7 added, 24/25 covered; Wi-Tribe excluded — provider gone), "What you need" document lists on 28 institution pages (from each page's own verified inputs), related guides/tools strips breaking the institution↔guide island, DISCO guides/tools/province blocks.

## Step 3–4 Outline + writing rules
Answer-first structure, short paragraphs, active voice, banned filler removed ("unlock" 11 → 0). Titles ≤60 chars (22 over → 0), meta descriptions 140–160 (18 under 120 → 0), duplicate titles/descriptions 0.

## Step 5 QA gate (measured from prerendered dist)
- Sitemap 309 → 310 URLs (new /changelog/)
- Labelled Sources block: ~228 → 310/310
- dateModified == sitemap lastmod == visible Last updated: 257 → 310/310, 0 mismatch; prerender guard added
- Tool FAQPage schema: 0/4 → 4/4 matching visible FAQs; FAQPage total 304/310
- Institution related-guides strip 222/222; guide reciprocal strip 23/23
- DISCO pages link calculator + 3 guides + province portal (11/11)
- Pillars completed: KE + AJK electricity + net-metering + peak-hours on electricity; Wi-Tribe on internet; gas duplicate guide; vehicle institution links
- Guide siblings capped 21 → 7 topically nearest
- AJK/GB portals: FAQs 2 → 6 each, intros thickened, clusters defined, AJK electricity card added; stale portal counts corrected (Punjab 76/62, Sindh 42/36, KPK 39/36, Balochistan 28/26)
- Homepage mobile-bills pillar card added; hero search adds AJK/GB portals + AJK electricity
- WSSC KPK sources added (wsscswat.org.pk, wsscm.org.pk)
- Lint clean, tests 101/101, build + prerender clean

## Honest residuals
- Institution FAQ counts exceed skill's 5–6 (AnswerThePublic expansion earlier today; median 8) and answers median 25 words vs 40–60 spec — deliberate coverage vs spec conflict, not silently trimmed.
- BISE cluster similarity max 24.46% (pre-existing watch item) still needs dedicated rewrite.
- 43 pages under 900 words before this tranche (mostly trust/tools/BISE); AJK/GB now thickened.
- Guide source map in template must sync if guide source data changes (documented in code).
- No ranking/traffic guarantee — workflow structures quality; gates decide.
