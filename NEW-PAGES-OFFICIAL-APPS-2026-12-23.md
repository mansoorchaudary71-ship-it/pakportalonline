# New institution pages — official app direct buttons (23 Dec 2026)

User check: NADRA page mentioned Pak Identity but had no direct Play/App Store buttons in an Official mobile app section. Fixed for NADRA and all 73 new institution pages audited.

- Added 35 verified OfficialAppSection entries in src/data/officialApps.ts (institution app pages 26 -> 61; plus 29 provider pages = 90 app sections sitewide).
- NADRA Pak Identity: Google Play pk.gov.nadra.pakid + App Store id1563975817, publisher National Database & Registration Authority, direct "Get it on Google Play" / "Download on the App Store" buttons.
- Federal added: DGIP Passport Fee Asaan (Play only), ECP Click ECP, FBR Tax Asaan, PTA CMS (noted: not SIM-count checker), FBISE, NHA M-Tag One Network, NDMA Disaster Alert, Supreme Court (Play only), CDA Mobile (transport, noted not complaint/building), DRAP Mehfooz Dawa, PEMRA, OPF PakTok.
- Punjab/Sindh added: Punjab Police Pakistan, PSCA Public Safety, Punjab Job Center, Suthra Punjab Shehri (LWMC), Ombudsman Punjab OPMIS, Green Punjab (EPA), Magnificent Punjab (TDCP), ePay Punjab (Excise), Lahore High Court, Sindh Police Services/SP CONNECT, SBCA Smart (complaint/file only, not e-permit), SSWMB Complaints, PDMA Sindh Alerts, Ombudsman Sindh, Excise Sindh (vehicle only, not property tax), SHC Case Flow.
- KPK/Balochistan/AJK/GB added: Police Sahulat Markaz, Dastak KP (KPITB), KP Tourism, Balochistan Women Safety, Quick Fix AJK, GB Pay.
- No verified official app, no link added: NTS, FIA, WAPDA, PBS, NIH, CCP, SMEDA, IBCC (stale), IHC (no live store listing), Rescue 1122 Punjab/KP, PDMA Punjab/KP/Balochistan, Information Commissions, KMC, Sindh Safe Cities, Sindh Food Authority (unverified publisher), STEVTA, Sindh HEC, KP Food/Ombudsman/TEVTA, Peshawar/Balochistan High Courts, BDA, Balochistan Food/Ombudsman/Jobs, AJK PSC/BISE/Police, GB PSC/KIU/Police.
- Publisher shown exactly as on store listing (NITB/PITB/KPITB/contractors named, not disguised as institution).
- Verify: lint clean, tests 101/101, build clean, sitemap 309, NADRA prerender has both store buttons, 61 institution pages with Official mobile app section.
