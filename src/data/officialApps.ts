/**
 * Official mobile apps — verified 23 Dec 2026 against the live Google
 * Play / Apple App Store listings (publisher checked on each listing).
 * Only verified official (or officially authorised / umbrella) apps are
 * listed; services with no verified official app are absent and render
 * nothing. Never add a store link that has not been opened and checked
 * — clone bill/complaint apps are common in Pakistan.
 */

export interface OfficialApp {
  serviceName: string;
  heading: string;
  publisher: string;
  androidUrl?: string;
  iosUrl?: string;
  paragraphs: string[];
  features: string[];
  extraLink?: { label: string; url: string };
}

export const OFFICIAL_APPS_BY_PROVIDER: Record<string, OfficialApp> = {
  "iesco": {
    serviceName: "IESCO",
    heading: "IESCO Smart app for Islamabad-region consumers",
    publisher: "Developer PITC (Power Information Technology Company) on Google Play; POWER INFORMATION TECHNOLOGY COMPANY PRIVATE LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.iesco.smart",
    iosUrl: "https://apps.apple.com/lr/app/iesco-smart/id6673911759",
    paragraphs: [
      "Islamabad and Rawalpindi consumers get IESCO Smart, PITC's current app for the capital region's distribution company, replacing the withdrawn IESCO LIGHT. It follows daily and monthly load, voltage and current profiles for your meter — and for several meters at once if you also manage a shop or a rented-out portion.",
      "Scheduled and planned load-shedding updates arrive in the app, the monthly bill shows paid or unpaid at a glance, and the service counter is inside too: new connection, due-date extension, meter change and reading correction requests start from the phone. Your 14-digit reference number from the bill is the key for first sign-in.",
    ],
    features: [
      "Monthly bill with paid / unpaid status",
      "Daily and monthly consumption for multiple meters",
      "Load-shedding schedule and planned outage updates",
      "New connection, due-date extension and meter services",
    ],
  },
  "lesco": {
    serviceName: "LESCO",
    heading: "LESCO Smart app for Lahore consumers",
    publisher: "Developer PITC (Power Information Technology Company) on Google Play; POWER INFORMATION TECHNOLOGY COMPANY PRIVATE LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.lesco.smart",
    iosUrl: "https://apps.apple.com/lr/app/lesco-smart/id6739418065",
    paragraphs: [
      "Lahore Electric Supply Company's current app is LESCO Smart from PITC; the older LESCO LIGHT survives only on iPhone, so Android users searching for LIGHT will land on clones. LESCO Smart watches consumption across multiple meters, which suits Lahore households running a home and a commercial connection together.",
      "Load-shedding updates, bill and payment status, push notifications and requests — new connection or opting for a smart meter — are handled in the app. Confirm the publisher reads Developer PITC on Google Play; Lahore's size makes LESCO a favourite name for unofficial bill apps.",
    ],
    features: [
      "Monthly bill with paid / unpaid status",
      "Daily and monthly consumption for multiple meters",
      "Load-shedding schedule and planned outage updates",
      "New connection, due-date extension and meter services",
    ],
  },
  "mepco": {
    serviceName: "MEPCO",
    heading: "MEPCO SMART app for Multan-region consumers",
    publisher: "Developer PITC (Power Information Technology Company) on Google Play; POWER INFORMATION TECHNOLOGY COMPANY PRIVATE LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.mepco.smart",
    iosUrl: "https://apps.apple.com/us/app/mepco-smart/id6449163231",
    paragraphs: [
      "Multan Electric Power Company's app is MEPCO SMART on Android and Mepco Smart on iPhone, both from PITC. Beyond bill and paid/unpaid status, it profiles daily and monthly load with voltage and current, and its smart-energy advisor warns when consumption crosses a threshold you set — useful before a summer bill shocks you.",
      "Load-shedding updates for your feeder and service requests — new connection, due-date extension, meter change or reading correction — are built in for southern Punjab consumers. The old MEPCO LIGHT listing was removed in 2026; anything still using that name on Android is not PITC.",
    ],
    features: [
      "Monthly bill with paid / unpaid status",
      "Daily and monthly consumption for multiple meters",
      "Load-shedding schedule and planned outage updates",
      "New connection, due-date extension and meter services",
    ],
  },
  "fesco": {
    serviceName: "FESCO",
    heading: "FESCO Smart app for Faisalabad-region consumers",
    publisher: "Developer PITC (Power Information Technology Company) on Google Play; POWER INFORMATION TECHNOLOGY COMPANY PRIVATE LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.fesco.smart",
    iosUrl: "https://apps.apple.com/lr/app/fesco-smart/id6698865846",
    paragraphs: [
      "Faisalabad Electric Supply Company's current listing is FESCO Smart from PITC, carrying Google Play's Government badge. It monitors consumption across multiple meters with daily and monthly load profiles, shows the monthly bill with paid or unpaid status, and pushes load-shedding updates for your area.",
      "Service requests — new connection, due-date extension, meter change and reading correction — start inside the app instead of at the FESCO office. FESCO LIGHT remains on iPhone only; on Android, Developer PITC is the publisher to trust.",
    ],
    features: [
      "Monthly bill with paid / unpaid status",
      "Daily and monthly consumption for multiple meters",
      "Load-shedding schedule and planned outage updates",
      "New connection, due-date extension and meter services",
    ],
  },
  "gepco": {
    serviceName: "GEPCO",
    heading: "GEPCO Smart app for Gujranwala-region consumers",
    publisher: "Developer PITC (Power Information Technology Company)",
    androidUrl: "https://play.google.com/store/apps/details?id=com.gepco.smart",
    paragraphs: [
      "GEPCO's own consumer app is GEPCO Smart on Android, published by PITC, the billing-systems company behind the government distribution companies. It is the phone-sized counter for Gujranwala Electric Power Company consumers who would rather check their connection from home than queue at a subdivision office.",
      "No iPhone version of GEPCO Smart could be verified on the App Store under PITC's developer account, so iPhone users in the GEPCO area should use the national Power Smart app instead — it covers GEPCO connections and adds self meter-reading. On Android, install only the listing whose publisher reads Developer PITC; bill-checker apps from private developers are not GEPCO.",
    ],
    features: [
      "Official GEPCO consumer app on Android",
      "Published by PITC, the DISCO billing-systems company",
      "iPhone users: use the national Power Smart app",
      "Check the publisher name before installing",
    ],
    extraLink: { label: "Power Smart on the App Store (for iPhone)", url: "https://apps.apple.com/pk/app/powersmartapp/id6744310039" },
  },
  "qesco": {
    serviceName: "QESCO",
    heading: "QESCO LIGHT app for Quetta-region consumers",
    publisher: "Power Information Technology Company (PITC)",
    androidUrl: "https://play.google.com/store/apps/details?id=pitc.com.qesco.consumerfacilitationapp&hl=en_CA",
    paragraphs: [
      "QESCO consumers in Balochistan still have the older QESCO LIGHT app on Android, published by the Power Information Technology Company. It shows billing details against your reference number, carries the load-management schedule for your area, and lets you lodge a complaint and follow it without travelling to a QESCO office.",
      "The listing is old — it was last updated in 2022 — and no iPhone version exists, so many QESCO consumers now get a better experience from the national Power Smart app, which covers QESCO and supports self meter-reading under Apna Meter Apni Reading. Either way, only trust listings published by PITC; private bill apps using the QESCO name are not the company.",
    ],
    features: [
      "Billing details by reference number",
      "Load-management schedule",
      "Lodge and track complaints",
      "New connection application",
    ],
    extraLink: { label: "Power Smart on Google Play (newer national app)", url: "https://play.google.com/store/apps/details?id=com.powersmart&hl=en_US" },
  },
  "pesco": {
    serviceName: "PESCO",
    heading: "Power Smart — the official app for PESCO consumers",
    publisher: "Developer PITC (Power Information Technology Company) on Google Play; POWER INFORMATION TECHNOLOGY COMPANY PRIVATE LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.powersmart&hl=en_US",
    iosUrl: "https://apps.apple.com/pk/app/powersmartapp/id6744310039",
    paragraphs: [
      "Peshawar Electric Supply Company consumers should not go hunting for a PESCO-branded app: the old PESCO LIGHT listing was withdrawn from Google Play in 2026, and the company's phone channel is now Power Smart, PITC's national app built around Apna Meter Apni Reading. Register your consumer ID once and your KP connection's consumption and bill status stay visible between paper bills.",
      "The feature that matters most in PESCO territory is self meter-reading — photograph the meter on the reading date and submit it yourself, so an estimated bill from a missed visit stops being your problem. New-connection requests, due-date extensions and instalments are handled in the same app, and Android users also have PITC's older Roshan Pakistan for billing details, load-shedding schedules and complaints.",
    ],
    features: [
      "Self meter-reading photo submission (Apna Meter Apni Reading)",
      "Consumption and bill paid / unpaid status",
      "New connection, due-date extension, bill instalments",
      "Covers all government DISCOs (not K-Electric)",
    ],
    extraLink: { label: "Roshan Pakistan on Google Play (Android alternative)", url: "https://play.google.com/store/apps/details?id=pitc.com.smartptw.onewindowapp&hl=en&gl=pk" },
  },
  "hesco": {
    serviceName: "HESCO",
    heading: "Power Smart — the official app for HESCO consumers",
    publisher: "Developer PITC (Power Information Technology Company) on Google Play; POWER INFORMATION TECHNOLOGY COMPANY PRIVATE LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.powersmart&hl=en_US",
    iosUrl: "https://apps.apple.com/pk/app/powersmartapp/id6744310039",
    paragraphs: [
      "Hyderabad Electric Supply Company has no live dedicated app today: HESCO LIGHT has disappeared from PITC's developer listings, and interior Sindh consumers are served by Power Smart, the national PITC app launched under the Ministry of Energy's Apna Meter Apni Reading programme. Add your consumer ID and the app tracks consumption plus paid or unpaid bill status.",
      "In HESCO's hot summers the load-shedding updates and self meter-reading photo submission earn their keep — you see the schedule for your feeder and your own reading goes in on time. Service requests such as due-date extension and bill instalments are in the app too, and Roshan Pakistan remains PITC's Android alternative for complaints and schedules.",
    ],
    features: [
      "Self meter-reading photo submission (Apna Meter Apni Reading)",
      "Consumption and bill paid / unpaid status",
      "New connection, due-date extension, bill instalments",
      "Covers all government DISCOs (not K-Electric)",
    ],
    extraLink: { label: "Roshan Pakistan on Google Play (Android alternative)", url: "https://play.google.com/store/apps/details?id=pitc.com.smartptw.onewindowapp&hl=en&gl=pk" },
  },
  "hazeco": {
    serviceName: "HAZECO",
    heading: "Power Smart — the official app for HAZECO consumers",
    publisher: "Developer PITC (Power Information Technology Company) on Google Play; POWER INFORMATION TECHNOLOGY COMPANY PRIVATE LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.powersmart&hl=en_US",
    iosUrl: "https://apps.apple.com/pk/app/powersmartapp/id6744310039",
    paragraphs: [
      "HAZECO, the youngest distribution company serving Abbottabad and Hazara, has never shipped a dedicated app — its own site has marked one as launching soon — but Hazara consumers were added to Power Smart, PITC's national app, so the official phone route exists today on both Android and iPhone.",
      "Power Smart centres on Apna Meter Apni Reading: submit your own meter photograph on the reading date, watch daily and monthly consumption, and check whether the current bill stands paid or unpaid. New-connection, due-date extension and instalment requests are handled inside, and Android users can also use Roshan Pakistan for billing details and complaint tracking.",
    ],
    features: [
      "Self meter-reading photo submission (Apna Meter Apni Reading)",
      "Consumption and bill paid / unpaid status",
      "New connection, due-date extension, bill instalments",
      "Covers all government DISCOs (not K-Electric)",
    ],
    extraLink: { label: "Roshan Pakistan on Google Play (Android alternative)", url: "https://play.google.com/store/apps/details?id=pitc.com.smartptw.onewindowapp&hl=en&gl=pk" },
  },
  "sepco": {
    serviceName: "SEPCO",
    heading: "Power Smart — the official app for SEPCO consumers",
    publisher: "Developer PITC (Power Information Technology Company) on Google Play; POWER INFORMATION TECHNOLOGY COMPANY PRIVATE LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.powersmart&hl=en_US",
    iosUrl: "https://apps.apple.com/pk/app/powersmartapp/id6744310039",
    paragraphs: [
      "Sukkur Electric Power Company consumers in upper Sindh lost their dedicated SEPCO LIGHT app when PITC retired the LIGHT series, and the replacement is Power Smart — the national app from the same billing-systems company, covering every government DISCO including SEPCO.",
      "Register the consumer ID from your bill and Power Smart shows consumption and bill status, accepts a self meter-reading photograph under Apna Meter Apni Reading, and takes due-date extension, instalment and new-connection requests. PITC's older Roshan Pakistan app on Android still covers billing details, load-management schedules and lodging complaints for SEPCO connections.",
    ],
    features: [
      "Self meter-reading photo submission (Apna Meter Apni Reading)",
      "Consumption and bill paid / unpaid status",
      "New connection, due-date extension, bill instalments",
      "Covers all government DISCOs (not K-Electric)",
    ],
    extraLink: { label: "Roshan Pakistan on Google Play (Android alternative)", url: "https://play.google.com/store/apps/details?id=pitc.com.smartptw.onewindowapp&hl=en&gl=pk" },
  },
  "tesco": {
    serviceName: "TESCO",
    heading: "Power Smart — the official app for TESCO consumers",
    publisher: "Developer PITC (Power Information Technology Company) on Google Play; POWER INFORMATION TECHNOLOGY COMPANY PRIVATE LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.powersmart&hl=en_US",
    iosUrl: "https://apps.apple.com/pk/app/powersmartapp/id6744310039",
    paragraphs: [
      "Tribal Electric Supply Company has no app of its own — searches for TESCO mostly return a British supermarket — and TESCO itself points consumers to Power Smart, PITC's national app for government distribution companies. That listing, on Android and iPhone, is the official channel for tribal-district connections.",
      "With your consumer ID added, Power Smart displays consumption and whether the bill is paid, accepts self meter-reading photos under Apna Meter Apni Reading, and handles due-date extensions, instalments and new-connection requests. Android users additionally have Roshan Pakistan for billing details, load-shedding schedules and complaints.",
    ],
    features: [
      "Self meter-reading photo submission (Apna Meter Apni Reading)",
      "Consumption and bill paid / unpaid status",
      "New connection, due-date extension, bill instalments",
      "Covers all government DISCOs (not K-Electric)",
    ],
    extraLink: { label: "Roshan Pakistan on Google Play (Android alternative)", url: "https://play.google.com/store/apps/details?id=pitc.com.smartptw.onewindowapp&hl=en&gl=pk" },
  },
  "ke": {
    serviceName: "K-Electric",
    heading: "KE Live — K-Electric's official self-service app",
    publisher: "K-Electric on Google Play; K-Electric Limited on the App Store",
    androidUrl: "https://play.google.com/store/apps/details/?id=com.kelectric.customerapp&hl=en-US",
    iosUrl: "https://apps.apple.com/us/app/ke-live/id1458106362",
    paragraphs: [
      "Karachi's electricity company runs its own app, KE Live, and describes it on both stores as the official self-service mobile app from K-Electric. Link your account once and bills, payment history and live power status for your area sit on your phone; households with more than one connection can link multiple accounts under one login.",
      "KE Live goes further than a bill viewer: you can pay by card inside the app, submit a self meter reading by photographing the meter, check load-shed schedules before they bite, and register and track complaints or a new-connection application. Because Karachi consumers are a favourite target of clone apps, confirm the publisher reads K-Electric before installing.",
    ],
    features: [
      "View and download bills, payment history",
      "Pay by card inside the app",
      "Self meter reading by photo upload",
      "Live power status, load-shed schedules, complaints",
    ],
  },
  "sngpl": {
    serviceName: "SNGPL",
    heading: "SNGPL ConnectOn — the official consumer app",
    publisher: "SUI NORTHERN GAS PIPELINES LIMITED",
    androidUrl: "https://play.google.com/store/apps/details?id=com.sngpl.sngpl_connection_app_flutter&hl=en",
    paragraphs: [
      "Sui Northern's consumer app is SNGPL ConnectOn, published by Sui Northern Gas Pipelines Limited itself for households across Punjab, Khyber Pakhtunkhwa and Azad Kashmir. It brings the gas account to your phone: view and download the current bill, pay it online, and keep an eye on what you owe before the due date passes.",
      "ConnectOn is also where new-connection applications and complaints are handled, with a complaint history you can reopen instead of re-explaining your case on every call. Do not confuse it with SNGPL Consumer Information — that listing is for SNGPL employees only — and avoid forwarded APK files; install from the store listing whose publisher is the company itself.",
    ],
    features: [
      "View, download and pay gas bills online",
      "New connection application",
      "Register complaints and check complaint history",
      "Published by SNGPL itself — not an employee app",
    ],
  },
  "ssgc": {
    serviceName: "SSGC",
    heading: "SSGC Customer Connect — the official consumer app",
    publisher: "SUI SOUTHERN GAS COMPANY LIMITED on Google Play; Sui Southern Gas Company Public LTD on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.viftech.consumerconnect.ssgcapp",
    iosUrl: "https://apps.apple.com/pk/app/ssgc-customer-connect/id1410772430",
    paragraphs: [
      "For Sindh and Balochistan, Sui Southern's own app is SSGC Customer Connect. It shows current and previous bills with amounts and due dates, so a missing paper bill no longer means a trip to a facilitation centre just to learn what you owe.",
      "The app doubles as a safety tool: its Pin the Pain feature lets you report gas leakage or theft from the spot, and complaint management and facilitation-centre information are built in. Check that the publisher shown is Sui Southern Gas Company before installing — unofficial gas-bill apps borrow similar names.",
    ],
    features: [
      "Current and previous billing information",
      "Complaint management",
      "Pin the Pain leakage / theft reporting",
      "Facilitation centre information",
    ],
  },
  "wasa-lahore": {
    serviceName: "WASA Lahore",
    heading: "Punjab WASA app for WASA Lahore consumers",
    publisher: "WASA IT Cell on Google Play; Punjab WASA on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.wasapunjab.wasa_punjab_consumer_app",
    iosUrl: "https://apps.apple.com/ae/app/punjab-wasa/id6757182359",
    paragraphs: [
      "Lahore's water consumers share one provincial listing: Punjab WASA, covering every Punjab water agency rather than a Lahore-only app. A blocked sewer or dry tap in Lahore is reported from the phone with the complaint entering the agency's system directly, instead of a visit to the WASA office.",
      "New water and sewer connection applications and real-time request tracking are in the same app, so an applicant in Lahore can see where a file stands without chasing a clerk. Install only from the listings above — Lahore-named WASA apps from private developers are not the agency.",
    ],
    features: [
      "Lodge water and sewerage complaints",
      "Apply for new water / sewer connections",
      "Track request status in real time",
      "One app for all Punjab WASAs",
    ],
  },
  "wasa-fsd": {
    serviceName: "WASA Faisalabad",
    heading: "Punjab WASA app for WASA Faisalabad consumers",
    publisher: "WASA IT Cell on Google Play; Punjab WASA on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.wasapunjab.wasa_punjab_consumer_app",
    iosUrl: "https://apps.apple.com/ae/app/punjab-wasa/id6757182359",
    paragraphs: [
      "Faisalabad has no city-specific WASA app; the verified listing is Punjab WASA, the shared app for the province's water and sanitation agencies. Faisalabad consumers lodge water-supply and sewerage complaints there and follow them to closure on the phone.",
      "Connection applications for water and sewerage, with live status tracking, sit in the same app — useful in a city where new housing schemes connect street by street. The publisher to confirm is WASA IT Cell on Android and Punjab WASA on iPhone.",
    ],
    features: [
      "Lodge water and sewerage complaints",
      "Apply for new water / sewer connections",
      "Track request status in real time",
      "One app for all Punjab WASAs",
    ],
  },
  "wasa-rwp": {
    serviceName: "WASA Rawalpindi",
    heading: "Punjab WASA app for WASA Rawalpindi consumers",
    publisher: "WASA IT Cell on Google Play; Punjab WASA on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.wasapunjab.wasa_punjab_consumer_app",
    iosUrl: "https://apps.apple.com/ae/app/punjab-wasa/id6757182359",
    paragraphs: [
      "Rawalpindi WASA consumers are served by Punjab WASA, the single app for Punjab's water agencies — there is no separate Rawalpindi listing to find. Complaints about supply or sewerage in the twin city's Punjab half go in from the phone and can be tracked in real time.",
      "New water and sewer connections are applied for in the app as well, replacing the office round for the application stage. Note the boundary: Islamabad's water is CDA's, not WASA Rawalpindi's, and this app covers the Rawalpindi side only.",
    ],
    features: [
      "Lodge water and sewerage complaints",
      "Apply for new water / sewer connections",
      "Track request status in real time",
      "One app for all Punjab WASAs",
    ],
  },
  "wasa-multan": {
    serviceName: "WASA Multan",
    heading: "Punjab WASA app for WASA Multan consumers",
    publisher: "WASA IT Cell on Google Play; Punjab WASA on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.wasapunjab.wasa_punjab_consumer_app",
    iosUrl: "https://apps.apple.com/ae/app/punjab-wasa/id6757182359",
    paragraphs: [
      "Multan's WASA has no standalone app; its consumers use Punjab WASA, the shared provincial listing for water and sanitation agencies. A sewerage complaint in Multan is lodged from the phone and tracked until the agency closes it.",
      "Applications for new water and sewer connections, with real-time status, are handled in the same place. Because the app is province-wide, a Multan consumer who moves elsewhere in Punjab keeps the same account and history.",
    ],
    features: [
      "Lodge water and sewerage complaints",
      "Apply for new water / sewer connections",
      "Track request status in real time",
      "One app for all Punjab WASAs",
    ],
  },
  "wasa-gujranwala": {
    serviceName: "WASA Gujranwala",
    heading: "Punjab WASA app for WASA Gujranwala consumers",
    publisher: "WASA IT Cell on Google Play; Punjab WASA on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.wasapunjab.wasa_punjab_consumer_app",
    iosUrl: "https://apps.apple.com/ae/app/punjab-wasa/id6757182359",
    paragraphs: [
      "Gujranwala WASA consumers use Punjab WASA — one verified app for all Punjab water agencies instead of a Gujranwala-only listing. Water and sewerage complaints are registered from the phone and their progress tracked without office visits.",
      "New connection applications for water and sewerage are also submitted and followed inside the app. Confirm the publisher reads WASA IT Cell (Android) or Punjab WASA (iPhone) before installing; city-named clones are unofficial.",
    ],
    features: [
      "Lodge water and sewerage complaints",
      "Apply for new water / sewer connections",
      "Track request status in real time",
      "One app for all Punjab WASAs",
    ],
  },
  "kwsc": {
    serviceName: "KWSC",
    heading: "KWSC Unified — Karachi water services app",
    publisher: "Asani.io Digital (KWSC's digital partner)",
    androidUrl: "https://play.google.com/store/apps/details?id=pk.gov.kwsc.kwsc_digital",
    paragraphs: [
      "Karachi's water corporation has put its counter into the KWSC Unified app on Android. The most-used feature for many neighbourhoods is water-tanker booking — request a tanker from the phone instead of chasing one through intermediaries — alongside billing information for your connection.",
      "Support requests, site registrations and real-time service alerts are handled in the same app, which is published by KWSC's digital partner Asani.io. No iPhone listing could be verified, so iPhone users should stay with the KWSC website; and on Android, install only from the listing above rather than look-alike Karachi water apps.",
    ],
    features: [
      "Book water tankers",
      "View billing information",
      "Support requests and site registrations",
      "Real-time service updates and alerts",
    ],
  },
  "suthra-punjab": {
    serviceName: "Suthra Punjab",
    heading: "Suthra Punjab Shehri — report waste complaints",
    publisher: "Punjab Information Technology Board",
    androidUrl: "https://play.google.com/store/apps/details?id=pk.gov.spcp&hl=en",
    paragraphs: [
      "Suthra Punjab's citizen app is Suthra Punjab Shehri, published by the Punjab Information Technology Board. If waste is piling up in your street or collection has been missed, the complaint goes in from the phone with your location attached, instead of waiting for a helpline queue.",
      "The app also shows duty rosters of waste-management workers and collection schedules, and lets you give feedback on the service you actually received — the feedback loop the programme uses to hold contractors to account. It is Android-only as verified; no App Store listing was found.",
    ],
    features: [
      "Report waste-related complaints",
      "Worker duty rosters and collection schedules",
      "Service feedback",
      "Published by PITB",
    ],
  },
  "ptcl": {
    serviceName: "PTCL",
    heading: "UPTCL app for PTCL broadband and Flash Fiber",
    publisher: "Pak Telecom Mobile Limited",
    androidUrl: "https://play.google.com/store/apps/details?id=com.ufoneselfcare&hl=en_CA",
    iosUrl: "https://apps.apple.com/ag/app/uptcl-app-up-your-life/id1189813122",
    paragraphs: [
      "PTCL broadband and Flash Fiber customers now manage their connection in UPTCL, Pak Telecom Mobile Limited's combined app. A household that also holds Ufone SIMs gets one login for home internet and mobile together, ending the two-app shuffle.",
      "Bill payments for the PTCL connection can be scheduled so a due date never slips, usage is tracked, and complaints are followed to closure inside the app. Confirm the publisher reads Pak Telecom Mobile Limited before installing.",
    ],
    features: [
      "PTCL broadband and Flash Fiber in one app",
      "Single login for PTCL and Ufone accounts",
      "Schedule bill payments",
      "Usage tracking and complaint tracking",
    ],
  },
  "ufone": {
    serviceName: "Ufone",
    heading: "UPTCL app for Ufone 4G accounts",
    publisher: "Pak Telecom Mobile Limited",
    androidUrl: "https://play.google.com/store/apps/details?id=com.ufoneselfcare&hl=en_CA",
    iosUrl: "https://apps.apple.com/ag/app/uptcl-app-up-your-life/id1189813122",
    paragraphs: [
      "Ufone 4G subscribers use UPTCL, Pak Telecom Mobile Limited's self-care app — the same listing that also runs PTCL broadband and Flash Fiber accounts, so family mobile and home internet sit under one login.",
      "Recharge, postpaid bill payment, data, call and SMS usage, family and business profiles for several numbers, and complaint tracking are all inside. Recharge-scam apps copy telecom branding, so the publisher name is the check that matters.",
    ],
    features: [
      "Recharge and postpaid bill payment",
      "Data, call and SMS usage tracking",
      "Family and business profiles",
      "Also manages PTCL / Flash Fiber",
    ],
  },
  "nayatel": {
    serviceName: "Nayatel",
    heading: "My Nayatel — bills, usage and complaints",
    publisher: "Nayatel on Google Play; NAYATEL PVT LTD on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.mynayatel",
    iosUrl: "https://apps.apple.com/pk/app/my-nayatel/id1293082912",
    paragraphs: [
      "Nayatel subscribers get My Nayatel, the company's own app for the connection at home. Pay the bill and review billing history, watch usage in real time before a data cap surprises you, and upgrade your package without calling the helpline.",
      "Complaints can be launched and tracked in the app, parental controls managed for the household, and service notifications arrive as push alerts rather than rumours in the street. The publisher on both stores is Nayatel itself.",
    ],
    features: [
      "Pay bills and view billing history",
      "Real-time usage tracking",
      "Launch and track complaints",
      "Package upgrades and parental controls",
    ],
  },
  "transworld": {
    serviceName: "Transworld",
    heading: "My Transworld — bill payment and Wi-Fi tools",
    publisher: "TRANS WORLD ENTERPRISE SERVICES (PVT.) LIMITED",
    androidUrl: "https://play.google.com/store/apps/details?id=com.viion.tes",
    iosUrl: "https://apps.apple.com/ae/app/my-transworld/id1630883425",
    paragraphs: [
      "Transworld Home customers manage their fibre connection through My Transworld, published by Trans World Enterprise Services. Bills can be paid by card or through JazzCash and Easypaisa from inside the app, so the monthly payment does not depend on a banking app's biller list.",
      "The app also carries Wi-Fi optimisation tools for the home network, package subscription and upgrade options, and push notifications about your service. Check the publisher name matches the company before installing.",
    ],
    features: [
      "Bill payment by card, JazzCash or Easypaisa",
      "Wi-Fi optimisation",
      "Package subscription and upgrades",
      "Service push notifications",
    ],
  },
  "jazz": {
    serviceName: "Jazz",
    heading: "SIMOSA – Jazz World app",
    publisher: "JazzWorld on Google Play; PAKISTAN MOBILE COMMUNICATIONS LTD on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.jazz.jazzworld",
    iosUrl: "https://apps.apple.com/sg/app/simosa-jazz-world/id1441912305",
    paragraphs: [
      "Jazz's consumer app now runs as SIMOSA – Jazz World. It is where Jazz subscribers check balance, buy and manage packages, recharge and pay bills, and keep several Jazz numbers under one account instead of dialling codes for each SIM.",
      "Beyond account care, the app carries daily rewards, shopping deals, games and music — which is also why clone apps imitate it. Install only from the listings above and confirm the publisher is JazzWorld / Pakistan Mobile Communications.",
    ],
    features: [
      "Balance, packages and recharge",
      "Manage multiple Jazz numbers",
      "Bill payment",
      "Daily rewards and deals",
    ],
  },
  "zong": {
    serviceName: "Zong",
    heading: "My Zong — balance, bundles and recharge",
    publisher: "CMPak - Zong on Google Play; CMPAK LIMITED on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.zong.customercare&hl=en-US",
    iosUrl: "https://apps.apple.com/pk/app/my-zong/id1141387383",
    paragraphs: [
      "Zong subscribers use My Zong for day-to-day account care: real-time balance and usage, bundle activation with expiry in plain sight, and online recharge without scratch cards.",
      "Its Make Your Own Bundle feature lets you build a package around your own calling and data habits, up to five Zong numbers can be linked in one account, and a loan can be taken when balance runs out at the wrong moment. The publisher to look for is CMPak.",
    ],
    features: [
      "Real-time balance and usage",
      "Bundle activation and Make Your Own Bundle",
      "Online recharge and balance loan",
      "Link up to five Zong numbers",
    ],
  },
  "telenor": {
    serviceName: "Telenor",
    heading: "My Telenor app for Telenor Pakistan",
    publisher: "Telenor-Pakistan on Google Play; Telenor Pakistan (Pvt.) Ltd. on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.telenor.pakistan.mytelenor",
    iosUrl: "https://apps.apple.com/pk/app/my-telenor/id1087721779",
    paragraphs: [
      "Telenor Pakistan's self-care app — listed as UfoneTelenor on Google Play following the Ufone–Telenor merger, and My Telenor on the App Store — remains the place for app-only offers, package activation and postpaid bill payment.",
      "Balance and bill checking, recharge, complaint locking and tracking, and daily rewards are built in. Because the listing name is changing during the merger, the publisher name is your anchor: it should read Telenor Pakistan.",
    ],
    features: [
      "App-only offers and package activation",
      "Postpaid bill payment and recharge",
      "Balance and bill checking",
      "Complaint tracking and daily rewards",
    ],
  },
  "punjab-echallan": {
    serviceName: "Punjab e-Challan",
    heading: "PSCA Public Safety app — check e-challans",
    publisher: "Punjab Safe Cities Authority",
    androidUrl: "https://play.google.com/store/apps/details?id=com.psca.ppic3.publicsafety&hl=en-us&gl=us",
    iosUrl: "https://apps.apple.com/ae/app/psca-public-safety/id1492687730",
    paragraphs: [
      "Punjab's e-challans can be checked and managed in the PSCA – Public Safety app from the Punjab Safe Cities Authority, the body behind the camera enforcement that issued the challan. See what is outstanding against your vehicle instead of discovering it at a checkpoint or during a transfer.",
      "The app is also a safety tool: an Alert-15 emergency button shares live location, and complaint management, Virtual Women Police Station and child-safety support sit alongside the challan section. To pay, generate the PSID through ePay Punjab and settle it through your bank or wallet.",
    ],
    features: [
      "Check, download and manage e-challans",
      "Alert-15 emergency button with live location",
      "Complaint management",
      "Virtual Women Police Station support",
    ],
  },
};

