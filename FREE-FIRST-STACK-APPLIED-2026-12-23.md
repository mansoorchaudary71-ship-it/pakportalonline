# Free-first stack applied to PakPortalOnline — 2026-12-23

Video: "Be a Vibe Coder, not a Dumb Coder" (@ai.with.etqad), 15 shown categories. Skill locked at `~/workspace/custom-skills/free_first_stack/SKILL.md`. No paid service, no migration.

## Already aligned (kept, not replaced)
- Frontend React + Tailwind, static prerender (310 sitemap URLs) — Next.js migration rejected as fashion.
- Hosting GitHub Pages free preview; Cloudflare Workers Free bill API; `_headers` ready for Cloudflare Pages at domain launch.
- Database/auth/payments: none needed — saved references stay browser-local; no accounts, no checkout. Supabase/Clerk/Auth0/Razorpay/Cashfree/Stripe not added.
- File storage: none; bill PDF/print generated browser-local.
- Email/forms: mailto contact form, stores nothing; Resend/Brevo/Tally not added (no server need, privacy).
- Design/icons/images: Figma workflow, Lucide icons, Wikimedia photos with Methodology credits.
- Code/automation: GitHub; Muse scheduled jobs instead of hosted n8n.

## Changes staged this tranche
1. Hero Faisal Mosque image: responsive `srcSet` 640/960/1280/1920 + `sizes=100vw` (phones no longer download 1920px hero).
2. PWA manifest: real 192/512 PNG icons added, relative `start_url`/`scope` so preview subpath and custom domain both work, navy background.
3. Cloudflare-ready `_headers`: Permissions-Policy (camera/mic/geolocation/payment off) + immutable 1-year cache for hashed `/assets/*` and `/fonts/*`.

## Owner-only later
Domain purchase/DNS/mailbox (registrar his choice), Cloudflare Pages move only at domain launch if he chooses, OG binary upload.
