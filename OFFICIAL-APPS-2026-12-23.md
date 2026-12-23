# Official apps audit — 23 Dec 2026

Verified against live Google Play / App Store listings (publisher checked).
55 pages gained an "Official mobile app" section: 29 provider pages +
26 institution pages. Data: `src/data/officialApps.ts`; renderer:
`src/components/OfficialAppSection.tsx` (navy #0B2D54 / gold #CCA125,
rectangular). Each section: unique 2-paragraph copy (max sibling
5-word containment 8.6%), feature list, store buttons, publisher name,
clone-app warning. Lint clean, tests 101/101, build clean, sitemap 234,
55 prerendered pages contain the section.

## Key findings
- DISCOs: IESCO/LESCO/MEPCO/FESCO/GEPCO have PITC "Smart" apps
  (GEPCO Android-only); QESCO keeps QESCO LIGHT (Android, old listing);
  PESCO/HESCO/HAZECO/SEPCO/TESCO dedicated apps withdrawn or never
  existed — linked to national Power Smart (+ Roshan Pakistan Android
  alternative). K-Electric: KE Live both stores.
- Gas/water/telecom: SNGPL ConnectOn (Android verified), SSGC Customer
  Connect, shared Punjab WASA for all 5 WASAs, KWSC Unified, Suthra
  Punjab Shehri, UPTCL (PTCL+Ufone), My Nayatel, My Transworld,
  SIMOSA Jazz World, My Zong, My Telenor/UfoneTelenor, PSCA Public
  Safety for Punjab e-Challan.
- Federal: Citizen Portal, FBR Tax Asaan, PTA DVS (+CMS), National
  Savings Digital, RABTA (authorised Railways booking), PAA Mobile,
  Sehat Sahulat (State Life), PNMC Licensing.
- Provincial: ePay Punjab, Punjab Zameen (PLRA/PULSE), Dastak Punjab
  (Maryam Ki Dastak/DLIMS/e-Khidmat), SED SIS, TRACS, SP CONNECT,
  SPSC, Sindh Youth Card, Zama KP, KP Dastak, Police Sahulat Markaz.

## NOT verified — no link added (no fake)
StormFiber, WorldCall, Wi-Tribe, Islamabad e-Challan, Punjab/Sindh
vehicle verification, SECP, FPSC, HEC, PEC, PMDC, BISP, Prize Bonds,
Pakistan Bar Council, NHMP Humsafar (no current listing; e-NHMP is
departmental), Wafaqi Mohtasib (publisher is an individual — skipped
for safety), LDA (app exists, URL unretrieved), eBiz, PPSC, Kissan
Card, MTMIS, Sindh Zameen (removed 2018), e-Stamp Sindh, e-Pay Sindh,
KPPSC, WSSP Safa Pekhawar (URL unretrieved), Q-WASA, Balochistan
land/excise/BPSC, Balochistan Traffic Police (publisher ambiguity),
boards (BISE etc.), most scholarship/welfare schemes.
