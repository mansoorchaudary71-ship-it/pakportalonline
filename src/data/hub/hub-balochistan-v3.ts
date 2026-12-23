/**
 * Hub data — Balochistan portal, v3 tranche (8 new institutions).
 *
 * Verified 23 Dec 2026 against official pages read the same day
 * (pdma.gob.pk, bfa.gob.pk, pob.gov.pk, bhc.gov.pk cause lists,
 * jobportal.sit.gob.pk, home.balochistan.gov.pk) and the governing
 * Acts for BDA (1974) and RTI (2021). No fee or helpline is printed
 * unless an official page states it. Two honest limits: no verified
 * BDA housing portal or Balochistan Information Commission website
 * was found, so those pages are guide-only and say so plainly.
 * No app is recommended except where the authority itself lists one
 * (BFA); no store link is printed because none was verified.
 */

import type { HubInstitution } from "./hubTypes";

const EVIDENCE = "Official pages read 2026-12-23 (see sources on each page)";

export const V3_INSTITUTIONS: HubInstitution[] = [
  {
    slug: "balochistan-police-complaint",
    path: "/institution/balochistan-police-complaint/",
    portal: "balochistan",
    name: "Balochistan Police — Complaint & FIR Guidance",
    shortName: "Balochistan Police",
    dept: "Balochistan Police",
    category: "complaints",
    mode: "B",
    officialUrl: "https://balochistanpolice.gov.pk/e-complaints",
    officialLabel: "balochistanpolice.gov.pk",
    blurb:
      "Report a crime at your police station, complain about police conduct through the IGP Complaint Center 1715 or the e-complaints page, and use Khidmat Markaz services in Quetta.",
    title: "Balochistan Police Complaint 1715 & E-Complaints",
    description:
      "Balochistan Police e-complaints, IGP Complaint Center 1715 for FIR refusal or misconduct, emergency 15, and Police Khidmat Markaz services explained.",
    h1: "Balochistan Police Complaint, FIR and Khidmat Markaz Guide",
    ctaLabel: "Open Balochistan Police e-complaints",
    ctaNote:
      "You are leaving PakPortalOnline for the Balochistan Police website. PakPortalOnline cannot register an FIR or a complaint for you.",
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "Balochistan Police questions citizens ask",
    quickFacts: [
      { label: "Emergency", value: "Police 15" },
      { label: "Police conduct complaints", value: "IGP Complaint Center 1715 (call or SMS)" },
      { label: "Online complaints", value: "balochistanpolice.gov.pk/e-complaints" },
      { label: "Crime reporting", value: "Your local police station — an e-complaint is not an FIR" },
      { label: "Citizen services", value: "Police Khidmat Markaz portal (pkm.balochistanpolice.gov.pk), mobile units in Quetta" },
    ],
    intro: [
      "Most people reach Balochistan Police for one of three different reasons, and each has a different door. Reporting a crime belongs at the police station for the area where it happened. Complaining that the police themselves refused an FIR, delayed an investigation or demanded money belongs with the Inspector General's complaint system. Getting a character certificate or a copy of an FIR is a facilitation service handled through the Police Khidmat Markaz. Mixing these up is why many citizens feel the online system ignored them: they filed a conduct complaint when they needed a station, or queued at a station for a certificate a service centre issues.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Reporting a crime: the station still comes first" },
      {
        type: "paragraph",
        text: "Balochistan Police publishes an e-complaints page, but an e-complaint is not a substitute for an FIR. If a theft, assault, fraud or other offence has happened, go to the police station covering the place of occurrence, give your statement, and ask for the FIR number and a copy once it is registered. Take your CNIC and write down the date, time and place, what happened in your own words, and the names or descriptions of anyone involved, plus witnesses if there are any. In an emergency, call Police 15 first and deal with paperwork after people are safe. If the station refuses to register the case or keeps delaying, note the officer's name, the time and what was said — that record is exactly what the complaint system below needs.",
      },
      { type: "heading", level: 2, text: "Complaining about the police: 1715 and e-complaints" },
      {
        type: "paragraph",
        text: "The IGP Complaint Center on 1715, by call or SMS, is the channel Balochistan Police itself publicises for complaints about its own conduct: non-registration of an FIR, faulty or biased investigation, illegal detention, arrest of an innocent person, a false FIR, slackness in duty and demands for a bribe. The same complaints can be lodged through the e-complaints page on balochistanpolice.gov.pk, where supporting documents can be attached; keep the mobile number you give active, because updates are sent by SMS. State facts, not conclusions: the station, the date, the officer if known, what you asked for and what happened. A short, dated account with any FIR number, application copy or receipt attached is far easier for a senior officer to act on than a long narrative.",
      },
      { type: "heading", level: 2, text: "What you need, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Decide which door fits: crime report at the station, conduct complaint to 1715 or e-complaints, certificate or FIR copy through Khidmat Markaz.",
          "Keep your CNIC, an active mobile number and any FIR number, application or receipt ready before you start.",
          "For a conduct complaint, write the station name, date and officer's name if known, then submit by call or SMS to 1715 or through the e-complaints page with documents attached.",
          "Save every acknowledgement, complaint number and SMS you receive; quote it in every follow-up.",
          "If nothing moves, escalate with that number rather than filing a fresh, duplicate complaint.",
        ],
      },
      { type: "heading", level: 2, text: "Khidmat Markaz: certificates and FIR copies" },
      {
        type: "paragraph",
        text: "The Police Khidmat Markaz is Balochistan Police's citizen facilitation service, with its own portal at pkm.balochistanpolice.gov.pk and mobile units working in Quetta. Its listed services include character certificates, police verification and a copy of an FIR, which saves a Quetta resident a trip back to a home district for routine paperwork. The Home and Tribal Affairs Department's character certificate page adds the practical checklist: a copy of your CNIC, passport-size photographs, proof of residence or permanent district address, and biometrics clearance through the district Police Khidmat Markaz, with verification coordinated with district police and Special Branch. Fees and processing times quoted in unofficial guides conflict with each other, so confirm the current fee and timeline at the counter or on the portal before you travel, and never pay an agent who promises a certificate without biometrics.",
      },
      { type: "heading", level: 2, text: "Warnings and where else to turn" },
      {
        type: "paragraph",
        text: "Three warnings matter. First, only trust addresses ending in balochistanpolice.gov.pk or balochistan.gov.pk; lookalike sites harvest CNIC copies. Second, nobody from the police needs your bank details, one-time codes or money sent to a personal account to register an FIR or close a complaint — a demand like that is itself a complaint for 1715. Third, an online complaint does not stop a limitation period or replace a court remedy: if an FIR is still refused after escalation, a Sessions Judge acting as ex-officio Justice of the Peace can be approached under section 22-A(6) of the Code of Criminal Procedure, and a lawyer can advise on that route. For grievances against provincial departments generally, the Provincial Ombudsman is the separate forum linked below.",
      },
    ],
    sources: [
      { label: "Balochistan Police e-complaints", href: "https://balochistanpolice.gov.pk/e-complaints" },
      { label: "Police Khidmat Markaz portal", href: "https://pkm.balochistanpolice.gov.pk/" },
      { label: "Home Department Balochistan — complaint and character certificate guidance", href: "https://home.balochistan.gov.pk/services" },
    ],
    stepsEn: [
      "For an emergency call Police 15; to report a crime, visit the police station for the area and ask for the FIR number and copy.",
      "For police misconduct, call or SMS the IGP Complaint Center on 1715, or lodge an e-complaint with supporting documents attached.",
      "Keep your CNIC and an active mobile number ready, and save every complaint number and SMS update.",
      "For a character certificate or FIR copy in Quetta, use the Police Khidmat Markaz portal and mobile units.",
    ],
    inputs: [
      "CNIC",
      "Active mobile number for SMS updates",
      "Police station name, date and officer name if known (conduct complaints)",
      "FIR number or application copy, if one exists",
      "Photographs and proof of residence for a character certificate",
    ],
    warnings: [
      "An e-complaint is not an FIR. Report crimes at the police station; use 1715 for complaints about police conduct.",
      "Never send money or one-time codes to anyone claiming they can register or close your case.",
      "Confirm character certificate fees and timelines on the official portal or counter — unofficial figures conflict.",
    ],
    helpline: "1715 (IGP Complaint Center); emergency Police 15",
    faqs: [
      { q: "Can I register an FIR fully online in Balochistan?", a: "No. The e-complaints page takes complaints, including about FIR refusal, but registering a crime still happens at the police station for the area. Ask for the FIR number and a copy once registered." },
      { q: "What does the 1715 IGP Complaint Center handle?", a: "Complaints about police conduct: non-registration of FIR, faulty investigation, illegal detention, arrest of an innocent person, false FIR, slackness in duty and bribe demands. Call or send an SMS to 1715." },
      { q: "What number do I call in an emergency?", a: "Police 15. Deal with safety first, then the station visit and paperwork." },
      { q: "Where do I get a police character certificate in Quetta?", a: "Through the Police Khidmat Markaz — its portal is pkm.balochistanpolice.gov.pk and mobile units work in Quetta. Keep your CNIC copy, photographs and proof of residence ready, and confirm the current fee at the counter." },
      { q: "The station refused my FIR and 1715 has not resolved it. What next?", a: "Escalate quoting your complaint number, and consider the legal route: a Sessions Judge as ex-officio Justice of the Peace can direct police action under section 22-A(6) CrPC. A lawyer can advise on filing that application." },
      {
        q: "How do I complain about Balochistan Police conduct online?",
        a: "Lodge an e-complaint at balochistanpolice.gov.pk/e-complaints with supporting documents attached, or call or SMS the IGP Complaint Center on 1715. Keep your CNIC and an active mobile number ready, and save every complaint number and SMS update.",
      },
      {
        q: "Why is an e-complaint not the same as an FIR?",
        a: "The e-complaints page takes complaints, including about FIR refusal, but registering a crime still happens at the police station for the area where it occurred. Report the crime there, ask for the FIR number and a copy, and use 1715 when the complaint is about police conduct itself.",
      },
      {
        q: "Which services does the Police Khidmat Markaz offer in Quetta?",
        a: "Character certificates, police verification and a copy of an FIR, through its portal at pkm.balochistanpolice.gov.pk and mobile units in Quetta — saving a trip back to a home district for routine paperwork. Confirm certificate fees and timelines on the official portal or counter.",
      },
    ],
    related: ["balochistan-ombudsman-complaint", "quetta-driving-licence-verification", "balochistan-information-commission-rti"],
    keywords: "Balochistan Police complaint 1715 e-complaints FIR Khidmat Markaz character certificate",
    evidence: `${EVIDENCE}; e-complaints and 1715 corroborated by Balochistan Police publicity and Home Department pages.`,
  },
  {
    slug: "pdma-balochistan-alerts",
    path: "/institution/pdma-balochistan-alerts/",
    portal: "balochistan",
    name: "PDMA Balochistan — Weather Alerts & Disaster Relief",
    shortName: "PDMA Balochistan",
    dept: "Provincial Disaster Management Authority Balochistan",
    category: "services",
    mode: "B",
    officialUrl: "https://www.pdma.gob.pk/",
    officialLabel: "pdma.gob.pk",
    blurb:
      "Official Balochistan disaster alerts, daily weather reports, monsoon contingency plans and how PDMA, PEOC and district DDMAs coordinate relief.",
    title: "PDMA Balochistan Alerts, Weather Reports & Relief",
    description:
      "PDMA Balochistan official site pdma.gob.pk: daily weather reports and advisory alerts, disaster preparedness, PEOC coordination and district DDMA relief route.",
    h1: "PDMA Balochistan Weather Alerts, Preparedness and Relief Route",
    ctaLabel: "Open PDMA Balochistan official site",
    ctaNote:
      "You are leaving PakPortalOnline for pdma.gob.pk. In a life-threatening emergency, contact local rescue and district administration first — do not wait for a website.",
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "PDMA Balochistan questions residents ask",
    quickFacts: [
      { label: "Authority", value: "Provincial Disaster Management Authority, Government of Balochistan" },
      { label: "Official site", value: "pdma.gob.pk (the .gob.pk ending is correct for Balochistan)" },
      { label: "Publishes", value: "Daily weather reports, advisory alerts, situation reports, monsoon contingency plans" },
      { label: "Coordination", value: "Provincial Emergency Operation Center (PEOC) with district DDMAs under Deputy Commissioners" },
      { label: "Hazards covered", value: "Floods, earthquakes, droughts, landslides, cyclones, heatwaves and tsunamis on the Gwadar coast" },
    ],
    intro: [
      "Balochistan is Pakistan's largest province and its hazards are spread just as wide: hill-torrent and river floods in the east, drought across the interior, earthquakes along its fault lines, heatwaves in Sibi and the Kachhi plain, and cyclone and tsunami risk on the Makran coast around Gwadar. The Provincial Disaster Management Authority is the provincial body that prepares for those events, coordinates the response when they happen, and publishes the alerts and situation reports residents and district administrations rely on. Its website, pdma.gob.pk, is the first official address to check in a developing emergency — the unusual .gob.pk ending is genuine, not a typing error.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What PDMA actually does" },
      {
        type: "paragraph",
        text: "PDMA's own mandate is to reduce disaster risk and vulnerability, particularly for poor and marginalised communities, and to manage floods, earthquakes, tsunamis, droughts, landslides and cyclones through a coordinated provincial approach aligned with national disaster policy. In practice that means preparedness before the season — contingency plans, risk assessments and awareness — coordination during an event, and relief and recovery afterwards. The authority points to milestones such as the Balochistan Disaster Management Act 2019, a Disaster Management Institute, regional disaster offices at divisional level and a disaster response force. It is a coordination authority, not a rescue service that arrives at your door: rescue, evacuation and relief distribution on the ground run through district administration, line departments and responders, which is why the district route below matters as much as the provincial website.",
      },
      { type: "heading", level: 2, text: "Alerts and reports on the official site" },
      {
        type: "paragraph",
        text: "The homepage carries a running section of Balochistan daily weather reports and advisory alerts, daily situation reports during the monsoon, and the current monsoon contingency plan as downloadable documents. During flood seasons it has also published relief assistance and loss-and-damage pages for affected districts, alongside hazard pages on flooding, drought, earthquake, heatwave, tsunami and cyclone. Read the date on every document before acting on it: advisory PDFs from earlier seasons remain on the site, and a forwarded screenshot of an old alert is a common source of panic. For the underlying forecast itself, PDMA links out to the Pakistan Meteorological Department's regional centre for Balochistan and the Flood Forecasting Division, which remain the authoritative sources for weather and river levels.",
      },
      { type: "heading", level: 2, text: "How relief reaches a district: PEOC and DDMA" },
      {
        type: "paragraph",
        text: "When an emergency develops, PDMA's Provincial Emergency Operation Center acts as the bridge between provincial line departments and district administrations, analysing and disseminating information and coordinating the response. At district level, a District Disaster Management Authority has been established in every district, comprising the Deputy Commissioner, police or levies and all line departments; it prepares the district disaster risk management plan, monitors hazards and vulnerable conditions, and runs the District Emergency Control Room under the Deputy Commissioner's office. For a household, the practical meaning is simple: damage assessment, relief lists and compensation processes are recorded through your district administration and DDMA, not by messaging a provincial page. Report losses to the district authorities with your CNIC and property details, and keep copies of anything you submit.",
      },
      { type: "heading", level: 2, text: "Preparing before the season" },
      {
        type: "list",
        items: [
          "In flood-prone areas, know the high ground and the route to it before the monsoon, and never cross a flooded causeway or hill torrent on foot or by vehicle.",
          "Keep CNICs, property papers and essential medicines in a waterproof folder you can grab quickly; photograph documents as a backup.",
          "In heatwave districts, follow PDMA and Met Department advisories, limit midday outdoor work, and watch elderly relatives and children first.",
          "On the Gwadar coast, learn the tsunami evacuation routes and safe areas PDMA signposts, and move to high ground immediately after a strong coastal earthquake.",
          "Store drinking water and dry food for several days where supply lines are long, and keep a charged torch and power bank ready.",
        ],
      },
      { type: "heading", level: 2, text: "Warnings: rumours, relief fraud and stale alerts" },
      {
        type: "paragraph",
        text: "Disasters attract two kinds of harm beyond the event itself. The first is the recycled alert: an old advisory or a video from another province forwarded as current news, which can trigger needless evacuation or, worse, make people ignore a real warning later. Always match an alert against the dated documents on pdma.gob.pk or the Met Department before sharing it. The second is relief fraud — individuals collecting money or CNIC copies in PDMA's name, or promising a place on a relief list for a fee. Official relief is recorded through district administration; nobody needs your bank password or one-time code, and no fee buys a place on a government list. If someone demands either, report it to the district administration or police rather than paying.",
      },
      { type: "heading", level: 2, text: "What you need" },
      { type: "list", items: ["CNIC for relief and damage records", "Property or residence details for loss assessment", "District and tehsil name so the correct DDMA handles your case"] },
    ],
    sources: [
      { label: "PDMA Balochistan official site", href: "https://www.pdma.gob.pk/" },
      { label: "PDMA Balochistan — vision, mission and objective", href: "https://www.pdma.gob.pk/about-us/vision-mission-objective" },
      { label: "PDMA Balochistan — district DDMAs", href: "https://www.pdma.gob.pk/ddmas" },
      { label: "PDMA Balochistan — Provincial Emergency Operation Center", href: "https://www.pdma.gob.pk/peoc" },
    ],
    stepsEn: [
      "Open pdma.gob.pk and check the dated daily weather reports and advisory alerts section.",
      "Cross-check forecasts with the Pakistan Meteorological Department links PDMA provides.",
      "In an emergency, contact local rescue and your district administration first; the DDMA under the Deputy Commissioner coordinates district relief.",
      "Record losses with the district authorities, keeping your CNIC, property details and copies of every submission.",
    ],
    inputs: [
      "CNIC for relief and damage records",
      "Property or residence details for loss assessment",
      "District and tehsil name so the correct DDMA handles your case",
    ],
    warnings: [
      "Check the date on every advisory — old-season PDFs stay on the site and forwarded alerts are often stale.",
      "PDMA coordinates; district administration and the DDMA record relief. No fee buys a place on a relief list.",
      "The correct address is pdma.gob.pk — Balochistan uses .gob.pk, unlike other provinces.",
    ],
    faqs: [
      { q: "What is the official PDMA Balochistan website?", a: "pdma.gob.pk. The .gob.pk ending looks unusual but is correct for Balochistan; other provinces use different endings, so check the address carefully." },
      { q: "Where do I see current weather and flood alerts?", a: "In the daily weather reports and advisory alerts section on pdma.gob.pk, cross-checked against the Pakistan Meteorological Department and Flood Forecasting Division links PDMA provides. Always read the document date." },
      { q: "Who records my flood or earthquake losses for relief?", a: "Your district administration through the District Disaster Management Authority under the Deputy Commissioner. PDMA coordinates provincially through its Emergency Operation Center, but district records drive relief." },
      { q: "Which hazards does PDMA Balochistan cover?", a: "Floods, earthquakes, droughts, landslides, heatwaves, cyclones and tsunamis, including the Gwadar coast where it has installed a satellite early warning system and marked evacuation routes." },
      { q: "Someone is collecting money in PDMA's name for relief. What should I do?", a: "Do not pay. Official relief is recorded through district administration without a fee, and nobody needs your bank details or one-time codes. Report the person to the district administration or police." },
      {
        q: "How do I check whether a PDMA Balochistan alert is current?",
        a: "Open pdma.gob.pk and read the date on the daily weather report or advisory before acting — old-season PDFs stay on the site and forwarded alerts are often stale or from another province. Cross-check the forecast with the Pakistan Meteorological Department links PDMA provides.",
      },
      {
        q: "Can PDMA record my losses directly for relief?",
        a: "No — PDMA coordinates provincially through its Provincial Emergency Operation Center, while your district administration through the DDMA under the Deputy Commissioner records losses and relief. Keep your CNIC, property details and copies of every submission; no fee buys a place on a relief list.",
      },
      {
        q: "Why is the PDMA address pdma.gob.pk and not .gov.pk?",
        a: "Balochistan uses the .gob.pk ending, unlike other provinces, so pdma.gob.pk is the correct official address. Checking the ending carefully helps you avoid lookalike alert pages.",
      },
    ],
    related: ["balochistan-police-complaint", "balochistan-social-welfare-kumak", "balochistan-health-card"],
    keywords: "PDMA Balochistan pdma.gob.pk weather alert flood relief DDMA PEOC disaster",
    evidence: `${EVIDENCE}; homepage, mission, DDMA and PEOC pages read directly.`,
  },
  {
    slug: "bda-balochistan-housing",
    path: "/institution/bda-balochistan-housing/",
    portal: "balochistan",
    name: "BDA Balochistan — Housing & Development Guidance",
    shortName: "BDA Balochistan",
    dept: "Balochistan Development Authority",
    category: "land",
    mode: "B",
    isGuideOnly: true,
    officialUrl: "https://balochistan.gov.pk/wp-content/uploads/2024/10/The-Balochistan-Development-Authority-Act-1974.pdf",
    officialLabel: "balochistan.gov.pk",
    blurb:
      "What the Balochistan Development Authority is and is not: its 1974 economic-development mandate, and why Quetta housing schemes sit with QDA instead.",
    title: "BDA Balochistan Housing — What BDA Does & Does Not Do",
    description:
      "Balochistan Development Authority explained: 1974 Act mandate for economic and industrial development, no verified BDA housing portal, QDA for Quetta schemes.",
    h1: "BDA Balochistan and Housing: The Honest Route to the Right Authority",
    ctaLabel: "Read the BDA Act 1974 on balochistan.gov.pk",
    ctaNote:
      "You are leaving PakPortalOnline for the Government of Balochistan website. No verified BDA housing application portal exists — this page explains where housing matters actually go.",
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "BDA Balochistan housing questions buyers ask",
    quickFacts: [
      { label: "Authority", value: "Balochistan Development Authority (BDA), head office Quetta" },
      { label: "Legal basis", value: "Balochistan Development Authority Act, 1974 (Act X of 1974)" },
      { label: "Mandate", value: "Promotion of economic and industrial development of Balochistan" },
      { label: "Housing portal", value: "No verified BDA housing application or scheme-check portal was found" },
      { label: "Quetta housing", value: "Quetta Development Authority (QDA) — its own schemes and private scheme NOCs" },
    ],
    intro: [
      "People searching for BDA housing usually want one of two things: a plot in an official scheme, or proof that a private housing scheme selling plots is approved. The honest answer starts with a correction. The Balochistan Development Authority was created by the Balochistan Development Authority Act, 1974 to promote the economic and industrial development of the province — industrial estates and development projects, funded through the provincial Public Sector Development Programme — not as a housing-society regulator with an online plot portal. No verified BDA website offering housing applications, allotment checks or approved-scheme lists could be found, so this page will not invent one. It explains instead which authority actually handles your housing question.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What BDA is, on paper" },
      {
        type: "paragraph",
        text: "The 1974 Act, published on the Government of Balochistan website, establishes the Authority as a body corporate with its head office at Quetta, able to acquire and hold property and to sue and be sued in its own name. Its stated purpose is the promotion of economic and industrial development, and that is how it still appears in provincial planning: the Public Sector Development Programme lists the Balochistan Development Authority as a development agency with its own project portfolio, alongside separate entries for the Gwadar Development Authority, Physical Planning and Housing, and Urban Planning and Development. That structure is the clue for citizens — housing and town planning sit in their own departments and city authorities, while BDA's lane is broader economic and industrial development. A dealer who waves a BDA letter as proof a housing scheme is approved should be asked hard questions.",
      },
      { type: "heading", level: 2, text: "Where housing actually sits in Balochistan" },
      {
        type: "paragraph",
        text: "In Quetta, the housing authority is the Quetta Development Authority. QDA runs its own housing schemes — its Enclave Housing Scheme on Quetta–Sibi Road, with residential plot categories and civic facilities, is the current example on its official site — and it operates a one-window cell for NOCs of private housing schemes within its jurisdiction. In Gwadar, the Gwadar Development Authority is the corresponding body. Government servants have a separate route again: the Balochistan Government Servants Housing Foundation, created under its own 2007 Act to provide plots to provincial employees on a no-profit-no-loss basis. Each of these is a distinct legal body with its own schemes, eligibility and paperwork, which is why the first step in any plot purchase is naming the exact authority for that location — not accepting whichever acronym a seller mentions.",
      },
      { type: "heading", level: 2, text: "Checking a scheme before you pay" },
      {
        type: "list",
        ordered: true,
        items: [
          "Ask the seller which authority approved the scheme, and demand the approval or NOC letter with its number and date — a brochure claim is not approval.",
          "Confirm that authority actually has jurisdiction over the land's location; schemes sometimes name an authority with no control over that area.",
          "Match the plot to the approved layout plan: block, plot number, and the mouza and khasra numbers the approval covers.",
          "Verify the approval with the authority itself — for Quetta schemes, through QDA — before paying any booking amount.",
          "Check the land record and ownership separately, and visit the site to see roads, water and electricity as they are, not as rendered.",
        ],
      },
      { type: "heading", level: 2, text: "If you already hold BDA-linked papers" },
      {
        type: "paragraph",
        text: "Some families hold old allotment letters, receipts or correspondence connected with development authorities from decades past, and the absence of an online portal does not make those papers worthless — it makes the paper trail decisive. Keep originals safe, make copies, and approach the Authority's Quetta head office or the relevant department in person with CNIC and the complete file, asking in writing for the current status of the allotment and the procedure for transfer, possession or dues. Get any demand for payment as a written, official challan through a bank, never as cash to an individual, and keep the receipt. If an intermediary offers to regularise or transfer a file for a side payment, treat that as a red flag and verify directly with the office first.",
      },
      { type: "heading", level: 2, text: "Warnings about lookalike portals" },
      {
        type: "paragraph",
        text: "Because no verified BDA housing portal exists, any website offering BDA plot booking, online allotment checks or file verification in exchange for CNIC copies or payments should be treated as unofficial until the Government of Balochistan itself links to it. Private property portals may list schemes and name approving authorities, but a listing is marketing, not government approval. The safe sequence never changes: identify the real authority for the location, see its written approval covering that exact land, verify with that authority, check the revenue record, and only then pay — through traceable banking channels against official receipts. The related QDA guide below covers Quetta's own schemes and approval checks in detail.",
      },
      { type: "heading", level: 2, text: "What you need" },
      { type: "list", items: ["CNIC", "Scheme approval or NOC letter with number and date", "Approved layout plan showing block and plot number", "Allotment letter and payment receipts for existing files"] },
    ],
    sources: [
      { label: "Balochistan Development Authority Act, 1974 (balochistan.gov.pk)", href: "https://balochistan.gov.pk/wp-content/uploads/2024/10/The-Balochistan-Development-Authority-Act-1974.pdf" },
      { label: "Quetta Development Authority official site", href: "https://qda.gob.pk/" },
      { label: "Government of Balochistan — provincial portal", href: "https://balochistan.gov.pk" },
    ],
    stepsEn: [
      "Identify the real authority for the location: QDA in Quetta, GDA in Gwadar, the Government Servants Housing Foundation for eligible employees.",
      "Demand the scheme approval or NOC letter and match your plot to the approved layout plan and land numbers.",
      "Verify the approval with that authority before paying, and check the land record separately.",
      "For old BDA-linked papers, visit the Quetta head office in person with CNIC and the complete file, and pay only against official bank challans.",
    ],
    inputs: [
      "CNIC",
      "Scheme approval or NOC letter with number and date",
      "Approved layout plan showing block and plot number",
      "Allotment letter and payment receipts for existing files",
    ],
    warnings: [
      "No verified BDA housing portal exists. Treat sites offering BDA plot booking or file checks for payment as unofficial.",
      "BDA's 1974 mandate is economic and industrial development — a BDA letter is not, by itself, housing scheme approval.",
      "Never pay booking amounts before verifying approval with the authority that has jurisdiction over the land.",
    ],
    faqs: [
      { q: "Does BDA Balochistan sell housing plots online?", a: "No verified BDA housing application or plot-booking portal was found. BDA was created under the 1974 Act for economic and industrial development; treat any site selling BDA plots online as unofficial." },
      { q: "Which authority approves housing schemes in Quetta?", a: "The Quetta Development Authority. QDA runs its own schemes, such as the Enclave Housing Scheme, and a one-window cell for private housing scheme NOCs in its jurisdiction." },
      { q: "I am a Balochistan government servant. Is there a housing route for me?", a: "Yes, a separate one: the Balochistan Government Servants Housing Foundation, established under a 2007 Act to provide plots to provincial government servants on a no-profit-no-loss basis. It is distinct from BDA and QDA." },
      { q: "A dealer showed me a BDA letter for a housing scheme. Is that approval?", a: "Not by itself. Ask which authority approved the scheme, demand the NOC with number and date, confirm that authority has jurisdiction over the land, and verify with the authority before paying." },
      { q: "I hold old BDA allotment papers. What should I do?", a: "Keep originals safe and approach the Authority's Quetta head office in person with your CNIC and complete file, asking in writing for the allotment status and transfer procedure. Pay only against official bank challans." },
      {
        q: "How do I verify a housing scheme in Balochistan before paying?",
        a: "Identify the authority with jurisdiction — QDA in Quetta, GDA in Gwadar — demand the scheme approval or NOC letter, match your plot to the approved layout plan and land numbers, verify the approval with that authority, and check the land record separately before paying anything.",
      },
      {
        q: "Can I check a BDA plot or file online?",
        a: "No verified BDA housing application or scheme-check portal was found, so a site offering BDA plot booking, allotment checks or file verification for CNIC copies or payment should be treated as unofficial until the Government of Balochistan itself links to it.",
      },
      {
        q: "Why is a BDA letter not housing scheme approval?",
        a: "BDA's mandate under the Balochistan Development Authority Act, 1974 is economic and industrial development, not housing approval. A BDA letter alone does not approve a scheme — the approving authority for the land, such as QDA in Quetta, must have issued the NOC.",
      },
    ],
    related: ["qda-quetta-housing-schemes", "balochistan-land-record", "gda-gwadar"],
    keywords: "BDA Balochistan Development Authority housing plots QDA Quetta scheme approval NOC",
    evidence: `${EVIDENCE}; BDA Act 1974 and PSDP listings read, QDA site corroborated, no BDA housing portal found.`,
  },
  {
    slug: "balochistan-food-authority-complaint",
    path: "/institution/balochistan-food-authority-complaint/",
    portal: "balochistan",
    name: "Balochistan Food Authority — Complaint & Licence",
    shortName: "BFA Complaint",
    dept: "Balochistan Food Authority",
    category: "complaints",
    mode: "B",
    officialUrl: "https://bfa.gob.pk/",
    officialLabel: "bfa.gob.pk",
    blurb:
      "Report unsafe food to the Balochistan Food Authority by WhatsApp or website, track your complaint number, and apply for a food business licence or product registration.",
    title: "Balochistan Food Authority Complaint & Licence Guide",
    description:
      "BFA Balochistan complaint on WhatsApp 0333-4664507 or bfa.gob.pk, complaint tracking, food business licence and product registration steps explained.",
    h1: "Balochistan Food Authority Complaint, Tracking and Food Licence",
    ctaLabel: "Open Balochistan Food Authority site",
    ctaNote:
      "You are leaving PakPortalOnline for bfa.gob.pk. PakPortalOnline cannot lodge or track your food complaint for you.",
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "Balochistan Food Authority questions consumers ask",
    quickFacts: [
      { label: "Authority", value: "Balochistan Food Authority (BFA), established under the BFA Act, 2014" },
      { label: "Complaint WhatsApp", value: "+92 333 4664507 (call or message, per BFA's own FAQ)" },
      { label: "Online", value: "Complaint, tracking, licence and product registration through bfa.gob.pk" },
      { label: "Licence time", value: "Usually two to three weeks, per BFA's FAQ" },
      { label: "Official app", value: "BFA lists an official app on its site — reach it only from bfa.gob.pk links" },
    ],
    intro: [
      "Expired packaged food, adulterated milk and spices, unhygienic kitchens and unlicensed food businesses are the everyday complaints the Balochistan Food Authority exists to act on. BFA is the province's statutory food safety regulator, established under the Balochistan Food Authority Act, 2014, with powers to license food businesses, inspect premises, take samples, issue improvement and prohibition orders, and prosecute offences. For a consumer, the useful part is simpler: BFA accepts complaints by WhatsApp and through its website, gives you a complaint number, and lets you track what happened to it. For a food business, the same website is the door to licensing and product registration.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Reporting unsafe food as a consumer" },
      {
        type: "paragraph",
        text: "BFA's own FAQ gives two complaint routes: call or message its WhatsApp number, +92 333 4664507, or complain through the website and its official map. A complaint that inspectors can act on names the business and its exact location, says what you saw — expired dates, suspected adulteration, dirty preparation areas, food stored beside chemicals — and when you saw it. A clear photograph of the product, its expiry date or the premises helps more than a long message, but do not put yourself at risk to take one. Keep any packaging, receipt or leftover sample sealed and untouched until the authority advises you, because a sample that has been opened, mixed or thrown away cannot be tested. Note the complaint number you are given; it is your only key to tracking.",
      },
      { type: "heading", level: 2, text: "Tracking your complaint" },
      {
        type: "paragraph",
        text: "After registering a complaint, BFA issues a complaint number, and its FAQ confirms you can track the complaint on the website by entering that number to see its status. That tracking page is worth using before calling again: it tells you whether the complaint is recorded and progressing without another round of messages. Understand what the authority can and cannot deliver, though. BFA inspects, samples, fines, seals and prosecutes; it does not refund your money or award compensation for illness — that is a consumer court matter, where your BFA complaint record and any test result become supporting evidence. If people have fallen seriously ill, seek medical treatment first and preserve samples and receipts; health comes before paperwork, and the complaint can follow with better evidence.",
      },
      { type: "heading", level: 2, text: "Licence and product registration for food businesses" },
      {
        type: "paragraph",
        text: "Anyone running a food business in Balochistan — restaurant, bakery, dairy, packaged-food producer, distributor or retailer covered by the Act — needs BFA licensing, and packaged products need registration. BFA's FAQ says you can apply for a licence or product registration through the website, the BFA app, or the manual procedure, and that the licence procedure usually takes two to three weeks. The downloads section carries the governing documents: the BFA Act 2014 and its amendments, the registration and licensing rules, application forms and the banned items list, so read the rules for your business category before applying rather than relying on a consultant's summary. Licence fees depend on category and are not printed here because no single verified figure covers every business — confirm the fee for your category on the official portal or at the BFA office, and pay only through official channels against a receipt.",
      },
      { type: "heading", level: 2, text: "Inspections, SOPs and staying compliant" },
      {
        type: "list",
        items: [
          "Read the BFA standard operating procedures for your business type on the official site and fix gaps before an inspection finds them.",
          "Expect a food safety team — deputy director, food safety officer, supervisor and support staff — to check hygiene, storage, labelling and licence display.",
          "An improvement notice is a chance to correct faults within the given time; ignoring it invites prohibition orders, fines or sealing.",
          "Train food handlers and keep records of sourcing, so adulterated stock can be traced back to its supplier.",
          "Never pay an inspector or intermediary in cash to overlook a fault — that converts a correctable problem into a criminal one.",
        ],
      },
      { type: "heading", level: 2, text: "Warnings and the official app" },
      {
        type: "paragraph",
        text: "BFA lists an official app on bfa.gob.pk, and its FAQ mentions applying through the BFA app as one of the licence routes. Because app-store search results are full of lookalikes, reach the app only through links on the authority's own website, and check the developer name before installing anything that asks for business documents. The same caution applies to complaint numbers: only the WhatsApp number published on bfa.gob.pk is BFA's, and nobody from the authority needs your bank details to register a complaint. Finally, keep expectations proportionate — a complaint triggers inspection and process, not instant closure — and use the tracking page to follow it rather than assuming silence means nothing happened.",
      },
      { type: "heading", level: 2, text: "What you need" },
      { type: "list", items: ["Business name and exact location", "Description and date of what you observed", "Photograph of product, label or expiry date where safe", "Complaint number for tracking", "Business documents for licence or product registration applications"] },
    ],
    sources: [
      { label: "Balochistan Food Authority official site and FAQ", href: "https://bfa.gob.pk/" },
      { label: "BFA downloads — Acts, rules, forms, banned items", href: "https://bfa.gob.pk/downloads/" },
    ],
    stepsEn: [
      "Note the business name, exact location, what you observed and when; photograph the product or expiry date if safe.",
      "Call or WhatsApp BFA on +92 333 4664507, or lodge the complaint through bfa.gob.pk.",
      "Keep the complaint number and track its status on the BFA website.",
      "Food businesses apply for licence or product registration through the website, the official app linked from bfa.gob.pk, or the manual procedure.",
    ],
    inputs: [
      "Business name and exact location",
      "Description and date of what you observed",
      "Photograph of product, label or expiry date where safe",
      "Complaint number for tracking",
      "Business documents for licence or product registration applications",
    ],
    warnings: [
      "BFA inspects and prosecutes; it does not refund purchases. Compensation claims belong in consumer court.",
      "Install the BFA app only through links on bfa.gob.pk — lookalike apps harvest business documents.",
      "Confirm your licence fee category on the official portal; no single fee covers every food business.",
    ],
    helpline: "0333-4664507 (call or WhatsApp, per BFA FAQ)",
    faqs: [
      { q: "How do I complain about unsafe food in Balochistan?", a: "Call or WhatsApp the Balochistan Food Authority on +92 333 4664507, or complain through bfa.gob.pk. Give the business name, exact location, what you saw and when, with a photograph if safe." },
      { q: "How do I track my BFA complaint?", a: "Enter the complaint number issued when you registered on the BFA website tracking page to see its status, as BFA's own FAQ describes." },
      { q: "How long does a BFA food licence take?", a: "Usually two to three weeks, according to BFA's FAQ. Apply through the website, the official app linked from bfa.gob.pk, or the manual procedure." },
      { q: "Can BFA get my money back for spoiled food?", a: "No. BFA inspects, fines, seals and prosecutes. Refunds and compensation are consumer court matters, where your complaint record and any test result help as evidence." },
      { q: "Is there an official BFA app?", a: "BFA lists an official app on its website and mentions app applications in its FAQ. Reach it only through links on bfa.gob.pk and check the developer name before installing." },
      {
        q: "What details make a Balochistan Food Authority complaint actionable?",
        a: "The business name and exact location, what you observed — expired dates, suspected adulteration, dirty preparation areas, food stored beside chemicals — and when you saw it, with a photograph of the product or expiry date if safe. Send it by WhatsApp to +92 333 4664507 or through bfa.gob.pk.",
      },
      {
        q: "Where do food businesses apply for a BFA licence?",
        a: "Through bfa.gob.pk, the official app reached only from links on that site, or the manual procedure. Restaurants, bakeries, dairies, packaged-food producers, distributors and retailers covered by the BFA Act, 2014 need licensing, and packaged products need registration.",
      },
      {
        q: "Why confirm your BFA licence fee category before paying?",
        a: "No single fee covers every food business, so the category on the official portal decides the amount. The licence procedure usually takes two to three weeks, per BFA's FAQ.",
      },
    ],
    related: ["balochistan-ombudsman-complaint", "balochistan-police-complaint", "balochistan-health-card"],
    keywords: "Balochistan Food Authority BFA complaint WhatsApp licence registration bfa.gob.pk",
    evidence: `${EVIDENCE}; bfa.gob.pk homepage, FAQ and downloads read directly.`,
  },
  {
    slug: "balochistan-ombudsman-complaint",
    path: "/institution/balochistan-ombudsman-complaint/",
    portal: "balochistan",
    name: "Balochistan Ombudsman — Online Complaint (Mohtasib)",
    shortName: "Balochistan Ombudsman",
    dept: "Provincial Ombudsman Balochistan",
    category: "complaints",
    mode: "B",
    officialUrl: "http://pob.gov.pk/pob-portal/",
    officialLabel: "pob.gov.pk",
    blurb:
      "Free online complaint against Balochistan provincial departments: lodge at pob.gov.pk, get a diary number, and track with CNIC, WhatsApp and email updates.",
    title: "Balochistan Ombudsman Online Complaint & Tracking",
    description:
      "Provincial Ombudsman Balochistan online complaint at pob.gov.pk — free, diary number by WhatsApp and email, track with CNIC.",
    h1: "Balochistan Ombudsman (Mohtasib) Online Complaint and Tracking",
    ctaLabel: "Lodge a complaint on pob.gov.pk",
    ctaNote:
      "You are leaving PakPortalOnline for the Provincial Ombudsman Balochistan portal. The service is free — never pay anyone to file for you.",
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "Balochistan Ombudsman questions citizens ask",
    quickFacts: [
      { label: "Office", value: "Provincial Ombudsman (Mohtasib) Secretariat Balochistan, Quetta" },
      { label: "Official portal", value: "pob.gov.pk — lodge and track complaints online, 24/7" },
      { label: "Fee", value: "Free of charge, per the Ombudsman's own portal" },
      { label: "Documents", value: "Up to 5 supporting files (PDF or JPG) with the online form" },
      { label: "Tracking", value: "Diary number (POB-D-YYYY-NNNNNN) plus CNIC; updates by WhatsApp and email" },
    ],
    intro: [
      "When a Balochistan government office will not do its job — a file that never moves, a pension or payment stuck without explanation, an officer who will not follow the department's own rules — the Provincial Ombudsman, also called the Mohtasib, is the independent office built for exactly that grievance. It investigates maladministration by provincial government agencies, free of charge, without you hiring a lawyer or filing a court case. Its portal at pob.gov.pk now takes complaints online around the clock: you complete a bilingual form, attach your evidence, receive a diary number instantly, and follow every step by WhatsApp, email or the tracking page. This guide explains what belongs there, what does not, and how to file a complaint that gets acted on.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What the Ombudsman can and cannot examine" },
      {
        type: "paragraph",
        text: "The Ombudsman's jurisdiction covers the agencies of the Balochistan provincial government — departments, attached offices and bodies the province controls — where the complaint is maladministration: delay, neglect, incompetence, arbitrary or unfair decisions, or failure to follow law and procedure. It is not a court and not an appeal against every decision you dislike; a lawful decision properly made is not maladministration merely because it went against you. Federal bodies such as NADRA, the FIA or federal ministries fall under the federal Wafaqi Mohtasib, not Quetta. Private disputes — a shopkeeper, a landlord, a family matter — belong in court or with the relevant regulator. Choosing the right forum first saves months: provincial office, provincial Ombudsman; federal office, federal Mohtasib; crime, police; unsafe food, the Food Authority.",
      },
      { type: "heading", level: 2, text: "Filing online, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open pob.gov.pk and choose Lodge Complaint; the form is bilingual, so complete it in the language you write best.",
          "Name the department or agency, the office and officer if known, what went wrong, and the dates — facts in order, not conclusions.",
          "Attach up to five supporting documents as PDF or JPG: application copies, receipts, orders, or replies you received.",
          "Give a mobile number and email you actually use; your diary number and every update arrive by WhatsApp and email.",
          "Save the diary number, which follows the POB-D-YYYY-NNNNNN pattern, and quote it in all follow-up.",
          "If you later find more than five documents, the portal advises a fresh submission quoting your earlier diary number.",
        ],
      },
      { type: "heading", level: 2, text: "Tracking and what happens next" },
      {
        type: "paragraph",
        text: "Tracking needs only your diary number and CNIC on the portal, and the Secretariat says status updates also reach you by WhatsApp and email at every step, so you should not need to visit Quetta to learn where your case stands. Behind the portal, the Ombudsman's office examines the complaint, seeks the department's response, and can investigate where the facts require it, aiming at redress of the grievance rather than punishment for its own sake. Help the process by responding promptly if the office asks for a document or clarification, and by keeping your contact details current — a changed mobile number is the commonest reason updates seem to stop. If the department fixes the problem after the Ombudsman intervenes, confirm that in writing so the case can be closed on the record.",
      },
      { type: "heading", level: 2, text: "Writing a complaint that works" },
      {
        type: "paragraph",
        text: "Strong complaints share a shape. They identify the office and the service you were entitled to, state what you applied for and when, list each visit, letter or promise with dates, attach the paper trail, and end with the specific relief you seek — release of a payment, a decision on a pending application, correction of a record. Weak complaints argue about motives, attach nothing, and ask for everything in general. Before filing, it is usually worth one written application to the department itself, keeping a stamped copy or diary number, because the Ombudsman will ask what the department said when you approached it. File promptly while records and memories are fresh, and never exaggerate: a single false claim damages the true parts of your case.",
      },
      { type: "heading", level: 2, text: "Free means free: warnings" },
      {
        type: "paragraph",
        text: "The portal states plainly that lodging a complaint costs nothing, and the Secretariat describes its service as independent and free. Anyone charging a fee to file, promising a favourable outcome, or asking for money to speed up your diary number is not acting for the Ombudsman — decline and, if they claim official connection, report them. Equally, guard your CNIC and diary number: together they open your tracking page, so share them only with the office itself. Finally, keep the Ombudsman in its lane in your own planning. It can press a department to act lawfully and fairly; it cannot overturn a court order, register an FIR, or award you a contract. For records a department refuses to share, the right-to-information route in the next guide is the companion tool.",
      },
      { type: "heading", level: 2, text: "What you need" },
      { type: "list", items: ["CNIC", "Mobile number and email for WhatsApp and email updates", "Department or agency name, office and officer if known", "Up to five supporting documents (PDF or JPG)", "Diary number for tracking"] },
    ],
    sources: [
      { label: "Provincial Ombudsman Balochistan — official portal", href: "http://pob.gov.pk/pob-portal/" },
    ],
    stepsEn: [
      "Open pob.gov.pk and choose Lodge Complaint.",
      "Complete the bilingual form naming the provincial agency, the facts and dates, and attach up to five PDF or JPG documents.",
      "Save the diary number sent by WhatsApp and email.",
      "Track progress on the portal with your diary number and CNIC.",
    ],
    inputs: [
      "CNIC",
      "Mobile number and email for WhatsApp and email updates",
      "Department or agency name, office and officer if known",
      "Up to five supporting documents (PDF or JPG)",
      "Diary number for tracking",
    ],
    warnings: [
      "The service is free. Never pay anyone to file or expedite an Ombudsman complaint.",
      "Federal bodies belong to the Wafaqi Mohtasib; the Balochistan Ombudsman covers provincial agencies only.",
      "Keep your CNIC and diary number private — together they open your tracking page.",
    ],
    faqs: [
      { q: "Is the Balochistan Ombudsman complaint really free?", a: "Yes. The official portal states the service is free of charge, with online lodging and tracking available 24/7 at pob.gov.pk." },
      { q: "What complaints does the Provincial Ombudsman take?", a: "Grievances about maladministration by Balochistan provincial government agencies — delay, neglect, unfair or arbitrary handling. Federal bodies go to the Wafaqi Mohtasib instead." },
      { q: "How many documents can I attach online?", a: "Up to five supporting files in PDF or JPG with the bilingual form. If you have more, the portal advises a further submission quoting your earlier diary number." },
      { q: "How do I track my complaint?", a: "On pob.gov.pk with your diary number and CNIC. The Secretariat also sends updates by WhatsApp and email at every step." },
      { q: "Do I need a lawyer to complain to the Mohtasib?", a: "No. The process is designed for citizens to file directly, in Urdu or English, with their documents attached. A clear, dated account with evidence matters more than legal drafting." },
      {
        q: "Where do I lodge a Balochistan Ombudsman complaint online?",
        a: "At pob.gov.pk, choosing Lodge Complaint and completing the bilingual form naming the provincial agency, facts and dates, with up to five PDF or JPG documents attached. The diary number arrives by WhatsApp and email, and lodging is free, 24/7.",
      },
      {
        q: "Why might the Ombudsman not take my complaint?",
        a: "Its jurisdiction is maladministration by Balochistan provincial government agencies — delay, neglect, arbitrary or unfair decisions. A lawful decision properly made is not maladministration merely because it went against you, and federal bodies belong to the Wafaqi Mohtasib instead.",
      },
      {
        q: "Which details should a strong Mohtasib complaint include?",
        a: "The office and service you were entitled to, what you applied for and when, each visit, letter or promise with dates, the paper trail attached, and the specific relief you seek. Keep your CNIC and diary number private — together they open your tracking page.",
      },
    ],
    related: ["balochistan-information-commission-rti", "balochistan-police-complaint", "wafaqi-mohtasib-complaint"],
    keywords: "Balochistan Ombudsman Mohtasib online complaint pob.gov.pk diary number track",
    evidence: `${EVIDENCE}; pob.gov.pk portal read directly (crawl dated 2026-11-13).`,
  },
  {
    slug: "balochistan-information-commission-rti",
    path: "/institution/balochistan-information-commission-rti/",
    portal: "balochistan",
    name: "Balochistan Information Commission — RTI Requests",
    shortName: "Balochistan RTI",
    dept: "Balochistan Information Commission",
    category: "complaints",
    mode: "B",
    isGuideOnly: true,
    blurb:
      "Request government records under the Balochistan Right to Information Act 2021: CNIC copy, stated reasons, 15 working days, internal review and free Commission complaint.",
    title: "Balochistan RTI Request & Information Commission",
    description:
      "Balochistan Right to Information Act 2021: write to the information officer with CNIC copy and reasons, 15 working days, review and Commission complaint.",
    h1: "Balochistan Right to Information: Requesting Records and Complaining",
    ctaInternal: { label: "See the Balochistan Ombudsman guide", href: "/institution/balochistan-ombudsman-complaint/" },
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "Balochistan RTI questions citizens ask",
    quickFacts: [
      { label: "Law", value: "Balochistan Right to Information Act, 2021 (Act No. II of 2021)" },
      { label: "Apply to", value: "Public information officer of the Balochistan public body holding the record" },
      { label: "Must attach", value: "Copy of CNIC, and appropriate reasons for the request" },
      { label: "Reply time", value: "15 working days, extendable by up to 15 more for large searches" },
      { label: "If refused", value: "Internal review within 60 days, or a free complaint to the Information Commission" },
    ],
    intro: [
      "A tender result, a scheme beneficiary list, a sanction order, the record of a decision that affected your village or your job — Balochistan law gives citizens a right to ask for such records and a duty on public bodies to answer. The Balochistan Right to Information Act, 2021 replaced the older 2005 freedom-of-information framework and created the Balochistan Information Commission as the complaint forum when a body refuses, delays or answers incompletely. One honest limit first: no verified official website for the Commission could be found, and reporting through 2026 describes it as formed late and still short of its full membership. So this guide teaches the written route the Act itself prescribes, which works whether or not a portal exists.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Who can ask, and for what" },
      {
        type: "paragraph",
        text: "The Act gives an applicant the right of access to information and records held by a Balochistan public body, subject to the Act's exceptions — matters such as genuinely sensitive security information or personal data can be withheld, and a refusal must rest on those grounds rather than convenience. Two Balochistan requirements differ from some other provinces and catch applicants out: you attach a copy of your CNIC with the request, and you state appropriate reasons for seeking the information. Neither is a formality to skip; an application without them invites a procedural rejection that wastes the statutory clock. Frame the request narrowly — a named document, a defined period, a specific scheme or office — because a precise request is harder to refuse and faster to fulfil than a demand for everything on a subject.",
      },
      { type: "heading", level: 2, text: "Making the request, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Identify the public body that holds the record and its public information officer; departments must notify these officers, so check the department's own website or office notice board.",
          "Write a short application naming the record precisely, stating your reasons, and attach a copy of your CNIC.",
          "Submit it in a way that leaves proof: a stamped receiving copy, registered post, or email with delivery record, and note the date.",
          "Count 15 working days for the reply; the body may take up to 15 more working days where a large search or several offices are involved.",
          "Filing is free. Copying and postage may be charged at actual cost under the Commission's schedule, with no fee for the first ten pages.",
        ],
      },
      { type: "heading", level: 2, text: "If the answer is no, late or incomplete" },
      {
        type: "paragraph",
        text: "The Act gives two remedies, and they can be sequenced. First, internal review: within 60 days of the decision or the silence, ask the head of the public body to review it; the reviewing officer must decide within 14 days. A rejection is required to inform you of this right, so a bare refusal without that information is itself a defect worth quoting. Second, a complaint to the Balochistan Information Commission, which is free of charge; the Commission is to decide within 60 days, and the public body carries the burden of proving it acted according to the Act. The Act also backs the right with penalties for officers who obstruct or destroy information, including salary deductions or fines. Keep your stamped application copy and every reply — that paper trail is your evidence in either remedy.",
      },
      { type: "heading", level: 2, text: "The Commission's real-world status" },
      {
        type: "paragraph",
        text: "Citizens deserve candour about the institution behind the law. The Act required the Commission to be established within 120 days of commencement in 2021, headed by a Chief Information Commissioner with three further commissioners. Reporting in 2026 describes a commission set up years late, operating for a period from a single room in the Directorate General of Public Relations office in Quetta, with only two members appointed against the required strength, while also recording that it has received over a hundred complaints and disposed of a substantial share. In practical terms: file your complaint in writing, keep proof of submission, ask for a diary or receiving number, and run the internal-review remedy in parallel rather than waiting on one door. Where the underlying problem is a service failure rather than a withheld record, the Provincial Ombudsman route linked below may move faster.",
      },
      { type: "heading", level: 2, text: "Warnings and good practice" },
      {
        type: "paragraph",
        text: "Never pay an intermediary to file an RTI request or a Commission complaint; the Act makes the complaint free and the request itself costs nothing to lodge. Do not send your original CNIC anywhere — a copy is what the Act asks for. Beware websites claiming to be the Balochistan Information Commission and soliciting fees or documents: none was verified for this guide, so confirm any address through the Government of Balochistan or the department concerned before trusting it. Finally, use RTI for records, not as a substitute for a service application: it can obtain the list, the order or the minutes, but the pension, plot or licence itself still comes through the responsible department, armed now with the record you obtained.",
      },
      { type: "heading", level: 2, text: "What you need" },
      { type: "list", items: ["Copy of CNIC", "Written request naming the record precisely", "Appropriate reasons for the request", "Proof of submission (stamped copy, registered post or email record)"] },
    ],
    sources: [
      { label: "Balochistan Right to Information Act, 2021 — full text", href: "https://mgsjuris.com/law/balochistan-right-to-information-act-2021/" },
      { label: "Government of Balochistan — provincial portal", href: "https://balochistan.gov.pk" },
    ],
    stepsEn: [
      "Find the public information officer of the body holding the record, via the department's website or office.",
      "Submit a written request naming the record, stating reasons, with a CNIC copy attached, keeping proof of submission.",
      "Allow 15 working days, plus up to 15 more for large searches.",
      "If refused or ignored, seek internal review within 60 days and complain free of charge to the Information Commission.",
    ],
    inputs: [
      "Copy of CNIC",
      "Written request naming the record precisely",
      "Appropriate reasons for the request",
      "Proof of submission (stamped copy, registered post or email record)",
    ],
    warnings: [
      "No verified Information Commission website was found — beware sites soliciting fees in its name.",
      "Attach a CNIC copy, never the original, and always state reasons as the Balochistan Act requires.",
      "Run internal review alongside a Commission complaint; reporting describes the Commission as still short of full membership.",
    ],
    faqs: [
      { q: "Who can file an RTI request in Balochistan?", a: "A citizen of Pakistan, applying to the public information officer of the Balochistan public body that holds the record, with a CNIC copy and stated reasons attached." },
      { q: "How long must the department take to reply?", a: "15 working days under the 2021 Act, extendable by up to 15 more working days for large searches or records spread across offices." },
      { q: "What does an RTI request cost?", a: "Filing is free. The body may charge actual copying and postage costs under the Commission's schedule, with no fee for the first ten pages." },
      { q: "What if my request is refused or ignored?", a: "Ask the head of the public body for internal review within 60 days — it must be decided within 14 days — and complain free of charge to the Balochistan Information Commission, which is to decide within 60 days." },
      { q: "Does the Balochistan Information Commission have a website?", a: "No verified official website was found when this guide was checked, and 2026 reporting describes the Commission as formed late and short of full membership. File in writing, keep proof of submission, and ask for a receiving number." },
      {
        q: "Where do I send an RTI request in Balochistan?",
        a: "To the public information officer of the Balochistan public body holding the record, found via the department's website or office. Submit a written request naming the record precisely, state your reasons, attach a CNIC copy — never the original — and keep proof of submission.",
      },
      {
        q: "Why must I state reasons in a Balochistan RTI request?",
        a: "The Balochistan Right to Information Act, 2021 requires appropriate reasons and a CNIC copy with the request — two requirements that differ from some other provinces and catch applicants out. A refusal must rest on the Act's exceptions, not convenience.",
      },
      {
        q: "Which remedy comes first if my RTI request is ignored?",
        a: "Internal review: within 60 days of the decision or silence, ask the head of the public body to review it, decided within 14 days. A free complaint to the Balochistan Information Commission can run alongside, since reporting describes the Commission as still short of full membership.",
      },
    ],
    related: ["balochistan-ombudsman-complaint", "balochistan-police-complaint", "balochistan-land-record"],
    keywords: "Balochistan RTI Right to Information Act 2021 Information Commission public information officer",
    evidence: `${EVIDENCE}; Act text and 2026 status reporting read, no official Commission website found.`,
  },
  {
    slug: "balochistan-job-portal",
    path: "/institution/balochistan-job-portal/",
    portal: "balochistan",
    name: "Balochistan Job Portal — Apply Online",
    shortName: "Balochistan Jobs Portal",
    dept: "Science & Information Technology Department, Government of Balochistan",
    category: "jobs",
    mode: "B",
    officialUrl: "https://jobportal.sit.gob.pk/",
    officialLabel: "jobportal.sit.gob.pk",
    blurb:
      "Apply online for Balochistan government department posts through the official Jobs Portal: listings, eligibility, documents, deadlines and how BPSC differs.",
    title: "Balochistan Job Portal Apply Online — Official Guide",
    description:
      "Balochistan Jobs Portal at jobportal.sit.gob.pk: find department vacancies, check eligibility and domicile rules, apply online before the closing date.",
    h1: "Balochistan Job Portal: Finding Posts and Applying Online",
    ctaLabel: "Open the Balochistan Jobs Portal",
    ctaNote:
      "You are leaving PakPortalOnline for the official Balochistan Jobs Portal. PakPortalOnline cannot apply or check your application status for you.",
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "Balochistan Job Portal questions applicants ask",
    quickFacts: [
      { label: "Official portal", value: "jobportal.sit.gob.pk (Balochistan Jobs Portal)" },
      { label: "Also cited in ads", value: "jobs.balochistan.gov.pk in department advertisements" },
      { label: "Listings show", value: "Department, grade, total positions, advertisement number, last date, district-wise breakup" },
      { label: "Typical documents", value: "CNIC, local domicile, photographs, attested education and experience certificates" },
      { label: "Not the same as", value: "BPSC, which runs commission examinations for gazetted posts separately" },
    ],
    intro: [
      "Balochistan government departments increasingly recruit through one official door: the Balochistan Jobs Portal at jobportal.sit.gob.pk, run under the province's Science and Information Technology Department. Department advertisements also cite jobs.balochistan.gov.pk as the online application address, so either official address in a genuine advertisement leads to the same provincial system — what matters is that you apply on the government portal itself, not through the dozens of job-aggregator pages that copy its listings. Each listing carries the essentials an applicant must match before applying: the department, grade, number of positions, advertisement number, closing date and the district or divisional breakup of seats. This guide explains how to read a listing, apply correctly, and avoid the errors that get applications rejected unread.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Reading a listing before you apply" },
      {
        type: "paragraph",
        text: "Open the exact post, not a summary of it. A portal listing states the last date, whether the post is permanent or contract, its grade, total positions, advertisement number and required experience, followed by a table breaking positions down by merit, division or zone and district. The job requirements and description then set the real conditions: minimum education, age limits, domicile requirements, quota reservations for women, minorities and persons with disabilities, and whether applications are online only or also accepted by hand or post at a named office. Contract project posts are not permanent government service, however official the advertisement looks, so note the appointment type before resigning from anything. If your district, qualification or age does not fit the printed conditions, an application will not be rescued by a phone call — spend the effort on a post you actually match.",
      },
      { type: "heading", level: 2, text: "Documents to prepare first" },
      {
        type: "list",
        items: [
          "Computerised CNIC, with details entered exactly as printed on the card.",
          "Local domicile certificate of the relevant district, where the post is district-based.",
          "Recent passport-size photographs, as specified in the advertisement.",
          "Attested copies of educational and experience certificates — advertisements warn that unattested or unverified documents cause rejection.",
          "Disability certificate, if you are applying against the reserved quota for persons with disabilities.",
          "No Objection Certificate from your department, if you are already a government or semi-government employee applying through proper channel.",
        ],
      },
      { type: "heading", level: 2, text: "Applying, and the mistakes that reject you" },
      {
        type: "paragraph",
        text: "Register on the portal if required, fill personal, domicile and education details exactly as they appear on your documents, upload clear copies where the form asks, and submit well before the closing date — provincial portals slow down under deadline-day load, and an incomplete or late application is rejected without discretion. Separate applications are required for separate posts; one form does not cover a whole advertisement. Keep a screenshot or printout of the submitted application and note the advertisement number for every query. The recurring rejection reasons in department advertisements are mundane: unattested documents, missing domicile, age beyond the limit on the closing date, applying without an NOC while in government service, and certificates from unregistered institutions. Fake documents are in a different category altogether, inviting disqualification and legal action, so never let an agent embellish your file.",
      },
      { type: "heading", level: 2, text: "After applying: tests, interviews and quotas" },
      {
        type: "paragraph",
        text: "Shortlisted candidates who meet the criteria are called before a departmental committee for a test or interview, and advertisements state plainly that no travel or residential expenses are paid for attending — budget for the trip to Quetta or the district centre yourself. Bring original documents with your CNIC and local domicile on the day, because the committee verifies against originals, not uploads. Reserved quotas for women, minorities and persons with disabilities apply under prevailing government policy and are reflected in the district breakup, which is another reason to read the table rather than the headline number of posts. Departments also reserve the right to increase, decrease or cancel recruitment, so treat every stage as provisional until an appointment order is in your hand, and never pay anyone who promises to convert a shortlist into a seat.",
      },
      { type: "heading", level: 2, text: "Job Portal or BPSC: which door is yours?" },
      {
        type: "paragraph",
        text: "The Jobs Portal carries departmental recruitment — the posts individual departments and directorates advertise and fill through their own committees. The Balochistan Public Service Commission is a separate constitutional body that conducts competitive examinations and selection for gazetted and other commission posts, with its own advertisements, syllabi and application system, covered in the BPSC guide linked below. Applying on the portal does not register you with BPSC, and a BPSC application does not cover a departmental post. Finally, guard against fraud: genuine Balochistan government recruitment asks for applications through the official portal or a named government office, and any demand to deposit money into a personal account for a post, test or interview call is a scam to report, not a fee to pay.",
      },
    ],
    sources: [
      { label: "Balochistan Jobs Portal — official listings", href: "https://jobportal.sit.gob.pk/" },
    ],
    stepsEn: [
      "Open jobportal.sit.gob.pk and find the department advertisement you match.",
      "Read the exact post: grade, positions, district breakup, education, age, domicile and last date.",
      "Prepare CNIC, domicile, photographs and attested certificates before starting the form.",
      "Apply online before the closing date, separately for each post, and keep a screenshot or printout.",
      "Attend the test or interview with original documents, CNIC and domicile.",
    ],
    inputs: [
      "Computerised CNIC",
      "Local domicile certificate",
      "Passport-size photographs",
      "Attested educational and experience certificates",
      "Disability certificate or departmental NOC where applicable",
    ],
    warnings: [
      "Apply on the official portal, not aggregator copies — deadlines and conditions there may be stale.",
      "Incomplete, late or unattested applications are rejected; separate posts need separate applications.",
      "Never deposit money into a personal account for a post, test or interview call.",
    ],
    faqs: [
      { q: "What is the official Balochistan Job Portal address?", a: "jobportal.sit.gob.pk. Department advertisements also cite jobs.balochistan.gov.pk for online applications; both are official provincial addresses, unlike aggregator sites that copy listings." },
      { q: "Who can apply for Balochistan government posts on the portal?", a: "Candidates matching each post's printed conditions — typically Balochistan domicile, the required education, and age within the advertised limit on the closing date, with district quotas shown in the listing table." },
      { q: "What documents do I need?", a: "CNIC, local domicile, photographs and attested education and experience certificates as a baseline; a disability certificate for the reserved quota, and an NOC if you are already in government service." },
      { q: "Is the Job Portal the same as BPSC?", a: "No. The portal carries departmental recruitment filled by department committees. BPSC separately conducts commission examinations and selection for gazetted posts through its own system." },
      { q: "Someone asked for money to confirm my seat. What should I do?", a: "Do not pay. Genuine recruitment runs through the official portal or a named government office, and selection follows the advertised criteria. Report the demand instead of funding it." },
      {
        q: "How do I apply on the Balochistan Job Portal without rejection?",
        a: "Read the exact post first — grade, positions, district breakup, education, age, domicile and last date — prepare CNIC, local domicile, photographs and attested certificates, then apply separately for each post well before the closing date. Incomplete, late or unattested applications are rejected without discretion.",
      },
      {
        q: "Why apply on jobportal.sit.gob.pk instead of a jobs aggregator?",
        a: "Aggregator copies of listings can carry stale deadlines and conditions. The official portal — also cited as jobs.balochistan.gov.pk in department advertisements — shows the department, grade, positions, advertisement number, last date and district-wise breakup as the department published them.",
      },
      {
        q: "Which door is mine — Job Portal or BPSC?",
        a: "Departmental posts advertised and filled by department committees go through the Job Portal. Gazetted and commission posts, selected through competitive examinations with their own advertisements and syllabi, belong to the Balochistan Public Service Commission.",
      },
    ],
    related: ["bpsc-jobs", "b-tevta-balochistan-courses", "beef-balochistan-scholarship"],
    keywords: "Balochistan job portal jobs.balochistan.gov.pk jobportal.sit.gob.pk apply online government jobs",
    evidence: `${EVIDENCE}; live portal listing read directly on 2026-12-23.`,
  },
  {
    slug: "balochistan-high-court-cause-list",
    path: "/institution/balochistan-high-court-cause-list/",
    portal: "balochistan",
    name: "Balochistan High Court — Cause List & Case Status",
    shortName: "BHC Cause List",
    dept: "High Court of Balochistan",
    category: "services",
    mode: "B",
    officialUrl: "https://bhc.gov.pk/resources/cause-lists",
    officialLabel: "bhc.gov.pk",
    blurb:
      "Check the Balochistan High Court daily cause list for Quetta, Sibi, Turbat, Loralai and Khuzdar benches, tribunals and district judiciary on bhc.gov.pk.",
    title: "Balochistan High Court Cause List — Quetta & Benches",
    description:
      "BHC cause lists at bhc.gov.pk/resources/cause-lists: Principal Seat Quetta, Sibi, Turbat, Loralai, Khuzdar, tribunals and district judiciary explained.",
    h1: "Balochistan High Court Cause List: Benches, Tribunals and District Courts",
    ctaLabel: "Open BHC cause lists",
    ctaNote:
      "You are leaving PakPortalOnline for bhc.gov.pk. Cause lists change daily — always re-check the court's page on the morning of the hearing.",
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "Balochistan High Court cause list questions litigants ask",
    quickFacts: [
      { label: "Court", value: "High Court of Balochistan, Principal Seat Quetta" },
      { label: "Benches", value: "Sibi, Turbat, Loralai and Khuzdar benches" },
      { label: "Cause lists", value: "bhc.gov.pk/resources/cause-lists, by bench and date" },
      { label: "Also listed", value: "Services, Customs and Election Tribunals, plus District Judiciary" },
      { label: "If not listed", value: "Contact the Roster Branch, ground floor, per the court's own FAQ" },
    ],
    intro: [
      "For an advocate or litigant in Balochistan, the cause list answers the only questions that matter the night before a hearing: is my case fixed tomorrow, before which bench, and at what serial number? The High Court of Balochistan publishes those lists on its official website, bhc.gov.pk, organised by seat and date — the Principal Seat at Quetta, the Sibi, Turbat, Loralai and Khuzdar benches, three tribunals, and the district judiciary. Because distances in Balochistan are long and a wasted trip from Turbat or Loralai costs a day, reading the right bench's list for the right date, and re-checking it before travelling, is a practical skill this guide sets out carefully.",
    ],
    sections: [
      { type: "heading", level: 2, text: "How the cause lists page is organised" },
      {
        type: "paragraph",
        text: "The cause lists page at bhc.gov.pk/resources/cause-lists runs section by section: Principal Seat Quetta first, then the Sibi, Turbat, Loralai and Khuzdar benches, followed by the Services Tribunal, Customs Tribunal and Election Tribunal, and finally the District Judiciary. Within each section, the latest cause lists appear under their date, with previous lists below, and every list is labelled by bench type and number — Single Bench, Division Bench, Company Bench or Larger Bench, each with its number and date. Some bench lists are headed as additional benches sitting at the Principal Seat Quetta, sometimes through video link, which is exactly the detail that decides whether you travel to your bench town or to Quetta. Read the heading of your list, not just its date, before setting out.",
      },
      { type: "heading", level: 2, text: "Finding your case in the list" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open bhc.gov.pk/resources/cause-lists and go to the section for your seat or bench.",
          "Open the list for the hearing date and the bench type your case is fixed before.",
          "Search within the document for your case number or party name, and note the serial number and court.",
          "Check whether the heading shows the bench sitting at its own station, additionally at Quetta, or through video link.",
          "Re-check the page on the morning of the hearing, because lists can be revised after first publication.",
        ],
      },
      { type: "heading", level: 2, text: "District judiciary lists" },
      {
        type: "paragraph",
        text: "Below the High Court benches and tribunals, the same page carries the District Judiciary section for the subordinate courts across Balochistan's sessions divisions. District lists work differently from the bench PDFs: you choose the sessions division and court and fetch the list for the current day or the preceding days the system offers. That makes the page a single starting point whether your matter is a constitutional petition at Quetta, an appeal at the Turbat bench, or a sessions case in a district court. Keep your case number and year ready, because district systems are organised by court and case identity rather than party name alone. If your matter is at a tribunal — service, customs or election — use that tribunal's own section rather than searching the bench lists in vain.",
      },
      { type: "heading", level: 2, text: "Cause list, case status and court records" },
      {
        type: "paragraph",
        text: "A cause list tells you a case is fixed; it does not tell you the case's history or next date after an adjournment. For that, the court's case status services and its portal are the route, searchable by bench, case category, number and year. The court's own FAQ is equally clear about the limit: court records cannot be accessed online, so the file itself, certified copies and formal orders still come through the court's branches and copying process. The same FAQ answers the commonest panic — if you do not see your case on the daily list, contact the Roster Branch on the ground floor of the High Court, and use the information kiosk in the veranda for guidance on fixation and hearing. An advocate's chamber diary and the cause list should agree; when they do not, the Roster Branch is the authority that settles it.",
      },
      { type: "heading", level: 2, text: "Warnings for litigants travelling far" },
      {
        type: "paragraph",
        text: "Three cautions protect Balochistan litigants in particular. First, a list downloaded early can be superseded: benches are reconstituted, cases are transferred between benches, and additional benches at Quetta change where you must appear, so confirm again before a long journey and again on the hearing morning. Second, only trust bhc.gov.pk and the court's own portal for lists and status; third-party diary apps may copy the data late or wrongly, and no private site can confirm your fixation. Third, carry your CNIC and case papers when attending, and arrive expecting security checks at the court entrance. If a hearing is adjourned, note the next date from the court itself before leaving, then verify it against the next cause list rather than relying on memory or a forwarded message.",
      },
      { type: "heading", level: 2, text: "What you need" },
      { type: "list", items: ["Case number and year", "Seat or bench where the case is fixed", "Hearing date", "CNIC when attending court"] },
    ],
    sources: [
      { label: "High Court of Balochistan — cause lists", href: "https://bhc.gov.pk/resources/cause-lists" },
      { label: "High Court of Balochistan — FAQs", href: "https://bhc.gov.pk/public-desk/faqs" },
    ],
    stepsEn: [
      "Open bhc.gov.pk/resources/cause-lists and select your seat or bench section.",
      "Open the list for the hearing date and bench type, and search for your case number or party name.",
      "Note the serial number, court and whether the bench sits at its station, at Quetta, or by video link.",
      "Re-check on the hearing morning; if your case is missing, contact the Roster Branch.",
    ],
    inputs: [
      "Case number and year",
      "Seat or bench where the case is fixed",
      "Hearing date",
      "CNIC when attending court",
    ],
    warnings: [
      "Cause lists are revised — a list saved the previous afternoon is provisional until re-checked.",
      "Bench headings may show an additional bench sitting at Quetta or by video link; read the heading before travelling.",
      "Court records are not available online, per the court's FAQ; certified copies come through the court branches.",
    ],
    faqs: [
      { q: "Where is the Balochistan High Court cause list published?", a: "On the court's official website at bhc.gov.pk/resources/cause-lists, organised by Principal Seat Quetta, the Sibi, Turbat, Loralai and Khuzdar benches, tribunals and district judiciary, by date." },
      { q: "How do I find my case in the cause list?", a: "Open your bench section, open the list for the hearing date and bench type, and search within it for your case number or party name. Note the serial number and court, and re-check on the hearing morning." },
      { q: "My case is not on the list. What should I do?", a: "Contact the Roster Branch on the ground floor of the High Court, as the court's own FAQ directs, and use the information kiosk for guidance on fixation and hearing." },
      { q: "Can I read my court file online?", a: "No. The court's FAQ states court records cannot be accessed online. Cause lists and case status are online; the file and certified copies come through the court's branches." },
      { q: "Does the page cover district courts and tribunals too?", a: "Yes. Below the High Court benches it carries Services, Customs and Election Tribunal lists and a District Judiciary section where you select the sessions division and court." },
      {
        q: "Why re-check the Balochistan High Court cause list on the hearing morning?",
        a: "Benches are reconstituted, cases transfer between benches, and additional benches at Quetta or video-link sittings change where you must appear. A list saved the previous afternoon is provisional until re-checked, especially before a long journey.",
      },
      {
        q: "Which benches and tribunals does the cause lists page cover?",
        a: "Principal Seat Quetta, the Sibi, Turbat, Loralai and Khuzdar benches, then the Services, Customs and Election Tribunals, and finally the District Judiciary, where you choose the sessions division and court.",
      },
      {
        q: "Can the cause list tell me my case history or next date after adjournment?",
        a: "No — a cause list only shows a case is fixed, with its serial number and bench. History and the next date after an adjournment come from the court's case status services, searchable by bench, case category, number and year.",
      },
    ],
    related: ["balochistan-ombudsman-complaint", "balochistan-information-commission-rti", "balochistan-police-complaint"],
    keywords: "Balochistan High Court cause list BHC bhc.gov.pk Quetta Sibi Turbat Loralai Khuzdar bench",
    evidence: `${EVIDENCE}; bhc.gov.pk cause lists page and FAQ read directly.`,
  },
];