export const OFFICIAL_APPS_BY_INSTITUTION: Record<string, OfficialApp> = {
  "/institution/pakistan-citizen-portal/": {
    serviceName: "Pakistan Citizen Portal",
    heading: "Pakistan Citizen Portal app — complaints to government",
    publisher: "National IT Board, Government Of Pakistan on Google Play; National Information Technology Board on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.govpk.citizensportal&hl=en",
    iosUrl: "https://apps.apple.com/ae/app/pakistan-citizens-portal/id1439885831",
    paragraphs: [
      "The Pakistan Citizen Portal app is the Prime Minister's grievance channel in your pocket. A complaint lodged in the app is routed to the federal or provincial organisation responsible for it, rather than dying in the inbox of whichever office you happened to visit.",
      "After resolution you are asked for feedback, and that feedback is linked to the performance of the officer who handled your case — the accountability loop that makes the portal worth using. The publisher on both stores is the National IT Board; complaint apps from private developers have no route into government offices.",
    ],
    features: [
      "Complaints routed to the responsible organisation",
      "Federal and provincial organisations connected",
      "Feedback linked to officer performance",
      "Published by the National IT Board",
    ],
  },
  "/institution/fbr-atl-filer-check/": {
    serviceName: "FBR Tax Asaan",
    heading: "Tax Asaan — FBR's official tax app",
    publisher: "Pakistan Revenue Automation (Private) Limited on Google Play; Federal Board of Revenue Government of Pakistan on the App Store",
    androidUrl: "https://play.google.com/store/apps/details?id=com.pral.fbr_varification_system&hl=en-us&gl=us",
    iosUrl: "https://apps.apple.com/ng/app/tax-asaan/id1475081010",
    paragraphs: [
      "FBR's phone channel is Tax Asaan. Salaried individuals can file their income tax return through a wizard that asks plain questions instead of presenting the full IRIS form, and registration for income and sales tax can be started from the same app.",
      "For most visitors to this page the useful part is verification: check Active Taxpayer List status, your profile, exemptions, notices and orders, and make e-Payments without a desktop. There is no separate official IRIS app — Tax Asaan is the FBR listing to trust, and any app asking for your IRIS password outside it should be refused.",
    ],
    features: [
      "Wizard-based income tax return filing",
      "Income and sales tax registration",
      "ATL, profile, notice and order verification",
      "e-Payment",
    ],
  },
  "/institution/pta-dirbs-imei-check/": {
    serviceName: "PTA DIRBS",
    heading: "PTA DVS app — check if your phone is PTA-approved",
    publisher: "Pakistan Telecommunication Authority",
    androidUrl: "https://play.google.com/store/apps/details?id=pk.gov.dirbs.dvs_public_pta&hl=en&gl=pk",
    iosUrl: "https://apps.apple.com/pk/app/pta-dvs/id6737221141",
    paragraphs: [
      "Before buying a phone — especially a used or imported one — PTA's DVS app answers the only question that matters: is this IMEI PTA-approved, non-PTA, or not approved at all? Type the IMEI or scan it with the built-in barcode scanner; no login is needed and the interface works in English and Urdu.",
      "If the answer is bad news, the companion PTA CMS app is where DIRBS and stolen-handset complaints are registered and tracked. Both listings are published by the Pakistan Telecommunication Authority itself; IMEI-checker apps from private developers cannot see the real DIRBS database.",
    ],
    features: [
      "IMEI verification by entry or barcode scan",
      "PTA-Approved / Non-PTA / Not Approved status",
      "English and Urdu, no login",
      "Companion PTA CMS app for complaints",
    ],
    extraLink: { label: "PTA CMS on Google Play (complaints)", url: "https://play.google.com/store/apps/details?id=pk.gov.pta.cms&hl=en_ZA&gl=US" },
  },
  "/institution/national-savings-digital/": {
    serviceName: "National Savings Digital",
    heading: "National Savings Digital app",
    publisher: "CENTRAL DIRECTORATE OF NATIONAL SAVINGS on Google Play",
    androidUrl: "https://play.google.com/store/apps/details?id=com.nationalsaving&hl=en_GB",
    iosUrl: "https://apps.apple.com/us/app/national-savings-digital/id6459922181",
    paragraphs: [
      "National Savings account holders no longer need a branch visit to see where their money stands. The National Savings Digital app shows your investment portfolio, profit due and profit already paid, across your certificates and accounts.",
      "Digital Savings Certificates can be bought and managed in the app, and funds moved between savings accounts, which turns a traditionally paper-heavy institution into something checkable from home. Note what it does not do: prize-bond draw checking is not claimed in the listing, so prize-bond apps remain unofficial territory.",
    ],
    features: [
      "Investment portfolio overview",
      "Due and paid profit details",
      "Buy and manage Digital Savings Certificates",
      "Transfers between savings accounts",
    ],
  },
  "/institution/pakistan-railways-ticket/": {
    serviceName: "Pakistan Railways",
    heading: "RABTA — authorised Pakistan Railways booking app",
    publisher: "Easyway Innovations Pakistan Pvt Ltd (officially authorised by Pakistan Railways)",
    androidUrl: "https://play.google.com/store/apps/details?id=com.easyway.ticket.app&hl=en-US",
    iosUrl: "https://apps.apple.com/pk/app/rabta/id6446243993",
    paragraphs: [
      "Pakistan Railways does not publish a booking app under its own name — the authorised route is RABTA, whose store listing states it is officially authorised by Pakistan Railways. Tickets can be booked and cancelled in the app with online payment, and orders enquired after without standing in the station queue.",
      "That authorisation wording is exactly what to check, because the stores are full of 'Pak Rail' live-train apps that explicitly disclaim any affiliation with the Railways. For booking and payment, RABTA is the listing; timetable-only apps should never be given card details.",
    ],
    features: [
      "Online ticket booking and cancellation",
      "Online payment and order inquiry",
      "Officially authorised by Pakistan Railways",
      "Avoid unaffiliated 'Pak Rail' clones",
    ],
  },
  "/institution/pakistan-airports-authority/": {
    serviceName: "Pakistan Airports Authority",
    heading: "PAA Mobile — flight inquiries and airport updates",
    publisher: "Pakistan Airports Authority",
    androidUrl: "https://play.google.com/store/apps/details?id=com.paa.mobileapp&hl=en&gl=pk",
    paragraphs: [
      "The Pakistan Airports Authority publishes PAA Mobile on Android for travellers who want flight information from the authority itself rather than a third-party tracker. It carries flight inquiries and schedules alongside civil-aviation updates and airport announcements.",
      "No iPhone listing could be verified, so iOS users should rely on the PAA website for flight inquiry. On Android, confirm the publisher reads Pakistan Airports Authority before installing.",
    ],
    features: [
      "Flight inquiries and schedules",
      "Civil aviation updates",
      "Airport news and announcements",
      "Published by the Airports Authority itself",
    ],
  },
  "/institution/sehat-sahulat-eligibility/": {
    serviceName: "Sehat Sahulat",
    heading: "Sehat Sahulat app — card balance and panel hospitals",
    publisher: "State Life Insurance Corporation of Pakistan",
    androidUrl: "https://play.google.com/store/apps/details?id=com.statelife.ssp&hl=en&gl=pk",
    paragraphs: [
      "Families covered by Sehat Sahulat can check their position in the programme's Android app, published by State Life Insurance Corporation, the programme's insurer. Enter the health card or CNIC details to see the remaining balance and card limits before a hospital visit, not during one.",
      "The app also finds panel hospitals — more than five hundred are listed — shows treatment history, explains programme features and takes complaints. No iPhone version could be verified; and because eligibility scams target exactly this audience, install only the State Life listing.",
    ],
    features: [
      "Health card / CNIC balance and limits",
      "Find 500+ panel hospitals",
      "Treatment history",
      "Complaints and programme booklet",
    ],
  },
  "/institution/pnmc-nurse-verification/": {
    serviceName: "PNMC",
    heading: "PNMC Licensing Application",
    publisher: "COGILENT SOLUTIONS (PVT.) LIMITED — listing states it is the official PNMC app",
    androidUrl: "https://play.google.com/store/apps/details?id=com.cogilent.pnmc_app&hl=en",
    paragraphs: [
      "Nurses and midwives deal with the Pakistan Nursing and Midwifery Council through its Licensing Application on Android, described in the listing as the council's official mobile application. Registration applications can be submitted and tracked in real time instead of by post and phone calls.",
      "Licence issuance and renewal, credential verification and Good Standing Certificates for local and international employers are handled in the same app — the paperwork that overseas nursing jobs depend on. No iPhone listing could be verified.",
    ],
    features: [
      "Professional registration with status tracking",
      "Licence issuance and renewal",
      "Credential verification",
      "Good Standing Certificates",
    ],
  },
  "/institution/epay-punjab/": {
    serviceName: "e-Pay Punjab",
    heading: "ePay Punjab — pay government dues by PSID",
    publisher: "Punjab Information Technology Board",
    androidUrl: "https://play.google.com/store/apps/details?id=com.pitb.ePayGateway",
    iosUrl: "https://apps.apple.com/ie/app/epay-punjab/id1465068821",
    paragraphs: [
      "ePay Punjab is the province's payment aggregator in app form, built by the Punjab IT Board under the Finance Department and connected through the State Bank and 1-Link to the banking network. Generate a 17-digit PSID for the due you owe, then pay it through your bank, wallet or card channel.",
      "The list of payable dues is long: excise and token tax, vehicle registration and transfer, property and professional tax, Board of Revenue e-stamping, mutation and fard fees, police e-challans and PPSC exam fees among them. Generating a PSID moves no money — payment happens only when you settle it — so read the name and amount back before paying.",
    ],
    features: [
      "17-digit PSID generation for Punjab dues",
      "Excise, property, professional and token taxes",
      "E-stamping, mutation and fard fees",
      "Police e-challans and PPSC exam fee",
    ],
  },
  "/institution/plra-land-record-fard/": {
    serviceName: "PLRA Land Record",
    heading: "Punjab Zameen app — land records and fard",
    publisher: "Punjab Land Records Authority",
    androidUrl: "https://play.google.com/store/apps/details?id=com.digitalapp.android&hl=en-US",
    iosUrl: "https://apps.apple.com/pk/app/punjab-zameen/id6737794233",
    paragraphs: [
      "Punjab's land record now travels in the Punjab Zameen app from the Punjab Land Records Authority. After identity verification you can obtain fard and certified copies, search land records and digitally registered deeds, and review past transactions on your property.",
      "The app also carries complaints, revenue court case information, approved housing society lists and the nearest Arazi Record Center or Moawin for anything that still needs a person. It is also the citizen channel for the PULSE urban land programme — there is no separate PULSE app to hunt for.",
    ],
    features: [
      "Fard and certified copies after ID verification",
      "Search records and registered deeds",
      "Past transactions and revenue court cases",
      "Nearest Arazi Record Center / Moawin",
    ],
  },
  "/institution/pulse-land-verification/": {
    serviceName: "PULSE Punjab",
    heading: "Punjab Zameen app — PULSE's citizen channel",
    publisher: "Punjab Land Records Authority",
    androidUrl: "https://play.google.com/store/apps/details?id=com.digitalapp.android&hl=en-US",
    iosUrl: "https://apps.apple.com/pk/app/punjab-zameen/id6737794233",
    paragraphs: [
      "PULSE — the Punjab Urban Land Systems Enhancement project — has no standalone app; its citizen-facing channel is the Punjab Zameen app published by the Punjab Land Records Authority. Urban land verification, record search and digitally registered deeds are reached through that single listing.",
      "Inside, identity-verified users can obtain fard and certified copies, check past transactions and approved housing societies, and find the nearest Arazi Record Center. Any app calling itself PULSE from a private developer is not the project.",
    ],
    features: [
      "Urban land record search and verification",
      "Fard and certified copies",
      "Approved housing societies",
      "Nearest Arazi Record Center",
    ],
  },
  "/institution/e-stamp-paper-punjab/": {
    serviceName: "e-Stamp Punjab",
    heading: "ePay Punjab app — pay e-stamping dues",
    publisher: "Punjab Information Technology Board",
    androidUrl: "https://play.google.com/store/apps/details?id=com.pitb.ePayGateway",
    iosUrl: "https://apps.apple.com/ie/app/epay-punjab/id1465068821",
    paragraphs: [
      "There is no standalone e-Stamp Punjab app — the payment side of e-stamping lives inside ePay Punjab, the Punjab IT Board's aggregator. Board of Revenue e-stamping dues are generated as a PSID in the app and settled through banking channels, alongside mutation and fard fees.",
      "The stamp paper itself is still issued through the e-stamping system and authorised vendors; the app's job is to make the government payment traceable and receipted. Treat any standalone 'e-stamp' app asking for payment as unofficial.",
    ],
    features: [
      "E-stamping PSID generation and payment",
      "Mutation and fard fees in the same app",
      "Receipted, traceable government payment",
      "No standalone e-Stamp app exists",
    ],
  },
  "/institution/maryam-ki-dastak/": {
    serviceName: "Maryam Ki Dastak",
    heading: "Dastak — doorstep government services app",
    publisher: "Punjab Information Technology Board",
    androidUrl: "https://play.google.com/store/apps/details?id=pk.pitb.gov.dastakHomeDelivery&hl=en_SG",
    iosUrl: "https://apps.apple.com/ae/app/dastak-doorstep-services/id6479348922",
    paragraphs: [
      "Maryam Ki Dastak runs through the Dastak – Doorstep Services app from the Punjab IT Board. Instead of visiting offices, you book a facilitator who comes to your home on a chosen schedule to process the service — domicile, birth, death, marriage and divorce certificates among them.",
      "Property and token tax, e-stamping, vehicle registration and transfer, character certificates and police verification are also on the menu, with payment by bank transfer, JazzCash, EasyPaisa, cash on delivery or PSID. Book only through this listing; doorstep-service imitators collecting fees at the door are a known fraud pattern.",
    ],
    features: [
      "Facilitator visits on your chosen schedule",
      "Domicile and civil certificates at home",
      "Tax, e-stamping, vehicle and police services",
      "Pay by IBFT, JazzCash, EasyPaisa, COD or PSID",
    ],
  },
  "/institution/dlims-driving-licence/": {
    serviceName: "DLIMS Punjab",
    heading: "Dastak app — driving licence services at your door",
    publisher: "Punjab Information Technology Board",
    androidUrl: "https://play.google.com/store/apps/details?id=pk.pitb.gov.dastakHomeDelivery&hl=en_SG",
    iosUrl: "https://apps.apple.com/ae/app/dastak-doorstep-services/id6479348922",
    paragraphs: [
      "Punjab licence holders should stop looking for a DLIMS app — there isn't one. Driving-licence services moved into Dastak, the Punjab IT Board's doorstep app, where you book a facilitator and the licence paperwork is processed at your home on a schedule you pick.",
      "Because Dastak is a general doorstep counter, the same booking flow also covers character certificates, police verification, vehicle registration and transfer, token and property tax and e-stamping, paid by bank transfer, wallet, cash on delivery or PSID. A private 'DLIMS' app cannot read or update your licence record.",
    ],
    features: [
      "Licence services via doorstep facilitator",
      "Book a schedule that suits you",
      "Certificates, tax and vehicle services too",
      "Published by PITB",
    ],
  },
  "/institution/e-khidmat-domicile/": {
    serviceName: "e-Khidmat",
    heading: "Dastak app — domicile and certificates at home",
    publisher: "Punjab Information Technology Board",
    androidUrl: "https://play.google.com/store/apps/details?id=pk.pitb.gov.dastakHomeDelivery&hl=en_SG",
    iosUrl: "https://apps.apple.com/ae/app/dastak-doorstep-services/id6479348922",
    paragraphs: [
      "For a domicile, the e-Khidmat centre queue is no longer the only route: Dastak sends a facilitator to your home to process domicile and birth, death, marriage and divorce certificates, booked through the Punjab IT Board's app at a time that suits the household.",
      "The older e-Khidmat app listing still exists but has gone stale, which is why this page links Dastak instead. Tax payments, e-stamping, vehicle transfer, character certificate and police verification ride along in the same app, with payment by IBFT, JazzCash, EasyPaisa, cash on delivery or PSID.",
    ],
    features: [
      "Domicile processed at your doorstep",
      "Civil certificates without office visits",
      "Tax, vehicle and police services included",
      "Current PITB listing, unlike the stale e-Khidmat app",
    ],
  },
  "/institution/sed-punjab-sis/": {
    serviceName: "SED Punjab SIS",
    heading: "School Information System app",
    publisher: "School Education Department (PMIU - PESRP)",
    androidUrl: "https://play.google.com/store/apps/details?id=pk.gov.sed.sis&hl=en_IN",
    paragraphs: [
      "Punjab's School Information System app is how the province's public schools report themselves: student, teacher and facility data flow from each school into the School Education Department's system, with student identification through parent or guardian CNIC verified against NADRA.",
      "For parents and researchers the public side matters — a dashboard of district, tehsil, markaz and school statistics and teacher-allocation reports, updated daily. It is an Android listing from the department itself; no iPhone version could be verified.",
    ],
    features: [
      "School, student and teacher data reporting",
      "NADRA-verified student identification",
      "Public district-to-school statistics dashboard",
      "Teacher-allocation reports, updated daily",
    ],
  },
  "/institution/sindh-e-challan/": {
    serviceName: "Sindh e-Challan (TRACS)",
    heading: "TRACS 4 Citizens — check Sindh e-tickets",
    publisher: "Sindh Police",
    androidUrl: "https://play.google.com/store/apps/details?id=com.eticketingcitizen.e_ticketing_citizen&hl=en&gl=pk",
    paragraphs: [
      "Karachi's camera-issued e-tickets can be checked in TRACS 4 Citizens, the Sindh Police app for the Traffic Regulation and Citation System. Enter the vehicle registration number to see unpaid e-tickets in real time, with past and present ticket history in one account.",
      "Registering your vehicle details in the app means a challan is discovered on your phone rather than at a traffic stop or during a vehicle transfer. The publisher to confirm is Sindh Police; challan-checker apps from private developers have no access to TRACS records.",
    ],
    features: [
      "Unpaid e-tickets by registration number",
      "Past and present ticket history",
      "Vehicle account registration",
      "Published by Sindh Police",
    ],
  },
  "/institution/sindh-driving-licence-verification/": {
    serviceName: "Driving Licence Sindh",
    heading: "SP CONNECT — Sindh Police services app",
    publisher: "Sindh Police",
    androidUrl: "https://play.google.com/store/apps/details?id=com.sindhpolice.servicesportal&hl=en_US",
    iosUrl: "https://apps.apple.com/us/app/sindh-police-services/id6771437874",
    paragraphs: [
      "Sindh driving-licence services live inside SP CONNECT, the Sindh Police services app: learner permit, licence renewal, International Driving Permit and viewing your licence, with payment challans generated in the same flow.",
      "The app is broader than licensing — e-challan viewing and payment, FIR copies, police and character verification, IGP complaints, lost-and-found and tenant registration are all included. On iPhone the same service is listed as Sindh Police Services; both publishers read Sindh Police.",
    ],
    features: [
      "Learner, renewal and International Driving Permit",
      "View licence and payment challans",
      "E-challan and FIR copies",
      "Verification, complaints and tenant registration",
    ],
  },
  "/institution/spsc-jobs/": {
    serviceName: "SPSC",
    heading: "SPSC official app",
    publisher: "Sindh Public Service Commission",
    androidUrl: "https://play.google.com/store/apps/details?id=com.app.spscapp",
    iosUrl: "https://apps.apple.com/pk/app/spsc/id1370459102",
    paragraphs: [
      "Unlike most public service commissions, Sindh's SPSC publishes its own app on both stores. Candidates get recruitment and application-processing information, examinations, tests and interviews for Sindh department requisitions, without depending on newspaper advertisements.",
      "Document upload for recruitment and SPSC Library membership for eligible interview candidates are handled inside. The publisher on both listings is the Sindh Public Service Commission itself — exam-prep apps using the SPSC name are private products.",
    ],
    features: [
      "Recruitment and application information",
      "Exams, tests and interview updates",
      "Document upload",
      "Library membership for interview candidates",
    ],
  },
  "/institution/sindh-youth-card/": {
    serviceName: "Sindh Youth Card",
    heading: "Sindh Youth Card app — registration and benefits",
    publisher: "Sapphire Consulting Services (Government of Sindh programme partner)",
    androidUrl: "https://play.google.com/store/apps/details?id=pk.gos.sindhyouthcard",
    paragraphs: [
      "Registration for the Sindh Youth Card is app-based: the official portal directs applicants to the Sindh Youth Card app, published by Sapphire Consulting Services as the Government of Sindh's programme partner for the Sports and Youth Affairs Department initiative.",
      "Inside are educational assistance and scholarships, employment, internships and business or financial assistance, banking facilities, discounts and transport concessions. Because the publisher is a partner rather than the department, the safe route is the link from the official portal or the listing above — never a forwarded APK.",
    ],
    features: [
      "App-based registration with biometric signup",
      "Scholarships and educational assistance",
      "Employment, internships and business support",
      "Discounts and transport concessions",
    ],
  },
  "/institution/zama-kp/": {
    serviceName: "Zama KP",
    heading: "Zama KP — KP Excise vehicle and token tax app",
    publisher: "Excise Taxation & Narcotics Control Department KPK",
    androidUrl: "https://play.google.com/store/apps/details?id=com.kpexcisetaxation.zamakp&hl=en&gl=US",
    paragraphs: [
      "Zama KP is the Khyber Pakhtunkhwa Excise department's own app for vehicle owners: view your vehicle registration information, pay token tax, and settle dues and penalties from the phone instead of the excise office.",
      "One honest caveat: the store listing is old and its maintenance could not be confirmed, so if a payment flow fails, fall back to the KP Excise website rather than a third-party token-tax app. The publisher name — the Excise Taxation & Narcotics Control Department — is what separates it from clones.",
    ],
    features: [
      "Vehicle registration information",
      "Token-tax payment",
      "Dues and penalty payments",
      "Published by KP Excise department",
    ],
  },
  "/institution/kp-vehicle-verification/": {
    serviceName: "KP Excise Vehicle Check",
    heading: "Zama KP — KP Excise vehicle app",
    publisher: "Excise Taxation & Narcotics Control Department KPK",
    androidUrl: "https://play.google.com/store/apps/details?id=com.kpexcisetaxation.zamakp&hl=en&gl=US",
    paragraphs: [
      "KP vehicle owners have Zama KP, the Excise Taxation & Narcotics Control Department's app, for registration information and token-tax payment. Checking what the department holds against your vehicle before a purchase or transfer is exactly the job it exists for.",
      "Dues and penalty payments are handled in the same place. The listing is dated, so treat the KP Excise website as the fallback if the app misbehaves — and never pay token tax through a private app that merely copies excise branding.",
    ],
    features: [
      "Vehicle registration information",
      "Token-tax, dues and penalty payment",
      "Published by KP Excise",
      "Website remains the fallback route",
    ],
  },
  "/institution/dastak-kp-citizen-portal/": {
    serviceName: "Dastak KP",
    heading: "Dastak app — KP government services in one place",
    publisher: "Khyber Pakhtunkhwa Information Technology Board",
    androidUrl: "https://play.google.com/store/apps/details?id=com.kp_service_delivery_portal&hl=en-us&gl=us",
    iosUrl: "https://apps.apple.com/pk/app/dastak-app/id6473087600",
    paragraphs: [
      "KP's Dastak app, from the Khyber Pakhtunkhwa IT Board, gathers provincial services into one listing — distinct from Punjab's doorstep Dastak despite the shared name. E-Fard land record access after NADRA biometric verification, with electronic fee payment, is its headline service.",
      "Driving-licence and arms-licence services are also handled inside. Confirm the publisher is the KP IT Board before installing, because two provinces running same-named apps is an invitation to confusion — and to clones.",
    ],
    features: [
      "E-Fard after NADRA biometric verification",
      "Driving and arms licence services",
      "Electronic fee payment",
      "Published by KPITB",
    ],
  },
  "/institution/kp-land-record-efard/": {
    serviceName: "KP Land Record (eFard)",
    heading: "Dastak app — e-Fard on your phone",
    publisher: "Khyber Pakhtunkhwa Information Technology Board",
    androidUrl: "https://play.google.com/store/apps/details?id=com.kp_service_delivery_portal&hl=en-us&gl=us",
    iosUrl: "https://apps.apple.com/pk/app/dastak-app/id6473087600",
    paragraphs: [
      "There is no standalone eFard app; KP land record access on the phone runs through the Dastak app from the Khyber Pakhtunkhwa IT Board. After NADRA biometric verification, e-Fard is available with electronic fee payment — no tehsil visit for a routine copy.",
      "The same app carries driving-licence and arms-licence services. NADRA e-Sahulat centres and the web portal remain the other official channels; land-record apps from private developers cannot issue a valid fard.",
    ],
    features: [
      "E-Fard after biometric verification",
      "Electronic fee payment",
      "Licence services in the same app",
      "Published by KPITB",
    ],
  },
  "/institution/kp-driving-licence-verification/": {
    serviceName: "KP Driving Licence",
    heading: "Dastak app — KP licence services",
    publisher: "Khyber Pakhtunkhwa Information Technology Board",
    androidUrl: "https://play.google.com/store/apps/details?id=com.kp_service_delivery_portal&hl=en-us&gl=us",
    iosUrl: "https://apps.apple.com/pk/app/dastak-app/id6473087600",
    paragraphs: [
      "KP licence applicants — learner, new permanent, renewal or duplicate — apply and track through Dastak, the KP IT Board's services app, rather than a standalone licence app. Arms-licence services share the same listing.",
      "KP Police's Police Sahulat Markaz is the second official channel, covering the traffic learner certificate and duplicate licence. With two genuine listings available, there is no reason to hand CNIC copies to a private licence-agent app.",
    ],
    features: [
      "Learner, new, renewal and duplicate licence",
      "Application tracking",
      "Arms-licence services too",
      "Published by KPITB",
    ],
  },
  "/institution/kp-e-challan/": {
    serviceName: "KP e-Challan",
    heading: "Police Sahulat Markaz — KP Police services app",
    publisher: "Khyber Pakhtunkhwa Police",
    androidUrl: "https://play.google.com/store/apps/details?id=com.xtremessoft.sahulatmarkaz&hl=en",
    paragraphs: [
      "KP Police's own app is Police Sahulat Markaz, and the department's service page lists challan verification among its functions, alongside duplicate driving licence. Checking a challan through the police's own channel beats trusting a screenshot forwarded on WhatsApp.",
      "The app's wider menu covers character and clearance certificates, visa-abroad and tenant certificates, traffic learner certificate, lost-and-found and domestic-servant verification. A separate RAABTA app also offers challan search, but its publisher is private, so this page links only the police listing.",
    ],
    features: [
      "Challan verification via KP Police",
      "Character and clearance certificates",
      "Traffic learner and duplicate licence",
      "Lost-and-found and tenant verification",
    ],
  },
};
