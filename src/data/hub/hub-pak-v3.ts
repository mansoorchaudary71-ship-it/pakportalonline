/**
 * Hub data — Pakistan portal, v3 tranche (22 institutions).
 *
 * Written 2026-12-23. Official domains were checked the same day by
 * direct fetch and/or indexed official pages: id.nadra.gov.pk,
 * onlinemrp.dgip.gov.pk, ecp.gov.pk, iris.fbr.gov.pk, cnic.sims.pk,
 * fbise.edu.pk, ibcc.edu.pk, nts.org.pk, fia.gov.pk, nha.gov.pk,
 * wapda.gov.pk, ndma.gov.pk, pbs.gov.pk, supremecourt.gov.pk,
 * mis.ihc.gov.pk, cda.gov.pk, dra.gov.pk (DRAP's real domain — not
 * drap.gov.pk), nih.org.pk, pemra.gov.pk, cc.gov.pk, smeda.org.pk
 * and opf.org.pk. Several official hosts refuse or time out on
 * automated fetches from the research network; those are flagged
 * indexVerified and their facts are limited to what indexed official
 * pages and dated December 2026 reporting of official pages support.
 *
 * Verify-first omissions: fees, helplines and SMS codes are stated
 * only where an official page or multiple dated reports of one agree
 * (ECP 8300, PTA 668, FBISE 5050, PEMRA 0800-73672, NDMA UAN, OPF
 * voluntary membership fee). Where sources conflict — IBCC
 * attestation fees, M-Tag surcharge percentage, passport and CNIC
 * fee tables that change by notification — the figure is omitted and
 * the warning tells the reader to confirm on the official portal
 * before paying. Official apps are mentioned only where the store
 * publisher was verified: Pak Identity (National Database &
 * Registration Authority), Tax Asaan (Pakistan Revenue Automation
 * (Private) Limited, for FBR) and PEMRA (National IT Board,
 * Government Of Pakistan). The NDMA alert app's store publisher is
 * an individual's name, so no app claim is made for NDMA; all other
 * institutions have no app claim in this file.
 *
 * This file only exports the institution array. The parent agent
 * wires it into the portal records and search index.
 */

import type { HubCategory, HubInstitution } from "./hubTypes";

const EVIDENCE =
  "hub-pak-v3 verification 2026-12-23: official domain fetch/index check per record sources";

interface PageInput {
  slug: string;
  name: string;
  shortName: string;
  dept: string;
  category: HubCategory;
  officialUrl: string;
  officialLabel: string;
  indexVerified?: boolean;
  blurb: string;
  title: string;
  description: string;
  h1: string;
  ctaLabel: string;
  ctaNote: string;
  quickFacts: Array<{ label: string; value: string }>;
  intro: string[];
  /** [heading, paragraph] pairs — rendered as heading + paragraph blocks. */
  sections: Array<[string, string]>;
  stepsEn: string[];
  inputs: string[];
  warnings: string[];
  faqs: Array<{ q: string; a: string }>;
  related: string[];
  keywords: string;
  sources: Array<{ label: string; href: string }>;
}

function page(p: PageInput): HubInstitution {
  return {
    slug: p.slug,
    path: `/institution/${p.slug}/`,
    portal: "pak",
    name: p.name,
    shortName: p.shortName,
    dept: p.dept,
    category: p.category,
    mode: "B",
    officialUrl: p.officialUrl,
    officialLabel: p.officialLabel,
    indexVerified: p.indexVerified,
    blurb: p.blurb,
    title: p.title,
    description: p.description,
    h1: p.h1,
    ctaLabel: p.ctaLabel,
    ctaNote: p.ctaNote,
    hideCtaUrl: true,
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    quickFacts: p.quickFacts,
    intro: p.intro,
    sections: p.sections.flatMap(([heading, text]) => [
      { type: "heading" as const, level: 2 as const, text: heading },
      { type: "paragraph" as const, text },
    ]),
    stepsEn: p.stepsEn,
    inputs: p.inputs,
    warnings: p.warnings,
    faqs: p.faqs,
    related: p.related,
    keywords: p.keywords,
    sources: p.sources,
    evidence: `${EVIDENCE} (${p.officialLabel})`,
  };
}

export const V3_INSTITUTIONS: HubInstitution[] = [
  page({
    slug: "nadra-pak-identity-cnic",
    name: "NADRA Pak Identity — CNIC Online",
    shortName: "NADRA Pak Identity",
    dept: "National Database and Registration Authority (NADRA)",
    category: "services",
    officialUrl: "https://id.nadra.gov.pk/",
    officialLabel: "id.nadra.gov.pk",
    indexVerified: true,
    blurb:
      "Renew, modify or reprint your CNIC through NADRA Pak Identity at id.nadra.gov.pk or the official Pak Identity app, and see when a centre visit is still required.",
    title: "NADRA Pak Identity CNIC Online — Renew & Track",
    description:
      "NADRA Pak Identity guide: CNIC renewal, modification and reprint at id.nadra.gov.pk, first-CNIC limits, documents, tracking and the official app publisher.",
    h1: "NADRA Pak Identity — CNIC Renewal, Modification and Tracking Online",
    ctaLabel: "Open NADRA Pak Identity",
    ctaNote:
      "You are leaving PakPortalOnline for NADRA's Pak Identity service. Enter your CNIC details only on id.nadra.gov.pk or in the official Pak Identity app.",
    quickFacts: [
      { label: "Official portal", value: "id.nadra.gov.pk" },
      { label: "Official app", value: "Pak Identity — publisher: National Database & Registration Authority" },
      { label: "Online services", value: "CNIC renewal, modification, reprint, Smart NIC, NICOP and family certificates" },
      { label: "First CNIC", value: "Centre visit required to finish enrolment and biometrics" },
      { label: "Fees", value: "Confirm the amount shown in the app or portal before paying; this guide states no fee table" },
    ],
    intro: [
      "Pak Identity is NADRA's online identity service: the web portal at id.nadra.gov.pk and the Pak Identity mobile app lead to the same account and the same application list. It exists so that routine identity work — renewing an expired card, correcting a detail, replacing a lost card — no longer automatically means a queue at a registration centre.",
      "The boundary matters as much as the convenience. Online routes work when NADRA already holds your record and your core details are unchanged; a first-ever CNIC still has to be finished in person, because NADRA must capture your photograph and fingerprints and confirm who you are. This guide separates what the portal can finish from what still needs a centre, so you do not start the wrong process.",
    ],
    sections: [
      [
        "What Pak Identity can finish without a centre visit",
        "Renewal of an expired CNIC, a reprint of a lost or damaged card, modification of details that NADRA allows online, upgrading to a Smart NIC, NICOP applications for overseas Pakistanis and family registration certificates are the services repeatedly described for the online route. The common thread is an existing record: NADRA compares what you submit against data it already holds, verifies you through the app, takes payment online and delivers the finished document. If your name, parentage or date of birth itself is in dispute, expect the case to be pushed back to a centre, because those fields anchor every other record in the country and NADRA does not rewrite them on an unverified claim.",
      ],
      [
        "Why a first CNIC still ends at a NADRA centre",
        "A citizen turning eighteen with no previous card cannot complete enrolment purely from a phone. A parent or blood relative may start the application from their own Pak Identity account, and a child registration certificate number carries forward into the adult card, but the applicant and the relative must still attend a NADRA registration centre together so staff can take the photograph, record fingerprints and attest the relationship. Treat any website promising a first CNIC with no visit at all as a fraud signal: the in-person step is precisely the part a scammer cannot reproduce, which is why they pretend it does not exist.",
      ],
      [
        "Registering the account and proving it is you",
        "Account creation has moved into the mobile app: the website directs new users to register in Pak Identity and then log in on the web with the same credentials. Registration asks for your identity number, a mobile number and email you control, and verification codes sent to both, followed by biometric checks using the phone camera. Use a number registered in your own name and an email you will still control next year, because password recovery, tracking updates and delivery messages all flow to those two addresses. If fingerprint or photograph capture keeps failing on your handset, NADRA's own guidance routes you to a centre for biometric verification rather than to any third-party shop.",
      ],
      [
        "Choosing the service, paying and tracking the card",
        "Inside the account, pick the exact service — renewal is not modification, and a reprint assumes nothing on the card changes — then review every field against your existing card and family record before submitting. Processing categories trade money for speed, and the amount payable is shown during the application; fee schedules are revised by notification, so the figure on your payment screen is the only one to trust, not a table copied onto a blog. After payment you receive a tracking ID. Keep it with your CNIC number: application status is checked from the same account, and the tracking ID is what NADRA staff will ask for if delivery stalls.",
      ],
      [
        "The official app, and the copies that imitate it",
        "On Google Play the genuine listing is titled Pak Identity and its publisher is the National Database & Registration Authority; the App Store listing carries the same authority as provider. Check that publisher line before installing, because lookalike apps harvest CNIC copies, photographs and one-time codes. Never install an identity app from an APK download site, never share a verification code with a caller claiming to be NADRA, and remember that no agent can shorten NADRA's processing queue for a side payment — the category you selected at payment is the queue you are in.",
      ],
    ],
    stepsEn: [
      "Install Pak Identity from Google Play or the App Store and confirm the publisher is the National Database & Registration Authority.",
      "Register with your CNIC number, your own mobile number and email, and complete the verification codes and biometric checks.",
      "Choose renewal, modification, reprint or the exact service you need, and review every field against your existing record.",
      "Pay the amount shown on the payment screen and save the tracking ID.",
      "Track the application from your account; attend a NADRA centre if the app directs you there for biometrics.",
    ],
    inputs: [
      "Existing CNIC number (front and back details of the current or expired card)",
      "Mobile number and email address you personally control",
      "Supporting documents for any detail you want changed, as the application asks",
      "A payment method accepted on the portal or app payment screen",
    ],
    warnings: [
      "Fee tables for CNIC services change by notification and conflict across secondary sites, so this page states no amounts — confirm the exact fee inside Pak Identity before paying.",
      "A first-ever CNIC cannot be finished fully online; anyone selling a no-visit first card is not NADRA.",
      "Enter CNIC details only at id.nadra.gov.pk or in the app whose publisher is the National Database & Registration Authority.",
    ],
    faqs: [
      { q: "Can I renew an expired CNIC online?", a: "Yes. Renewal is a core Pak Identity service when your core details are unchanged; register in the app, apply, pay the amount shown and track with the tracking ID." },
      { q: "Can I get my first CNIC entirely online?", a: "No. A relative may start the application, but you and that relative must finish at a NADRA centre where your photograph and fingerprints are captured." },
      { q: "Where do I create a Pak Identity account?", a: "Registration happens inside the official Pak Identity mobile app; the website then accepts the same login." },
      { q: "How do I know the app is genuine?", a: "Check the store publisher line: it must read National Database & Registration Authority. Anything else is a copy, however similar the icon looks." },
      { q: "What should I keep after paying?", a: "Save the tracking ID with your CNIC number. Status checks and any delivery follow-up start from that ID." },
      {
        q: "Why does this guide not list NADRA CNIC fees?",
        a: "Fee tables for CNIC services change by notification and conflict across secondary sites, so the only reliable figure is the amount shown on the Pak Identity payment screen before you pay. Confirm it there rather than trusting a quoted table.",
      },
      {
        q: "Which CNIC services can I do through Pak Identity?",
        a: "Renewal, modification, reprint, Smart NIC, NICOP and family certificates are the online services on id.nadra.gov.pk and the Pak Identity app. A first-ever CNIC is the exception — enrolment and biometrics must be finished at a NADRA centre.",
      },
      {
        q: "What do I need before starting a Pak Identity application?",
        a: "Your existing CNIC details, a mobile number and email you personally control, supporting documents for any detail you want changed, and a payment method accepted on the portal or app payment screen.",
      },
    ],
    related: ["dgip-online-passport-renewal", "ecp-voter-check-8300", "pta-sim-check-cnic"],
    keywords: "NADRA Pak Identity id.nadra.gov.pk CNIC renewal online Smart CNIC NICOP tracking PakID app",
    sources: [
      { label: "NADRA Pak Identity portal", href: "https://id.nadra.gov.pk/" },
      { label: "NADRA official website", href: "https://www.nadra.gov.pk/" },
      { label: "Pak Identity on Google Play (publisher: NADRA)", href: "https://play.google.com/store/apps/details?id=pk.gov.nadra.pakid" },
    ],
  }),
  page({
    slug: "dgip-online-passport-renewal",
    name: "DGIP Online Passport Renewal",
    shortName: "Online Passport",
    dept: "Directorate General of Immigration & Passports (DGIP)",
    category: "services",
    officialUrl: "https://onlinemrp.dgip.gov.pk/",
    officialLabel: "onlinemrp.dgip.gov.pk",
    indexVerified: true,
    blurb:
      "Renew a Pakistani passport online through DGIP's e-Services portal at onlinemrp.dgip.gov.pk — who qualifies, what to upload, payment and collection.",
    title: "DGIP Online Passport Renewal — onlinemrp Portal",
    description:
      "Renew your Pakistani passport at onlinemrp.dgip.gov.pk: eligibility, NADRA record matching, documents, online payment, collection and tracking explained.",
    h1: "DGIP Online Passport Renewal — Eligibility, Payment and Collection",
    ctaLabel: "Open the DGIP e-Services portal",
    ctaNote:
      "You are leaving PakPortalOnline for the Directorate General of Immigration & Passports e-Services portal. Apply only on onlinemrp.dgip.gov.pk.",
    quickFacts: [
      { label: "Official portal", value: "onlinemrp.dgip.gov.pk (linked from dgip.gov.pk e-Services)" },
      { label: "Online scope", value: "Renewal only for applicants inside Pakistan" },
      { label: "Eligibility window", value: "Passport expired or under one year of validity left, details unchanged" },
      { label: "Collection", value: "Chosen passport office inside Pakistan; home delivery is for overseas applicants" },
      { label: "Fees", value: "Confirm the total on the payment screen; published tables conflict, so none is stated here" },
    ],
    intro: [
      "The Directorate General of Immigration & Passports runs an e-Services portal at onlinemrp.dgip.gov.pk where an existing passport can be renewed without the first visit to a passport office. For applicants inside Pakistan the online route is deliberately narrow: renewal only, for a passport that has expired or has less than a year left, with personal details exactly as they already stand.",
      "That narrowness is the point. A renewal reuses a verified identity — your old passport, your CNIC or NICOP, and NADRA's record must all tell the same story. The moment a name spelling, date of birth or other detail needs to change, the case leaves the online lane and belongs at a Regional Passport Office, where an officer can examine the supporting documents.",
    ],
    sections: [
      [
        "Who qualifies for online renewal, and who does not",
        "You qualify when three conditions hold together: you still hold the previous passport, it has expired or carries under twelve months of validity, and nothing in your personal details has changed since it was issued. Your identity document must be valid and must match both the old passport and NADRA's database, because the portal cross-checks them. A first passport, a lost passport replacement with changed particulars, or a correction to any printed detail is not an online case. Government employees should also expect to upload a no-objection certificate from their department, as DGIP guidance requires it for serving officials.",
      ],
      [
        "Registering on the e-Services portal",
        "Start from the portal's Get Started route and register with your name, country, email and mobile number; applicants inside Pakistan verify with codes sent by SMS and email, while overseas applicants verify by email. If you already use NADRA's Pak Identity, the same username and password are accepted, which saves creating a second government account. Choose a password you do not reuse elsewhere and keep access to the registered email and mobile, since application updates, payment confirmations and collection messages are sent to them. An account registered on a relative's number becomes a problem the first time you need a verification code at midnight before a flight.",
      ],
      [
        "Filling the renewal: category, pages, validity, office",
        "Create a new application, answer that you are applying from Pakistan, and select renewal. The portal asks confirming questions — whether you hold the expiring passport and whether any information needs to change — and an honest yes to the second question should stop the online attempt rather than be clicked past. You then choose normal or urgent processing, the number of pages and the validity period offered, and the passport office where you will collect the finished document. Inland applicants collect in person from that office; home delivery is an overseas facility, so choosing a distant office for convenience you do not need only adds a journey later.",
      ],
      [
        "Photograph, fingerprints and documents to upload",
        "The application requires a compliant photograph and scans of your identity document and previous passport, uploaded in the formats and sizes the portal specifies. Fingerprint capture has been linked with NADRA's Pak Identity app for many applicants, replacing older manual steps, but the portal instructions on your own application are the authority for your case. Blurry scans and photographs that break the background or size rules are the mundane cause of most delays, so prepare clean files before starting rather than photographing documents at an angle under a ceiling fan. Every name spelling must match your CNIC exactly, character for character.",
      ],
      [
        "Payment, the no-refund rule and tracking",
        "Payment is taken online by bank card, with additional channels such as e-Sahulat or JazzCash reported for inland applicants; the payment screen shows the passport fee for your chosen pages, validity and processing speed plus any online service charge. Published fee tables from different months disagree, so this guide prints no amounts — the total on your own payment screen, checked before you confirm, is the figure that binds you. DGIP treats the online fee as non-refundable and non-transferable once submitted, which is why the details review before payment deserves five slow minutes. Afterwards, follow the application status through the portal and keep the tracking reference until the new passport is in your hand and the old one is returned or cancelled as instructed.",
      ],
    ],
    stepsEn: [
      "Confirm your passport has expired or has under one year left and that no personal detail needs to change.",
      "Register at onlinemrp.dgip.gov.pk, or log in with your Pak Identity credentials.",
      "Start a renewal application and choose processing speed, pages, validity and collection office.",
      "Upload the photograph and document scans exactly as the portal specifies.",
      "Review every field, pay the total shown, and save the tracking reference until collection.",
    ],
    inputs: [
      "Previous passport (expired or under one year of validity remaining)",
      "Valid CNIC, NICOP or Smart Card matching the passport and NADRA record",
      "Compliant photograph and clear scans of identity document and old passport",
      "No-objection certificate if you are a government employee",
      "Bank card or other payment channel accepted on the portal",
    ],
    warnings: [
      "Passport fee tables in circulation conflict between old machine-readable and newer e-passport schedules; no fee is stated here — confirm the total on the DGIP payment screen before paying.",
      "The online fee is treated as non-refundable and non-transferable after submission, so a spelling error can cost the full amount.",
      "Any detail change, first passport or lost-passport case belongs at a passport office, not in the online renewal lane.",
    ],
    faqs: [
      { q: "Can I apply for my first passport online?", a: "No. Inside Pakistan the portal handles renewal only; a first passport is applied for in person at a Regional Passport Office." },
      { q: "When can I renew online?", a: "When your passport has expired or has less than one year of validity left, you still hold it, and your details match your CNIC and NADRA record unchanged." },
      { q: "Where do I collect the new passport?", a: "Inland applicants collect from the passport office chosen in the application. Home delivery is an overseas facility." },
      { q: "Can I log in with my NADRA account?", a: "Yes. Existing Pak Identity users can log in to the DGIP portal with the same username and password." },
      { q: "Is the online fee refundable if I make a mistake?", a: "DGIP treats submitted online fees as non-refundable and non-transferable, so review every field before paying." },
      {
        q: "How do I renew a Pakistani passport online from inside Pakistan?",
        a: "Register at onlinemrp.dgip.gov.pk (or log in with Pak Identity credentials), start a renewal, choose processing speed, pages, validity and collection office, upload the photograph and scans as specified, pay the total shown and save the tracking reference.",
      },
      {
        q: "What makes a passport ineligible for online renewal?",
        a: "A first passport, a lost-passport case, or any personal detail that needs to change belongs at a passport office, not in the online lane. Online renewal inside Pakistan is only for an expired passport or one with under a year left, details unchanged.",
      },
      {
        q: "Why is the DGIP fee not stated on this page?",
        a: "Published fee tables conflict between old machine-readable and newer e-passport schedules, so no figure is quoted here. Confirm the total on the DGIP payment screen — after submission the online fee is non-refundable and non-transferable.",
      },
    ],
    related: ["nadra-pak-identity-cnic", "opf-membership-overseas-pakistanis", "pakistan-citizen-portal"],
    keywords: "DGIP online passport renewal onlinemrp.dgip.gov.pk e-passport Pakistan passport office",
    sources: [
      { label: "DGIP e-Services portal", href: "https://onlinemrp.dgip.gov.pk/" },
      { label: "Directorate General of Immigration & Passports", href: "https://dgip.gov.pk/" },
    ],
  }),
  page({
    slug: "ecp-voter-check-8300",
    name: "ECP Voter Check — SMS 8300",
    shortName: "ECP Voter Check",
    dept: "Election Commission of Pakistan (ECP)",
    category: "verification",
    officialUrl: "https://ecp.gov.pk/",
    officialLabel: "ecp.gov.pk",
    indexVerified: true,
    blurb:
      "Check your voter registration by sending your CNIC number to 8300, read the ECP reply, and fix a missing or wrong entry with Forms 21, 22 and 23.",
    title: "ECP Voter Check 8300 — Registration & Transfer",
    description:
      "Send your 13-digit CNIC to 8300 for your electoral area, block code and serial number. ECP voter check, Form 21 transfer and correction routes explained.",
    h1: "ECP Voter Check by SMS 8300 — Registration, Transfer and Correction",
    ctaLabel: "Open the Election Commission website",
    ctaNote:
      "You are leaving PakPortalOnline for ecp.gov.pk. The voter check itself is by SMS: send your CNIC number to 8300 from your own phone.",
    quickFacts: [
      { label: "SMS check", value: "13-digit CNIC, no dashes or spaces, sent to 8300" },
      { label: "Reply shows", value: "Electoral area, block code and serial number on the roll" },
      { label: "Run by", value: "Election Commission of Pakistan with NADRA, since 2012" },
      { label: "Register or transfer", value: "Form 21 at the District Election Commissioner office" },
      { label: "SMS cost", value: "Not settled across sources; expect at most a standard SMS charge" },
    ],
    intro: [
      "Every registered voter in Pakistan can confirm their entry on the electoral roll with one text message. The Election Commission of Pakistan, working with NADRA, runs the 8300 SMS service: send your thirteen-digit CNIC number and an automated reply returns your electoral area, block code and serial number. It needs no internet, no account and no visit, which is why it remains the fastest sanity check before any election.",
      "The reply is deliberately limited. It confirms where you are registered without printing your name or parentage, protecting you if the message is seen by someone else. What it cannot do is fix anything: a missing entry, an old address or a wrong detail still has to be corrected on paper at the District Election Commissioner office, using the form that matches your problem.",
    ],
    sections: [
      [
        "Sending the 8300 check correctly",
        "Open a new text message, type your CNIC number as thirteen digits together with no dashes and no spaces, and send it to 8300 from any mobile network. The reply normally arrives within a minute and names your electoral area, the block code that ties your entry to a polling scheme, and your serial number within that block. Save the message rather than memorising it: on polling day, staff locate you by block code and serial number, and having both on your phone shortens the search at a crowded station. A mistyped digit produces either no record or somebody else's area, so re-check the number before concluding you are unregistered.",
      ],
      [
        "Reading the reply like an election official",
        "The electoral area tells you the locality whose roll carries your name; the block code identifies the census block used to build that roll; the serial number is your line within it. Near an election, the same service is used to communicate polling station information, so a fresh check shortly before polling day is worth more than an old screenshot. If the area shown is a place you left years ago, your vote still lives there until you transfer it — the system does not follow your CNIC address automatically. That single misunderstanding disenfranchises more movers than any other: registration is a place, not a property of your card.",
      ],
      [
        "Not registered, or registered at the wrong address",
        "New registration and transfer of an existing vote both use Form 21, downloadable from the ECP website's voter guidance pages and submitted with a CNIC copy to the District Election Commissioner or Registration Officer for the area where you now live. Objection to an entry or its deletion uses Form 22, and correction of particulars uses Form 23. File well before an election schedule freezes the rolls, because revisions close on notified dates and a form submitted after the freeze waits for the next cycle. Keep the receipt or stamped copy; if the next 8300 reply still shows the old area after processing time, that receipt is your evidence at the district office.",
      ],
      [
        "Checking in person and through the ECP website",
        "The ECP website at ecp.gov.pk carries the voter guidance, downloadable forms, district office information and the 8300 service explanation, and the final electoral roll can be inspected at the District Election Commissioner office for your area. In-person checking suits disputes: a name spelled differently from your CNIC, a family member shown in another block, or an entry you believe was deleted. Take your original CNIC and the 8300 reply, and ask staff to show you the printed line. Resolving a discrepancy in a quiet month takes minutes; resolving it in polling week competes with every other voter who waited.",
      ],
      [
        "Scams that borrow the 8300 name",
        "The genuine service asks for one thing only — your CNIC number sent to 8300 — and its reply never requests money, bank details, a one-time code or a link click. Messages from other short codes promising voter verification, polling station changes or registration for a fee are not the Election Commission. Equally, never post your CNIC number in a social media comment asking strangers to check for you; the number is the key to several government services, and the check takes you less than a minute yourself. Registration and correction at the district office are free of any agent's fee, whatever a shop outside the gate may claim.",
      ],
    ],
    stepsEn: [
      "Type your 13-digit CNIC number with no dashes or spaces in a new SMS.",
      "Send it to 8300 and wait for the automated ECP reply.",
      "Note the electoral area, block code and serial number, and save the message.",
      "If the entry is missing or wrong, download Form 21, 22 or 23 from ecp.gov.pk as your case requires.",
      "Submit the form with a CNIC copy at the District Election Commissioner office and keep the receipt.",
    ],
    inputs: [
      "13-digit CNIC number",
      "Any mobile phone able to send an SMS",
      "For corrections: the relevant ECP form and a copy of your CNIC",
    ],
    warnings: [
      "Whether the 8300 SMS is currently free or charged at a standard SMS rate is not settled across sources; this page promises neither — check ecp.gov.pk for the current position.",
      "Only 8300 is the ECP voter-check code. A reply asking for money, bank details or a code is a scam, not the Commission.",
      "Your vote does not move automatically when your CNIC address changes; transfer requires Form 21 before the rolls freeze.",
    ],
    faqs: [
      { q: "How do I check my voter registration?", a: "Send your 13-digit CNIC number, without dashes or spaces, by SMS to 8300. The ECP reply gives your electoral area, block code and serial number." },
      { q: "What if 8300 shows no record?", a: "First re-check the digits you sent. If still nothing, register with Form 21 and a CNIC copy at your District Election Commissioner office." },
      { q: "How do I transfer my vote to a new area?", a: "Submit Form 21 to the District Election Commissioner for your new area before the electoral rolls are frozen for an election." },
      { q: "Which form corrects a wrong detail?", a: "Form 23 corrects particulars; Form 22 covers objection or deletion of an entry; Form 21 covers new registration and transfer." },
      { q: "Does the 8300 reply show my polling station?", a: "It shows electoral area, block code and serial number, and is used for polling information near elections. Re-check shortly before polling day." },
      {
        q: "Why did my vote not move when my CNIC address changed?",
        a: "The electoral roll does not follow a CNIC address change automatically. Transferring your vote requires Form 21 submitted to the District Election Commissioner for the new area before the rolls are frozen for an election.",
      },
      {
        q: "Can I check my voter registration without internet?",
        a: "Yes — the 8300 service works by ordinary SMS on any mobile phone, with no internet, account or visit needed. Send your 13-digit CNIC without dashes or spaces and save the reply showing electoral area, block code and serial number.",
      },
      {
        q: "Where do I submit ECP correction forms?",
        a: "At the District Election Commissioner office, with a copy of your CNIC — keep the receipt. Forms 21, 22 and 23 can be downloaded from ecp.gov.pk: 21 for registration and transfer, 22 for objection or deletion, 23 for correcting particulars.",
      },
    ],
    related: ["nadra-pak-identity-cnic", "pakistan-citizen-portal", "supreme-court-cause-list"],
    keywords: "ECP voter check 8300 SMS CNIC electoral roll block code Form 21 vote transfer ecp.gov.pk",
    sources: [
      { label: "Election Commission of Pakistan", href: "https://ecp.gov.pk/" },
    ],
  }),
  page({
    slug: "fbr-iris-return-filing",
    name: "FBR IRIS — Income Tax Return Filing",
    shortName: "FBR IRIS",
    dept: "Federal Board of Revenue (FBR)",
    category: "tax",
    officialUrl: "https://iris.fbr.gov.pk/",
    officialLabel: "iris.fbr.gov.pk",
    blurb:
      "File your income tax return on FBR's IRIS portal at iris.fbr.gov.pk: registration, the right form, wealth statement, payment slip and filer status.",
    title: "FBR IRIS Return Filing — iris.fbr.gov.pk Guide",
    description:
      "FBR IRIS guide: register with your CNIC, choose Form 114(1) or 114(I), declare income and wealth, pay by PSID and confirm Active Taxpayers List status.",
    h1: "FBR IRIS — Filing Your Income Tax Return Online",
    ctaLabel: "Open FBR IRIS",
    ctaNote:
      "You are leaving PakPortalOnline for the Federal Board of Revenue's IRIS portal. Log in only at iris.fbr.gov.pk and never share your password or codes.",
    quickFacts: [
      { label: "Official portal", value: "iris.fbr.gov.pk" },
      { label: "Login", value: "CNIC as username after registration; CNIC serves as NTN for individuals" },
      { label: "Salaried form", value: "114(I) where salary is the main income; otherwise 114(1)" },
      { label: "Wealth statement", value: "Form 116, assets and liabilities at 30 June" },
      { label: "Official app", value: "Tax Asaan — publisher: Pakistan Revenue Automation (Private) Limited, for FBR" },
    ],
    intro: [
      "IRIS is the Federal Board of Revenue's online tax system, and for most individuals it is where the annual income tax return is registered, filled, calculated and submitted. Filing is what places you on the Active Taxpayers List — the filer status that lowers withholding on banking, vehicles and property transactions — so the return is worth doing carefully even when your employer has already deducted every rupee of tax.",
      "The portal rewards preparation. IRIS is busiest, and slowest, in the final filing weeks, and an unsaved page can be lost. Gathering your salary certificate, bank tax certificates and asset figures before logging in turns an evening of hunting for numbers into a single sitting, and it is the difference between a return that reconciles and one that generates notices.",
    ],
    sections: [
      [
        "Registering on IRIS for the first time",
        "New filers choose the registration route for an unregistered person on iris.fbr.gov.pk and enter their CNIC without dashes, name, a mobile number registered in their own name and an email address. FBR sends verification codes to the mobile and email; entering them creates the account, after which the CNIC itself serves as the National Tax Number and username. A short registration form then records address and source of income, and salaried individuals need their employer's name and NTN, which human resources can supply. Register on your own number and email, never a consultant's, because password recovery and every FBR notice for the rest of your filing life will go to those contacts.",
      ],
      [
        "Choosing between Form 114(1) and 114(I)",
        "From the Declaration menu you open the income tax return for the correct tax year — the year running 1 July to 30 June, so the return filed in autumn 2026 covers income to 30 June 2026. Salaried individuals whose salary forms the bulk of income use the simplified Form 114(I); business income, rent, freelance receipts, capital gains or a mixture belong in the standard Form 114(1), where each source has its own section. Picking the simple form while hiding a second income is not simplification, it is an incomplete return. If your situation spans salary plus a shop, a rented house or foreign remittances, the full form — or a qualified tax adviser for the first year — is the honest route.",
      ],
      [
        "Entering income and tax already deducted",
        "Work from certificates, not memory. The employer's annual tax deduction certificate gives gross salary and tax withheld; banks issue certificates for tax on profit and cash withdrawals; electricity, mobile, vehicle and property transactions may each carry adjustable withholding evidenced by bills and receipts. Enter each income head in its matching tab and each deduction where IRIS asks for it, then run the calculation and read the result before believing it. A large payable or refund usually signals a missed certificate or a figure typed with an extra zero, not a sudden change in your tax fate. Save as you go, section by section, instead of trusting one long session.",
      ],
      [
        "The wealth statement that must reconcile",
        "Alongside the return, individuals file the wealth statement on Form 116: assets and liabilities as they stand on 30 June — property, vehicles, bank balances, cash, investments and loans. IRIS will not submit while the unreconciled amount is anything but zero, which forces the arithmetic every filer should do anyway: opening wealth, plus income and inflows, minus expenses and outflows, must explain closing wealth. Declaring an asset here for the first time is normal; being unable to explain how it was bought is the problem the statement exists to surface. Keep purchase documents for major assets with your tax file permanently.",
      ],
      [
        "Paying any balance, submitting and proving filer status",
        "If tax remains payable after adjustments, create the payment slip inside IRIS to generate a PSID and pay it through banking channels before final submission, so the payment attaches to the return. Submit only after validation errors are cleared and the calculation is final, then download and keep the acknowledgement slip — it is your proof of filing. Filer status follows on the Active Taxpayers List once updated, and the acknowledgement plus ATL presence together answer any bank or registrar who asks. Deadlines and late-filing consequences are set by law and FBR notification each year and extensions are never guaranteed, so plan around the statutory date announced for your category and confirm the current position on fbr.gov.pk rather than assuming last year's extension repeats.",
      ],
    ],
    stepsEn: [
      "Register at iris.fbr.gov.pk with your CNIC, own mobile number and email, or log in if already registered.",
      "Open Declaration, choose the income tax return and the correct tax year.",
      "Select Form 114(I) for mainly salaried income or 114(1) for other and mixed income.",
      "Enter income from certificates, add tax already deducted, and complete the Form 116 wealth statement until it reconciles to zero.",
      "Create a PSID payment slip for any balance, pay it, submit, and save the acknowledgement slip.",
    ],
    inputs: [
      "CNIC and IRIS password; mobile and email registered in your own name",
      "Employer salary and tax deduction certificate; employer NTN if salaried",
      "Bank tax certificates and evidence of other withholding (utilities, vehicle, property)",
      "Asset and liability figures as at 30 June for the wealth statement",
    ],
    warnings: [
      "Filing deadlines, extensions and late-filing charges change by notification; no date or penalty figure is promised here — confirm the current position on fbr.gov.pk.",
      "FBR never asks for your IRIS password or verification codes by phone or email; a caller who does is not FBR.",
      "Register with your own mobile and email even if a consultant files for you, or you lose control of the account.",
    ],
    faqs: [
      { q: "Where do I file my income tax return?", a: "On FBR's IRIS portal at iris.fbr.gov.pk, or through the Tax Asaan app published by Pakistan Revenue Automation (Private) Limited for FBR." },
      { q: "What is my IRIS username?", a: "Your CNIC number, which also serves as your NTN as an individual once registered." },
      { q: "Which form does a salaried person use?", a: "Form 114(I) when salary is the main income; mixed or business income goes in the standard Form 114(1)." },
      { q: "Why will IRIS not submit my return?", a: "Common blockers are validation errors, an unrun calculation, or a wealth statement whose unreconciled amount is not zero." },
      { q: "How do I prove I filed?", a: "Keep the IRIS acknowledgement slip, and check your name appears on the Active Taxpayers List after it updates." },
      {
        q: "Can a consultant file my IRIS return for me?",
        a: "A consultant can prepare it, but register IRIS with your own mobile number and email even then — otherwise you lose control of the account, including its password and verification codes. FBR never asks for that password by phone or email.",
      },
      {
        q: "What is the Form 116 wealth statement in IRIS?",
        a: "It records your assets and liabilities as at 30 June alongside the return, and it must reconcile to zero before IRIS will submit. An unreconciled wealth statement is a common reason a return will not go through.",
      },
      {
        q: "Why does filing matter if my employer already deducted tax?",
        a: "Filing is what places you on the Active Taxpayers List — the filer status that lowers withholding on banking, vehicle and property transactions. Employer deduction alone does not create that status; the submitted return and acknowledgement slip do.",
      },
    ],
    related: ["fbr-atl-filer-check", "smeda-sme-registration", "competition-commission-pakistan-complaint"],
    keywords: "FBR IRIS iris.fbr.gov.pk income tax return filing 114 wealth statement ATL filer Tax Asaan",
    sources: [
      { label: "FBR IRIS portal", href: "https://iris.fbr.gov.pk/" },
      { label: "Federal Board of Revenue", href: "https://www.fbr.gov.pk/" },
      { label: "Tax Asaan on Google Play (publisher: PRAL)", href: "https://play.google.com/store/apps/details?id=com.pral.fbr_varification_system" },
    ],
  }),
  page({
    slug: "pta-sim-check-cnic",
    name: "PTA SIM Check on CNIC — 668 & cnic.sims.pk",
    shortName: "PTA SIM Check",
    dept: "Pakistan Telecommunication Authority (PTA)",
    category: "verification",
    officialUrl: "https://cnic.sims.pk/",
    officialLabel: "cnic.sims.pk",
    blurb:
      "See how many SIMs are registered on your CNIC through PTA's SIM Information System at cnic.sims.pk or by SMS to 668, and disown any you do not recognise.",
    title: "PTA SIM Check on CNIC — 668 & cnic.sims.pk",
    description:
      "Check SIMs registered against your CNIC free at cnic.sims.pk or by SMS to 668. Read the operator-wise count and disown unknown SIMs through the operator.",
    h1: "PTA SIM Check — How Many SIMs Are Registered on Your CNIC?",
    ctaLabel: "Open the PTA SIM Information System",
    ctaNote:
      "You are leaving PakPortalOnline for cnic.sims.pk, the SIM Information System named by PTA. Type the address yourself and never enter your CNIC on lookalike sites.",
    quickFacts: [
      { label: "Online check", value: "cnic.sims.pk — CNIC number plus verification box, no account" },
      { label: "SMS check", value: "13-digit CNIC, no dashes, sent to 668" },
      { label: "Result shows", value: "Count of SIMs per mobile operator, not the numbers themselves" },
      { label: "Unknown SIM", value: "Disown it at that operator's service centre with original CNIC" },
      { label: "SIM limit", value: "Not settled in current PTA pages checked; no limit is stated here" },
    ],
    intro: [
      "A SIM issued against your CNIC is legally your SIM, whoever is holding the phone. The Pakistan Telecommunication Authority therefore runs a SIM Information System that tells you, free, how many SIMs are registered in your name with each mobile operator. Checking takes a minute, and December 2026 PTA messaging urged every user to validate their SIMs and remove any they do not recognise, warning that misuse of a SIM on your CNIC can land at your door.",
      "Two official routes exist and only two: the website cnic.sims.pk and an SMS to 668. Both return counts by operator rather than the actual numbers, which is enough to spot a problem — three SIMs on a network where you use one — while keeping your numbers private from anyone who merely knows your CNIC.",
    ],
    sections: [
      [
        "Checking online at cnic.sims.pk",
        "Type cnic.sims.pk into your browser yourself instead of tapping a link in a message, stay on the CNIC tab, enter your thirteen-digit number without dashes, complete the verification box and press Submit. The result lists the total SIMs against that CNIC split by operator. Overseas Pakistanis can use a NICOP or POC number, and foreign nationals have a separate Foreign ID tab. The check needs no account and no payment; a site asking for either, or for bank details, is harvesting identity data under PTA's name. If your browser shows a security warning for the address you typed, stop and retype it rather than clicking through to enter your CNIC.",
      ],
      [
        "Checking by SMS to 668 without internet",
        "From any mobile phone, text your CNIC number as thirteen digits with no dashes or spaces to 668. The reply breaks the count down by network, the same information the website shows, and it works on a basic handset with no data connection. Send the message yourself from your own phone and read the reply against the SIMs you and your family actually use — including old data SIMs in a drawer, a tracker SIM in a vehicle, or a number taken for a relative years ago. Forgotten legitimate SIMs are common; the point of the exercise is that every count should be explainable by you.",
      ],
      [
        "When the count is higher than your real SIMs",
        "An unexplained SIM is not fixed on the PTA website, because the system only reports counts. The operator holding the extra SIM is the one who can identify and block it: visit that company's customer service centre or authorised franchise with your original CNIC, state that a SIM on your CNIC was issued without your knowledge or consent, and complete the biometric verification they require to disown it. Keep any reference or receipt they issue. If the franchise refuses or stalls, escalate to PTA through its complaint channels with that reference, rather than paying a shop to 'remove' the SIM for you.",
      ],
      [
        "How extra SIMs get onto a CNIC",
        "PTA awareness material warns that gangs obtain thumb impressions by posing as registration for welfare payments, memberships or free gifts, then use the biometric consent to issue SIMs. The defence is boring and effective: give fingerprints only at a known operator outlet or government office for a purpose you initiated, and never press your thumb to a device because a stranger at your door says a payment depends on it. Checking 668 after any biometric interaction you did not fully understand is a sensible habit, as is checking before lending your CNIC copy for any paperwork.",
      ],
      [
        "What this system will never tell you",
        "There is no legal public tool that reveals who owns someone else's number, lists the numbers registered on a CNIC, or traces a caller's identity for a fee. Sites and apps promising those services are either scams or selling stolen data, and entering your CNIC into them adds your identity to their stock. The official system answers one question about your own CNIC — how many SIMs, on which networks — and the operator's service centre answers the follow-up in person. Anything beyond that belongs to law enforcement through legal process, not to a website with a payment button.",
      ],
    ],
    stepsEn: [
      "Open cnic.sims.pk by typing the address yourself, or start an SMS to 668.",
      "Enter your 13-digit CNIC number without dashes and complete the verification step.",
      "Read the operator-wise SIM count and compare it with SIMs you actually use.",
      "For an unknown SIM, visit that operator's service centre with your original CNIC and disown it with biometric verification.",
      "Keep the operator reference; escalate to PTA's complaint channels if the operator does not act.",
    ],
    inputs: [
      "13-digit CNIC number (or NICOP/POC; foreign nationals use the Foreign ID tab)",
      "Original CNIC for disowning a SIM at an operator service centre",
    ],
    warnings: [
      "The per-CNIC SIM limit could not be settled from current PTA pages checked in December 2026, so no limit figure is stated here — confirm on pta.gov.pk.",
      "Only 668 and cnic.sims.pk are the official checks. A service promising the actual numbers, or another person's identity, is not PTA.",
      "Never give a thumb impression to an unknown person offering welfare registration or gifts; that consent can be used to issue SIMs on your CNIC.",
    ],
    faqs: [
      { q: "How do I check SIMs registered on my CNIC?", a: "Enter your CNIC at cnic.sims.pk, or SMS the 13-digit number without dashes to 668. Both show the count per operator." },
      { q: "Does the check show the mobile numbers?", a: "No. It shows how many SIMs each operator holds against your CNIC, not the numbers themselves." },
      { q: "I found a SIM I do not recognise. What now?", a: "Visit that operator's service centre with your original CNIC, say the SIM was issued without your consent, and disown it through biometric verification." },
      { q: "Can I check someone else's SIMs?", a: "No. The system reports only the count against a CNIC, and no official public service identifies another person's number." },
      { q: "Is the check free?", a: "The website check is free and needs no account. The SMS route uses an ordinary text message to 668." },
      {
        q: "Why should I check how many SIMs are on my CNIC?",
        a: "A SIM issued against your CNIC is legally your SIM, whoever holds the phone. PTA's December 2026 messaging urged users to validate their SIMs and remove any they do not recognise, which the free count at cnic.sims.pk or by SMS to 668 makes possible.",
      },
      {
        q: "Where do I disown an unknown SIM registered on my CNIC?",
        a: "At that operator's service centre, with your original CNIC, through biometric verification. Keep the operator reference, and escalate to PTA's complaint channels if the operator does not act.",
      },
      {
        q: "Which identity numbers work in the PTA SIM check?",
        a: "A 13-digit CNIC without dashes is the standard input; NICOP and POC holders are also covered, and foreign nationals use the Foreign ID tab. The result shows the count per operator, never the numbers themselves.",
      },
    ],
    related: ["pta-dirbs-imei-check", "nadra-pak-identity-cnic", "fia-complaint-online"],
    keywords: "PTA SIM check CNIC 668 cnic.sims.pk SIM information system disown SIM Pakistan",
    sources: [
      { label: "PTA SIM Information System", href: "https://cnic.sims.pk/" },
      { label: "Pakistan Telecommunication Authority", href: "https://www.pta.gov.pk/" },
    ],
  }),
  page({
    slug: "fbise-result-check",
    name: "FBISE Result Check — Federal Board",
    shortName: "FBISE Result",
    dept: "Federal Board of Intermediate and Secondary Education (FBISE), Islamabad",
    category: "boards",
    officialUrl: "https://fbise.edu.pk/",
    officialLabel: "fbise.edu.pk",
    indexVerified: true,
    blurb:
      "Check FBISE SSC and HSSC results by roll number or name on the Federal Board portal, by SMS to 5050, or from the official gazette at fbise.edu.pk.",
    title: "FBISE Result Check by Roll Number — fbise.edu.pk",
    description:
      "FBISE result guide: check SSC and HSSC marks by roll number or name on the board portal, by SMS FB roll number to 5050, and in the official gazette.",
    h1: "FBISE Result Check — Roll Number, Name Search, SMS and Gazette",
    ctaLabel: "Open the FBISE website",
    ctaNote:
      "You are leaving PakPortalOnline for fbise.edu.pk. Results are free on the board's own portal; never pay a site that mirrors them.",
    quickFacts: [
      { label: "Official website", value: "fbise.edu.pk" },
      { label: "Result portal", value: "portal.fbise.edu.pk — search by roll number or student name" },
      { label: "SMS method", value: "FB, a space, then roll number, sent to 5050" },
      { label: "Sessions", value: "First annual and second annual (supplementary) SSC and HSSC" },
      { label: "Online result", value: "Provisional; the result card through your institution is the final record" },
    ],
    intro: [
      "The Federal Board of Intermediate and Secondary Education, Islamabad, examines SSC and HSSC candidates from federal institutions, cantonments, and affiliated schools across Pakistan and abroad. When a result is declared, the board publishes it through its own channels at fbise.edu.pk — a result portal searchable by roll number or name, an SMS service, and a gazette — and every other website showing the same marks is copying one of those.",
      "Knowing which session you sat matters as much as the roll number. First annual and second annual results are separate declarations with separate searches, and a student who checks the wrong session will find either nothing or last season's marks. This guide walks through each official route and what to do when the portal is overwhelmed on declaration morning.",
    ],
    sections: [
      [
        "Checking by roll number on the board portal",
        "Open fbise.edu.pk and follow the Results section to the board's result portal, choose your class — SSC Part I, SSC Part II, HSSC Part I or HSSC Part II — select the correct session, and enter the roll number exactly as printed on your roll number slip. That slip number is the board's examination number for the session, not your school roll number, and confusing the two is the commonest reason a search returns nothing. Subject-wise marks and pass status appear on screen; save or print the page for your own record, while remembering it is provisional until the official result card reaches you through your institution.",
      ],
      [
        "Searching by name when the slip is lost",
        "The same portal offers a student-name search for candidates who no longer have the slip. Enter the name as registered with the board — the spelling on your registration, which may differ from everyday usage — together with the class and session. Common names return multiple candidates, so confirm identity against father's name, institution or date details shown before celebrating or despairing over a stranger's marks. Once you recover the roll number from the name search, run the roll-number search as well and keep both printouts; colleges and later board correspondence will ask for the roll number, not the search you used.",
      ],
      [
        "Getting the result by SMS on 5050",
        "When the website crawls under declaration-day load, the board's SMS service works on any phone: type FB, leave one space, type your roll number, and send it to 5050. The reply carries your result by text message without needing internet access. Send the message only after the announced declaration time — before it, the service has nothing to return — and double-check the roll number digits, because the system answers the number it receives, not the one you meant. A screenshot of an SMS is useful for family news but is not a document any institution will accept in place of the result card.",
      ],
      [
        "The gazette: the whole result in one PDF",
        "FBISE also publishes the result gazette, a PDF listing candidates roll-number-wise, which institutions use to verify an entire class at once. Download it from fbise.edu.pk, open it, and search within the document for the roll number. The gazette suits situations the portal handles badly: a school confirming forty students, a candidate whose name search is ambiguous, or a disputed mark that needs checking against the board's published record rather than a single-result screen. It is a large file, so download it on a stable connection and keep the copy that matches your session and year.",
      ],
      [
        "After the result: cards, rechecking and next admissions",
        "The online result is provisional information; the result card or certificate issued through your institution is the final record that colleges, universities and employers rely on, so collect it and check every name spelling and subject entry before leaving the office. If a mark looks wrong, the board's rechecking process — applied for within the notified window and fee through the board's prescribed route — is the only remedy; no agent can adjust marks outside it. For students moving to the next class or to university admissions, note that institutions set their own deadlines against the board's declaration, and a provisional printout is usually accepted for application while the card is awaited, provided you produce the card when asked.",
      ],
    ],
    stepsEn: [
      "Open fbise.edu.pk and go to the Results section for the board result portal.",
      "Select your class (SSC/HSSC part) and the correct session, first or second annual.",
      "Enter your roll number exactly as printed on the slip, or use the name search if the slip is lost.",
      "Alternatively, SMS FB, a space and your roll number to 5050.",
      "Save the provisional result, then collect the official result card from your institution.",
    ],
    inputs: [
      "Board roll number from your roll number slip, or registered student name",
      "Class and session (for example SSC Part II, second annual)",
      "A mobile phone for the 5050 SMS route",
    ],
    warnings: [
      "Result dates and rechecking fees are notified per session and are not stated here; confirm them on fbise.edu.pk rather than trusting forwarded posts.",
      "The online and SMS results are provisional. Only the result card issued through your institution is the final document.",
      "Results are free on the board's own channels; a site charging to reveal FBISE marks is copying public data.",
    ],
    faqs: [
      { q: "How do I check my FBISE result online?", a: "Use the result portal linked from fbise.edu.pk, choose class and session, and enter your roll number exactly as printed on the slip." },
      { q: "I lost my roll number slip. Can I still check?", a: "Yes. The portal's name search finds your record by registered name, class and session; confirm the details before relying on the marks shown." },
      { q: "How does the SMS result work?", a: "Type FB, a space, then your roll number, and send it to 5050 after the result is declared." },
      { q: "What is the second annual examination?", a: "It is the supplementary session, declared separately from the first annual result, with its own search and gazette." },
      { q: "Is the online result official?", a: "It is provisional. The result card issued through your institution is the final record." },
      {
        q: "Where else can I see the FBISE result besides the portal?",
        a: "The board also publishes an official gazette at fbise.edu.pk and runs an SMS service — FB, a space, then your roll number to 5050. Results are free on the board's own channels; a site charging to reveal marks is copying public data.",
      },
      {
        q: "Why is the online FBISE result called provisional?",
        a: "The portal and SMS results are an early view of the declared result. The final record is the result card issued through your institution, so keep the provisional copy for reference but rely on the card for admissions and records.",
      },
      {
        q: "Which session should I select when checking my result?",
        a: "The session you actually sat — first annual or second annual (supplementary) — together with your class, SSC or HSSC part. Each session is declared separately with its own search and gazette, so the wrong session returns nothing.",
      },
    ],
    related: ["ibcc-attestation-equivalence", "nts-result-roll-number-slip", "hec-degree-attestation"],
    keywords: "FBISE result fbise.edu.pk roll number SSC HSSC Federal Board gazette 5050",
    sources: [
      { label: "Federal Board of Intermediate and Secondary Education", href: "https://fbise.edu.pk/" },
    ],
  }),
  page({
    slug: "ibcc-attestation-equivalence",
    name: "IBCC Attestation & Equivalence",
    shortName: "IBCC",
    dept: "Inter Boards Coordination Commission (IBCC)",
    category: "boards",
    officialUrl: "https://ibcc.edu.pk/",
    officialLabel: "ibcc.edu.pk",
    blurb:
      "Attest matric and intermediate certificates or get O/A Level equivalence through IBCC at ibcc.edu.pk — board verification first, then the online portal.",
    title: "IBCC Attestation & Equivalence — ibcc.edu.pk Guide",
    description:
      "IBCC guide: attest SSC/HSSC certificates after board verification, apply on the IBCC portal, and get equivalence for O/A Levels and foreign qualifications.",
    h1: "IBCC Attestation and Equivalence — Board Verification First, Then IBCC",
    ctaLabel: "Open the IBCC website",
    ctaNote:
      "You are leaving PakPortalOnline for ibcc.edu.pk. Start with verification from your issuing board; IBCC attests only after the board confirms the document.",
    quickFacts: [
      { label: "Official website", value: "ibcc.edu.pk" },
      { label: "Attests", value: "SSC, HSSC, diploma certificates and mark sheets from recognised boards" },
      { label: "Equivalence", value: "Foreign and O/A Level qualifications up to HSSC level" },
      { label: "First step", value: "Verification by the issuing board, sent to IBCC online" },
      { label: "Degrees", value: "Bachelor's and above belong to HEC, not IBCC" },
    ],
    intro: [
      "The Inter Boards Coordination Commission is the body that makes a Pakistani school or college certificate believable outside the board that issued it. Embassies, foreign universities and employers ask for IBCC attestation of matric and intermediate documents, and students who studied under O and A Levels or another foreign system need IBCC equivalence to place their qualification on the Pakistani SSC and HSSC scale.",
      "Two different services hide behind one acronym, and mixing them up wastes weeks. Attestation confirms that a board-issued document is genuine. Equivalence judges what a foreign qualification is worth in Pakistani terms. Both start online through IBCC's portals, and attestation has a precondition many applicants discover too late: your own board must verify the document first.",
    ],
    sections: [
      [
        "Attestation begins at your issuing board, not at IBCC",
        "IBCC attests a certificate only after the board that issued it has verified the record, and that verification now reaches IBCC online through the board's system or the IBCC attestation portal — sealed-envelope verifications are no longer the accepted route. So the sequence is: apply to your BISE, technical board or recognised madaris board for verification for IBCC attestation, confirm the verification is available online, and only then complete the IBCC application. Applicants who book IBCC first and chase the board afterwards watch their appointment pass with nothing to attest. IBCC also attests school-leaving certificates for classes 1 to 8 through the same online application route.",
      ],
      [
        "Applying on the IBCC portal and choosing submission mode",
        "The attestation application is completed online, with the form printout, original certificate or mark sheet, a copy for IBCC's record and CNIC copies of student and father among the documents IBCC lists. Submission modes described by IBCC include appointment, courier and an express service, and an online e-attestation route where documents are uploaded, the fee is paid through 1Bill using the PSID shown, and the issued certificate is downloaded after approval. Which mode suits you depends on distance from an IBCC office and how urgently an embassy deadline presses; the portal's current options on the day you apply are the authority, because modes and offices are adjusted administratively.",
      ],
      [
        "Equivalence for O/A Levels and foreign qualifications",
        "Equivalence is for qualifications earned outside the Pakistani board system — O and A Levels, or a school certificate from another country — that must be recognised as equal to SSC or HSSC for admission, employment or attestation. IBCC assesses the foreign qualification against its criteria and issues an equivalence certificate; foreign documents are attested only after equivalence exists, with a copy of the equivalence certificate attached. An IBCC equivalence certificate itself can be attested without separate board verification, since IBCC issued it. Expect the process to examine the awarding institution's recognition and your transcripts, so incomplete foreign paperwork is the usual cause of delay.",
      ],
      [
        "What IBCC will not attest",
        "IBCC does not attest documents issued by private educational institutions; it attests certificates from recognised boards of intermediate and secondary education, boards of technical education and recognised religious education boards within Pakistan. Bachelor's, master's and higher degrees are outside its remit entirely — degree attestation and equivalence belong to the Higher Education Commission, and arriving at IBCC with a university degree only costs a journey. A document found fake during verification ends the application and can carry consequences beyond refusal, which is why buying a 'board certificate' from an agent is the most expensive shortcut in this entire system.",
      ],
      [
        "Verifying an attestation and planning your timeline",
        "IBCC attestations carry a QR code that anyone — an embassy officer, an employer, a university — can scan or check through IBCC's verification facility to confirm the attestation is genuine, which removes the old cycle of re-verification letters. Build your timeline backwards from the deadline that matters: board verification first, then IBCC processing, then courier return if you chose that mode, with slack for a document query. Fee figures for attestation and equivalence are revised and differ between the physical and e-attestation routes, so this guide states none; the amount generated inside your own application is the one to pay, through the official payment channel shown, never to a person outside the office.",
      ],
    ],
    stepsEn: [
      "Apply to your issuing board for verification of the document for IBCC attestation.",
      "Confirm the board verification is available to IBCC online.",
      "Complete the application on the IBCC attestation portal and choose appointment, courier, express or e-attestation as offered.",
      "Pay the fee generated in your application through the official channel shown, such as 1Bill PSID.",
      "Submit originals as your mode requires, or download the e-attestation certificate after approval.",
    ],
    inputs: [
      "Original certificate, diploma or mark sheet plus one copy for IBCC record",
      "Board verification sent online to IBCC",
      "Printout of the portal application form for physical submission modes",
      "Photocopies of student's and father's CNIC",
      "For equivalence: foreign transcripts and proof of the awarding institution's recognition",
    ],
    warnings: [
      "Attestation and equivalence fees differ by route and are revised; figures in circulation conflict, so none is stated here — pay only the amount generated inside your IBCC application.",
      "IBCC attests only after your issuing board verifies the document online; booking IBCC before board verification wastes the appointment.",
      "Degrees belong to HEC. IBCC covers school and intermediate level documents and equivalence up to HSSC.",
    ],
    faqs: [
      { q: "What does IBCC attest?", a: "Matric (SSC) and intermediate (HSSC) certificates, diplomas and mark sheets issued by recognised Pakistani boards, plus school-leaving certificates for classes 1 to 8." },
      { q: "What must I do before applying to IBCC?", a: "Get the document verified by your issuing board, with the verification sent to IBCC online. IBCC attests only after that confirmation." },
      { q: "I did O and A Levels. What do I need?", a: "An IBCC equivalence certificate placing your qualification at SSC or HSSC level; attestation of the foreign documents follows after equivalence." },
      { q: "Does IBCC attest university degrees?", a: "No. Bachelor's and higher degrees are attested by the Higher Education Commission." },
      { q: "How can an embassy verify my attestation?", a: "IBCC attestations carry a QR code verifiable through IBCC's online verification facility." },
      {
        q: "Where do I apply for IBCC attestation?",
        a: "On the IBCC attestation portal reached from ibcc.edu.pk, after your issuing board has verified the document and sent that verification to IBCC online. You then choose appointment, courier, express or e-attestation as offered in the application.",
      },
      {
        q: "Why must the board verify my certificate before IBCC attests it?",
        a: "IBCC attests only after the issuing board confirms the document online, so booking IBCC first wastes the appointment. The board verification is the proof IBCC relies on for SSC, HSSC, diploma certificates and mark sheets.",
      },
      {
        q: "Which documents do I need for IBCC equivalence of a foreign qualification?",
        a: "Foreign transcripts and proof of the awarding institution's recognition, alongside the usual originals and CNIC copies the application asks for. Equivalence places foreign and O/A Level qualifications up to HSSC level; degrees belong to HEC.",
      },
    ],
    related: ["fbise-result-check", "hec-degree-attestation", "nts-result-roll-number-slip"],
    keywords: "IBCC attestation equivalence ibcc.edu.pk matric intermediate O Level A Level board verification",
    sources: [
      { label: "Inter Boards Coordination Commission", href: "https://ibcc.edu.pk/" },
      { label: "IBCC attestation FAQs", href: "https://ibcc.edu.pk/faqs/attestation-faqs/" },
    ],
  }),
  page({
    slug: "nts-result-roll-number-slip",
    name: "NTS Result & Roll Number Slip",
    shortName: "NTS",
    dept: "National Testing Service (NTS), Pakistan",
    category: "jobs",
    officialUrl: "https://www.nts.org.pk/",
    officialLabel: "nts.org.pk",
    indexVerified: true,
    blurb:
      "Download NTS roll number slips and check NAT, GAT and recruitment test results at nts.org.pk and the candidate portal portal.nts.org.pk.",
    title: "NTS Result & Roll Number Slip — nts.org.pk",
    description:
      "NTS guide: register on portal.nts.org.pk, download your e-roll number slip, and check NAT, GAT and job test results by roll number or CNIC.",
    h1: "NTS — Roll Number Slips, NAT and GAT Results, Recruitment Tests",
    ctaLabel: "Open the NTS website",
    ctaNote:
      "You are leaving PakPortalOnline for nts.org.pk. Register, pay and download slips only through NTS's own portal; result cards are free there.",
    quickFacts: [
      { label: "Official website", value: "nts.org.pk" },
      { label: "Candidate portal", value: "portal.nts.org.pk — registration, slips and result cards" },
      { label: "Main tests", value: "NAT for undergraduate admission, GAT for MS/MPhil, plus recruitment tests" },
      { label: "Result search", value: "By roll number or CNIC on the project result page" },
      { label: "Fees", value: "Per test, shown on the portal; no fee figure is stated here" },
    ],
    intro: [
      "The National Testing Service runs standardised tests that universities and employers across Pakistan rely on: NAT for undergraduate admissions, GAT General for MS and MPhil entry, subject tests, and recruitment screening for government and private organisations. Almost everything a candidate touches — registration, fee slip, roll number slip, result card — happens through nts.org.pk and its candidate portal.",
      "Because each test is a separate project with its own schedule, the skill is reading your project's page rather than general advice. Registration closing dates, slip issue dates and result dates are announced per sitting, and a date from a previous session forwarded on social media is worse than no date at all.",
    ],
    sections: [
      [
        "Registering for a test on the candidate portal",
        "Registration happens online through the NTS portal for the specific test or recruitment project you are entering. You create the application with your personal and academic details exactly as they appear on your CNIC and certificates, choose the test centre city offered, and generate the fee deposit slip from the portal itself. Pay through the channel the slip specifies — bank or 1Bill routes as printed — and keep the paid evidence until your application shows as confirmed. A deposit slip obtained from a shop, an agent or a forwarded file is not a payment; only the slip generated inside your own portal application connects money to your name.",
      ],
      [
        "Downloading and checking the e-roll number slip",
        "Roll number slips are issued electronically on the schedule announced for your sitting, downloadable from nts.org.pk or the candidate portal, with an SMS alert to the registered mobile as a courtesy rather than a guarantee. The moment the slip appears, read it like an examiner: your name spelling, CNIC number, test centre, reporting time and the documents you must bring. Errors are correctable through NTS before the test and almost never at the gate, where staff admit candidates against the printed slip and original CNIC. Print the slip in advance; test centres do not owe you a printer on the morning your phone battery dies.",
      ],
      [
        "Checking NAT and GAT results and result cards",
        "When a result is announced, it is listed on the NTS results page and inside the candidate portal, where you sign in with your registration details or search the project result page by roll number or CNIC, completing the captcha shown. Download the result card and keep copies for every university application, because admission offices ask for the card, not a screenshot of a search result. NAT and GAT scores carry a validity period stated by NTS for the test — commonly one year — so a good score should be planned against admission cycles rather than discovered expired. If the result link is absent on the announced morning, wait and recheck the official page later that day instead of trusting forwarded screenshots.",
      ],
      [
        "Recruitment tests: provisional results and merit lists",
        "For job screening, NTS publishes the test result — sometimes a provisional result first, especially for computer-based tests — while the final merit list, interview schedule and appointment belong to the hiring organisation. Passing the NTS stage therefore means you are in the employer's process, not that you hold the job. Read the project advertisement for what the test decides: shortlisting ratio, typing or skill components, and document verification stages. Candidates who treat a provisional result as final, or who miss the employer's separate call for documents because they only watched the NTS page, lose seats they had effectively won.",
      ],
      [
        "Fraud patterns around NTS tests",
        "NTS results and result cards are free on its own website, and the service does not sell seats, leaked papers, guaranteed scores or marks increases. Offers arriving by message or through a shop — pay to change a result, pay for the paper in advance, pay for a slip you missed — are frauds that also harvest CNIC copies. Enter your CNIC only on nts.org.pk and its portal, keep your portal password to yourself, and verify any surprising announcement against the project page before acting on it. A genuine NTS communication never needs your banking PIN or a one-time code.",
      ],
    ],
    stepsEn: [
      "Open your test or recruitment project page at nts.org.pk and note its exact schedule.",
      "Register through portal.nts.org.pk and generate the fee slip inside your application.",
      "Pay through the channel printed on the slip and keep the paid evidence.",
      "Download the e-roll number slip when issued and verify name, CNIC, centre and reporting time.",
      "After the test, check the result by roll number or CNIC and download your result card.",
    ],
    inputs: [
      "CNIC and academic details exactly as on certificates",
      "Registered mobile number and email for portal account and alerts",
      "Fee payment through the slip generated in your own application",
      "Printed roll number slip and original CNIC on test day",
    ],
    warnings: [
      "Test fees and schedules differ per project and sitting; no fee or date is stated here — read your project's page on nts.org.pk.",
      "Result cards are free on the NTS website. Anyone charging to reveal or improve a result is running a fraud.",
      "A provisional recruitment result is not a merit list; the hiring organisation controls interviews and appointment.",
    ],
    faqs: [
      { q: "Where do I download my NTS roll number slip?", a: "From nts.org.pk or the candidate portal at portal.nts.org.pk, from the issue date announced for your sitting." },
      { q: "How do I check my NTS result?", a: "Open the results section at nts.org.pk, select your test, and search by roll number or CNIC, or sign in to the candidate portal and download the result card." },
      { q: "What are NAT and GAT for?", a: "NAT supports undergraduate admissions and GAT General supports MS and MPhil admissions at participating universities." },
      { q: "How long is my score valid?", a: "Validity is stated by NTS for each test, commonly one year for NAT and GAT; confirm on your project page before planning admissions." },
      { q: "I passed an NTS recruitment test. Am I hired?", a: "Not yet. NTS publishes the test result; the employer issues the merit list, interview calls and appointments." },
      {
        q: "Can I check my NTS result with my CNIC instead of roll number?",
        a: "Yes — the project result page at nts.org.pk searches by roll number or CNIC, and the candidate portal at portal.nts.org.pk holds your result card after you sign in. Result cards are free on the NTS website.",
      },
      {
        q: "Why is an NTS recruitment result not a job offer?",
        a: "NTS runs the screening test and publishes a provisional result; the hiring organisation controls the merit list, interviews and appointment. Passing the test puts you in the employer's process, it does not appoint you.",
      },
      {
        q: "Which details should I verify on my NTS roll number slip?",
        a: "Your name, CNIC, test centre and reporting time, checked as soon as the e-slip is issued on portal.nts.org.pk. Carry the printed slip and original CNIC on test day.",
      },
    ],
    related: ["fbise-result-check", "ibcc-attestation-equivalence", "hec-degree-attestation"],
    keywords: "NTS result roll number slip nts.org.pk NAT GAT portal.nts.org.pk candidate portal",
    sources: [
      { label: "National Testing Service", href: "https://www.nts.org.pk/" },
      { label: "NTS candidate portal", href: "https://portal.nts.org.pk/" },
    ],
  }),
  page({
    slug: "fia-complaint-online",
    name: "FIA Complaint Online — and Where Cybercrime Goes Now",
    shortName: "FIA Complaint",
    dept: "Federal Investigation Agency (FIA)",
    category: "complaints",
    officialUrl: "https://complaint.fia.gov.pk/",
    officialLabel: "complaint.fia.gov.pk",
    indexVerified: true,
    blurb:
      "File an FIA complaint at complaint.fia.gov.pk for federal offences, and learn why cybercrime and online fraud now go to NCCIA instead.",
    title: "FIA Complaint Online — complaint.fia.gov.pk",
    description:
      "FIA online complaint guide: what complaint.fia.gov.pk accepts, evidence to attach, tracking your reference, and the NCCIA route for cybercrime.",
    h1: "FIA Complaint Online — Federal Offences, and the Cybercrime Change",
    ctaLabel: "Open the FIA complaint portal",
    ctaNote:
      "You are leaving PakPortalOnline for complaint.fia.gov.pk. For scam calls, hacked accounts and online fraud, the responsible agency is now NCCIA, as explained below.",
    quickFacts: [
      { label: "FIA complaint portal", value: "complaint.fia.gov.pk — report and track complaints" },
      { label: "FIA scope", value: "Federal offences such as corruption, trafficking, immigration and financial crime" },
      { label: "Cybercrime now", value: "National Cyber Crime Investigation Agency (NCCIA), since the 2025 PECA amendment" },
      { label: "Cost", value: "Filing a complaint is free; keep your reference number" },
      { label: "Evidence", value: "Screenshots, receipts, dates, numbers and documents attached to the form" },
    ],
    intro: [
      "The Federal Investigation Agency investigates federal offences — corruption by public servants, human trafficking and smuggling, immigration offences, bank and corporate fraud among them — and its public complaint portal at complaint.fia.gov.pk lets citizens report such matters in writing and track the complaint with a reference number.",
      "One major change catches most people out. Cybercrime — scam calls, fake messages, hacked WhatsApp accounts, online blackmail and internet fraud — no longer belongs to the FIA. The Prevention of Electronic Crimes (Amendment) Act 2025 created the National Cyber Crime Investigation Agency and transferred the FIA's cybercrime work to it. Filing a cybercrime report on the FIA form today sends it to the wrong agency, so this guide separates the two routes clearly.",
    ],
    sections: [
      [
        "What the FIA complaint form actually accepts",
        "The portal's report form asks who you are, where the offence happened and which crime type it falls under, from a defined list covering matters such as corruption, trafficking, passport and immigration fraud and financial offences. Notably, cybercrime and online fraud are not on that list, which is the clearest sign on the form itself that those cases moved. Choosing the closest wrong category to force a cybercrime report through does not redirect it; it buries it. Read the category list honestly: if your matter is a federal offence within FIA's mandate, the portal is the right door; if it happened through a phone, account or website, it almost certainly belongs to NCCIA.",
      ],
      [
        "Writing a complaint an investigator can use",
        "State facts in order: what happened, on which dates, in which city, who was involved, and what money or documents changed hands. The form takes your name, CNIC, phone and postal address, with email optional, and allows attachments where the form provides for them. Attach evidence rather than describing it — receipts, letters, screenshots showing numbers and timestamps, and any reference numbers from banks or offices. Keep originals safe and upload copies. Vague complaints about 'fraud in my area' cannot be acted on; a dated account with named persons and documents gives an enquiry officer something to verify, summon and record.",
      ],
      [
        "Tracking, feedback and what happens after submission",
        "On submission the portal issues a reference; note it exactly and use the check-status facility on the same portal to follow the complaint, rather than filing duplicates that split the record. Information given is treated as confidential and used for official processing. A complaint begins an enquiry, not a guaranteed prosecution: the agency verifies facts, may call you for a statement and documents, and decides whether a case is made out. Respond to official calls and letters promptly, and keep your contact number unchanged while the matter is live, because a missed verification call reads as a complainant who has lost interest.",
      ],
      [
        "Cybercrime and online fraud: the NCCIA route",
        "If you were cheated through a call, SMS, WhatsApp message, fake website or hacked account, report it to the National Cyber Crime Investigation Agency, the body created by the 2025 amendment to the Prevention of Electronic Crimes Act, which absorbed the FIA Cyber Crime Wing's cases and staff. Preserve evidence first — screenshots with visible numbers, dates and times, transaction receipts, and the exact wording of threats or promises — and do not delete the conversation in embarrassment or anger. For money just transferred in a banking fraud, call your bank immediately to attempt a freeze before anything else; minutes matter more than forms. Then file through NCCIA's official complaint channels as listed on its website, and keep that reference separate from any FIA reference you may also hold for a related federal offence.",
      ],
      [
        "Protecting yourself while reporting",
        "Filing is free, and no official needs your banking PIN, card number or one-time code to register a complaint. People posing as FIA or NCCIA officers call victims of a first fraud to run a second one, asking for 'verification' payments or codes; hang up and contact the agency through its published channels yourself. Type complaint.fia.gov.pk into your browser rather than following links in messages, and never pay a shop or agent to submit a form you can submit free. If a matter involves immediate danger to life, that is a police emergency first and a portal complaint afterwards.",
      ],
    ],
    stepsEn: [
      "Decide the agency first: federal offences to FIA, cybercrime and online fraud to NCCIA.",
      "For FIA matters, open complaint.fia.gov.pk and choose Report a Complaint.",
      "Enter your details, the city of the offence and the correct crime category.",
      "Describe the facts with dates and attach evidence copies.",
      "Submit, save the reference number, and track status on the same portal.",
    ],
    inputs: [
      "Name, CNIC, phone number and postal address",
      "City where the offence occurred and the correct crime category",
      "Dated account of facts with names, amounts and reference numbers",
      "Evidence copies: receipts, letters, screenshots with numbers and timestamps",
    ],
    warnings: [
      "Cybercrime moved from FIA to NCCIA under the 2025 PECA amendment; the FIA form's category list does not include online fraud, so do not force it through there.",
      "Helpline numbers in older guides conflict after the agency change and are not stated here; use the contact channels published on fia.gov.pk and the NCCIA website.",
      "No officer needs your PIN or one-time code to register a complaint, and filing is free.",
    ],
    faqs: [
      { q: "Where do I file an FIA complaint online?", a: "At complaint.fia.gov.pk, using Report a Complaint, then track it with the reference number through Check Complaint Status." },
      { q: "Does FIA still handle cybercrime?", a: "No. Since the 2025 PECA amendment, cybercrime and online fraud belong to the National Cyber Crime Investigation Agency (NCCIA)." },
      { q: "What evidence should I attach?", a: "Copies of receipts, letters and screenshots showing numbers, dates and amounts, with a clear dated account of what happened." },
      { q: "Does filing a complaint cost anything?", a: "No. Filing is free; anyone charging to submit the form for you is not acting for the agency." },
      { q: "I just transferred money to a scammer. What first?", a: "Call your bank immediately to attempt a freeze, preserve all messages and receipts, then report the cybercrime to NCCIA." },
      {
        q: "How do I decide between FIA and NCCIA for my complaint?",
        a: "Federal offences such as corruption, human trafficking, immigration offences and bank or corporate fraud go to FIA at complaint.fia.gov.pk. Cybercrime and online fraud go to the National Cyber Crime Investigation Agency (NCCIA) since the 2025 PECA amendment — the FIA form's categories do not include online fraud.",
      },
      {
        q: "Can I track an FIA complaint after submitting it?",
        a: "Yes — save the reference number issued at submission and use Check Complaint Status on complaint.fia.gov.pk. Filing is free, and no officer needs your PIN or one-time code to register the complaint.",
      },
      {
        q: "Why are FIA helpline numbers not listed here?",
        a: "Helpline numbers in older guides conflict after the cybercrime move to NCCIA, so none is quoted. Use the contact channels published on fia.gov.pk and the NCCIA website instead of a forwarded number.",
      },
    ],
    related: ["pta-sim-check-cnic", "pakistan-citizen-portal", "pemra-complaint-tv-channel"],
    keywords: "FIA complaint online complaint.fia.gov.pk cybercrime NCCIA report fraud Pakistan",
    sources: [
      { label: "FIA public complaint portal", href: "https://complaint.fia.gov.pk/" },
      { label: "Federal Investigation Agency", href: "https://www.fia.gov.pk/" },
    ],
  }),
  page({
    slug: "nha-m-tag-registration",
    name: "NHA M-Tag Registration & Motorway Toll",
    shortName: "NHA M-Tag",
    dept: "National Highway Authority (NHA)",
    category: "transport",
    officialUrl: "https://nha.gov.pk/",
    officialLabel: "nha.gov.pk",
    indexVerified: true,
    blurb:
      "Get an M-Tag for cashless motorway tolls: registration at toll plaza booths with CNIC and vehicle documents, recharge, balance and NHA toll rates.",
    title: "NHA M-Tag Registration — Motorway Toll Guide",
    description:
      "M-Tag guide: register at motorway toll booths with CNIC and vehicle registration, keep balance topped up, and check official NHA toll rates at nha.gov.pk.",
    h1: "NHA M-Tag — Registration, Recharge and Motorway Tolls",
    ctaLabel: "Open the National Highway Authority website",
    ctaNote:
      "You are leaving PakPortalOnline for nha.gov.pk. Toll rates are notified by NHA and change; the plaza board and NHA's toll pages are the authority.",
    quickFacts: [
      { label: "What it is", value: "RFID sticker on the windscreen; toll deducted from prepaid balance" },
      { label: "Where to get it", value: "Customer service booths at motorway toll plazas and service areas" },
      { label: "Bring", value: "Original CNIC, vehicle registration book or card, and the vehicle itself" },
      { label: "Operator", value: "One Network with the National Highway Authority" },
      { label: "Fees and surcharges", value: "Figures conflict across reports; confirm at the booth and on nha.gov.pk" },
    ],
    intro: [
      "The M-Tag is the prepaid RFID sticker that pays your motorway toll as you pass the plaza, read automatically and deducted from a balance linked to your vehicle. The National Highway Authority has made it the normal way to travel Pakistan's motorways, with dedicated lanes replacing the cash stop, and registration points at toll plazas and service areas across the network.",
      "Because the tag is physically fixed to the vehicle, registration is an in-person job even where an account can be started in an app. This guide covers what to bring, how balance and recharge work, and how to treat the toll and surcharge figures that circulate online — several of which contradict each other.",
    ],
    sections: [
      [
        "Registering at a toll plaza booth",
        "Drive the vehicle itself to an M-Tag customer service booth at a major toll plaza or service area, carrying your original CNIC and the vehicle's registration book or smart card. Staff record your name, contact number, CNIC, vehicle registration number and model, take the tag payment and initial balance, and fix the sticker inside the front windscreen on the spot. Registration is quick when documents are ready and the vehicle is present; it cannot be completed for a car sitting at home while you queue with its papers. After issuance, check that the registration number recorded matches your number plate exactly, because every future deduction and dispute keys off that entry.",
      ],
      [
        "Balance, recharge and reading your deductions",
        "The tag spends from a prepaid balance, so the discipline is keeping enough loaded for the journey plus the return. Top-ups are available at M-Tag booths and through supported banking apps and mobile wallets, and the One Network app — the operator working with NHA — shows balance, toll deductions and travel history for the linked tag. Recharge before a long motorway run rather than at the plaza with a queue behind you, and keep the recharge confirmation until the balance reflects it. If a deduction looks wrong, the travel history entry with plaza, date and time is the evidence to raise with the operator, not a memory of the journey.",
      ],
      [
        "Toll rates: notified, revised and worth checking",
        "Motorway tolls are set by NHA notification by route and vehicle class — cars, wagons, buses, trucks and articulated vehicles each pay their own rate — and they are revised from time to time. Rate tables copied onto travel sites age quickly and currently disagree with each other for the same routes, so this guide prints no toll table. Before a long trip, check the current rates through NHA's toll information at nha.gov.pk, and treat the plaza display at entry and exit as the final word for that journey. Budgeting with last year's screenshot is how a balance runs dry two plazas from home.",
      ],
      [
        "Travelling without a tag or with low balance",
        "Vehicles without an M-Tag, or with too little balance for the toll, have faced surcharge arrangements on top of the normal toll under NHA policy, and the exact percentage and its current legal status have been reported inconsistently, including court proceedings. Rather than repeat a figure that may already be stayed or revised, this guide gives the practical rule: keep a working tag with sufficient balance and the surcharge question never arises. If you are charged an amount you dispute at a plaza, pay to clear the lane, keep the receipt, and raise it through the operator and NHA channels with the receipt details.",
      ],
      [
        "Selling the vehicle, replacing a windscreen, fixing errors",
        "An M-Tag belongs to the vehicle registration it was issued against, so selling the car, replacing a cracked windscreen or transferring ownership all require the tag record to be updated or a new tag issued at a booth; a sticker peeled off and moved by hand usually stops reading. If the reader fails to detect your tag, staff will process you manually, but repeated failures mean the sticker or its placement needs attention at a service point. Likewise, a changed mobile number should be updated on the account, or balance alerts and deduction messages keep going to a stranger. Small account hygiene prevents most plaza arguments.",
      ],
    ],
    stepsEn: [
      "Take the vehicle, your original CNIC and the vehicle registration book or card to an M-Tag booth at a toll plaza or service area.",
      "Give your name, contact number and vehicle details for the registration record.",
      "Pay for the tag and initial balance, and have staff fix the sticker inside the windscreen.",
      "Verify the recorded registration number matches your plate before leaving.",
      "Recharge through booths or supported banking and wallet apps, and monitor deductions in the One Network app.",
    ],
    inputs: [
      "Original CNIC",
      "Vehicle registration book or smart card",
      "The vehicle itself, for sticker fitting",
      "Mobile number for the tag account and alerts",
    ],
    warnings: [
      "Tag fees, minimum balances, toll rates and surcharge percentages conflict across current reports, so none is stated here — confirm at the booth and on nha.gov.pk.",
      "The tag must be fitted to the vehicle at registration; a purely online M-Tag with no booth visit is not how issuance works.",
      "Keep the receipt for any disputed plaza charge; disputes are settled from records, not recollection.",
    ],
    faqs: [
      { q: "Where do I get an M-Tag?", a: "At customer service booths at motorway toll plazas and service areas. Bring the vehicle, your original CNIC and the vehicle registration documents." },
      { q: "Can I register fully online?", a: "An account may be started in an app, but the RFID sticker is fitted to the vehicle in person at a booth." },
      { q: "How do I recharge my M-Tag?", a: "At M-Tag booths and through supported banking apps and mobile wallets; balance and deductions are visible in the One Network app." },
      { q: "What are the current motorway toll rates?", a: "Rates are notified by NHA by route and vehicle class and revised periodically. Check nha.gov.pk and the plaza board rather than copied tables." },
      { q: "What happens if my balance is too low?", a: "Surcharge arrangements have applied to untagged or low-balance vehicles and their status has been disputed; keep sufficient balance loaded to avoid the issue entirely." },
      {
        q: "Why must the vehicle be present for M-Tag registration?",
        a: "The M-Tag is an RFID sticker fitted inside the windscreen at registration, linked to that vehicle's record and prepaid balance. A purely online M-Tag with no booth visit is not how issuance works, so bring the vehicle itself.",
      },
      {
        q: "Which documents do I bring to an M-Tag booth?",
        a: "Your original CNIC, the vehicle registration book or smart card, the vehicle, and a mobile number for the tag account and alerts. Before leaving, verify the recorded registration number matches your plate.",
      },
      {
        q: "Why are M-Tag fees and toll rates not quoted here?",
        a: "Tag fees, minimum balances, toll rates and surcharge percentages conflict across current reports, so confirm them at the booth and on nha.gov.pk. Keep the receipt for any disputed plaza charge — disputes are settled from records.",
      },
    ],
    related: ["cda-islamabad-complaint-building-control", "ndma-disaster-alerts", "pakistan-citizen-portal"],
    keywords: "NHA M-Tag registration motorway toll nha.gov.pk One Network recharge balance",
    sources: [
      { label: "National Highway Authority", href: "https://nha.gov.pk/" },
    ],
  }),
  page({
    slug: "wapda-dams-hydropower",
    name: "WAPDA — Dams, Hydropower & Water Projects",
    shortName: "WAPDA",
    dept: "Water and Power Development Authority (WAPDA)",
    category: "utilities",
    officialUrl: "https://www.wapda.gov.pk/",
    officialLabel: "wapda.gov.pk",
    indexVerified: true,
    blurb:
      "What WAPDA does today — dams, hydropower and water projects at wapda.gov.pk — and why your electricity bill and complaints belong to your DISCO, not WAPDA.",
    title: "WAPDA Dams & Hydropower — wapda.gov.pk Guide",
    description:
      "WAPDA explained: Tarbela, Mangla and new dam projects, hydel generation, tenders and jobs at wapda.gov.pk, and where electricity bill complaints really go.",
    h1: "WAPDA — Dams and Hydropower, and Why It Does Not Send Your Bill",
    ctaLabel: "Open the WAPDA website",
    ctaNote:
      "You are leaving PakPortalOnline for wapda.gov.pk. For a bill, meter or supply complaint, contact your distribution company instead, as explained below.",
    quickFacts: [
      { label: "Full name", value: "Pakistan Water and Power Development Authority" },
      { label: "Established", value: "February 1958 by Act of Parliament; headquarters WAPDA House, Lahore" },
      { label: "Today's role", value: "Water storage, dams and hydropower generation" },
      { label: "Landmark dams", value: "Tarbela and Mangla, with new projects including Diamer Basha, Mohmand and Dasu" },
      { label: "Your electricity bill", value: "Issued by your DISCO, not WAPDA" },
    ],
    intro: [
      "WAPDA, the Water and Power Development Authority, is one of Pakistan's oldest federal authorities, created in 1958 to develop the country's water and power resources together. It built the great Indus Basin works including Mangla and Tarbela dams, and its name still sits on colonies, hospitals, sports teams and offices in every province.",
      "That history causes a persistent misunderstanding. WAPDA no longer distributes electricity to homes or issues household bills; restructuring separated distribution into the DISCOs, transmission into the national grid company and thermal generation into other entities. WAPDA today is a water and hydropower authority. Knowing that boundary saves a wasted journey when the problem is a meter, a bill or a transformer.",
    ],
    sections: [
      [
        "What WAPDA actually does now",
        "The authority plans, builds and operates water storage and hydropower projects: large dams and reservoirs, hydel power stations feeding electricity into the national grid, irrigation and drainage works, flood control structures and waterlogging and salinity reclamation. Its Water Wing executes dam and canal projects while the Power Wing runs the hydel fleet, with finance and administration supporting both. The electricity its stations generate is sold into the grid and delivered to you by a distribution company, which is why WAPDA's performance shows up in national generation figures rather than on your doorstep.",
      ],
      [
        "The dams: Tarbela, Mangla and the new generation",
        "Tarbela on the Indus and Mangla on the Jhelum remain the twin anchors of Pakistan's water storage and hydropower, expanded over decades with additional generating units. A newer generation of projects — Diamer Basha and Mohmand dams, the Dasu hydropower project and further Tarbela extension works — is under construction to add storage and cheaper hydel electricity. Project status, reservoir levels and generation updates are published through WAPDA's own channels at wapda.gov.pk, and those releases, not social media summaries, are the source to quote for completion timelines, which shift with financing, geology and resettlement realities.",
      ],
      [
        "Why your bill, meter and supply fault are not WAPDA's",
        "Household electricity is distributed by regional companies — LESCO, MEPCO, IESCO, FESCO and their counterparts — which own the meters, feeders, billing systems and complaint desks for their areas, with billing technology run through the Power Information Technology Company. A wrong bill, a faulty meter, a burnt transformer or a new connection is therefore a DISCO matter from first complaint to correction, and WAPDA offices cannot amend a DISCO bill. Tariffs themselves are determined through the regulator NEPRA and government policy, a third separate desk. Directing each problem to its owner is the fastest route through the power sector's alphabet.",
      ],
      [
        "Jobs, tenders and project information on the official site",
        "For citizens, the practical uses of wapda.gov.pk are recruitment notices, tender and procurement announcements, project pages and official press releases. Vacancies are advertised with eligibility, test or interview arrangements and closing dates on the site and in newspapers; applications follow the method each advertisement specifies, and no fee is payable to any individual for a WAPDA job. Contractors watch the tender section for dam, hydropower and consultancy procurements with their submission requirements. In both cases, the advertisement on the official site governs — a forwarded screenshot with a different closing date is a trap for the careless.",
      ],
      [
        "Water releases, floods and reservoir information",
        "During monsoon and high-flow periods, reservoir levels and downstream releases from major dams become public-safety information, coordinated with provincial irrigation departments, the flood forecasting system and disaster management authorities. WAPDA's releases describe storage and discharge at its structures; warnings telling people to move come from district administration and disaster authorities, and weather forecasts come from the Meteorological Department. Reading each source for what it owns — WAPDA for the dam, PMD for the rain, NDMA and PDMA for alerts, district government for evacuation — prevents both panic and complacency when river news dominates the headlines.",
      ],
    ],
    stepsEn: [
      "For dam, hydropower, tender or job information, start at wapda.gov.pk and open the relevant project, tender or careers section.",
      "Read the official advertisement or release in full, including closing dates and eligibility.",
      "For an electricity bill, meter or supply problem, contact your regional DISCO instead of WAPDA.",
      "For tariff questions, look to NEPRA determinations and your DISCO's billing office.",
      "During floods, follow WAPDA releases for reservoir data and NDMA or district administration for safety instructions.",
    ],
    inputs: [
      "For jobs and tenders: documents specified in the official advertisement",
      "For bill problems: your DISCO reference number, taken to the DISCO, not WAPDA",
    ],
    warnings: [
      "WAPDA does not issue household electricity bills and cannot correct one; that is your distribution company's job.",
      "No payment to any individual secures a WAPDA job or tender; follow only the method in the official advertisement.",
      "Dam completion timelines change; quote current WAPDA releases rather than old project boards or forwarded posts.",
    ],
    faqs: [
      { q: "What does WAPDA do today?", a: "It develops and operates water storage, dams and hydropower projects, including Tarbela and Mangla, and builds new projects such as Diamer Basha, Mohmand and Dasu." },
      { q: "Why does my bill not come from WAPDA?", a: "Distribution was separated into regional DISCOs, which own meters, billing and supply complaints. WAPDA generates hydel power into the grid." },
      { q: "Where are WAPDA jobs and tenders announced?", a: "On wapda.gov.pk and in newspaper advertisements, each with its own eligibility, method and closing date." },
      { q: "Who sets electricity tariffs?", a: "Tariffs are determined through NEPRA and government policy, then applied by your DISCO on the bill." },
      { q: "Where do I check reservoir and release information?", a: "WAPDA publishes dam and reservoir updates through its official channels; evacuation and safety instructions come from disaster authorities and district administration. Checking the release for your nearest dam during high-flow weeks, alongside the river forecast, gives a household downstream a clearer picture than either source alone, especially before travelling near rivers." },
      {
        q: "Can WAPDA correct my electricity bill or meter problem?",
        a: "No — WAPDA does not issue household electricity bills and cannot correct one. Meters, billing and supply complaints belong to your regional DISCO; take your DISCO reference number to the DISCO, not to WAPDA.",
      },
      {
        q: "How do I apply for a WAPDA job or tender safely?",
        a: "Start at wapda.gov.pk, open the careers or tender section, and follow the official advertisement's eligibility, method and closing date exactly. No payment to any individual secures a WAPDA job or tender.",
      },
      {
        q: "Which dams is WAPDA building now?",
        a: "Alongside operating Tarbela and Mangla, WAPDA's new projects include Diamer Basha, Mohmand and Dasu. Completion timelines change, so quote current WAPDA releases rather than old project boards or forwarded posts.",
      },
    ],
    related: ["ndma-disaster-alerts", "pakistan-bureau-of-statistics", "pakistan-citizen-portal"],
    keywords: "WAPDA wapda.gov.pk dams Tarbela Mangla hydropower Diamer Basha Mohmand Dasu",
    sources: [
      { label: "Water and Power Development Authority", href: "https://www.wapda.gov.pk/" },
    ],
  }),
  page({
    slug: "ndma-disaster-alerts",
    name: "NDMA Disaster Alerts & Advisories",
    shortName: "NDMA Alerts",
    dept: "National Disaster Management Authority (NDMA)",
    category: "services",
    officialUrl: "https://www.ndma.gov.pk/",
    officialLabel: "ndma.gov.pk",
    blurb:
      "Read NDMA weather advisories and disaster alerts at ndma.gov.pk, understand alert levels, and know which authority to call in a flood, quake or heatwave.",
    title: "NDMA Disaster Alerts & Advisories — ndma.gov.pk",
    description:
      "NDMA guide: dated advisories and alerts at ndma.gov.pk, early warning for floods and heatwaves, the 051-111-157-157 UAN and provincial PDMA roles.",
    h1: "NDMA — Disaster Alerts, Weather Advisories and Early Warning",
    ctaLabel: "Open the NDMA website",
    ctaNote:
      "You are leaving PakPortalOnline for ndma.gov.pk. In an immediate emergency, call your local rescue service first and read advisories afterwards.",
    quickFacts: [
      { label: "Official website", value: "ndma.gov.pk — alerts and advisories sections" },
      { label: "UAN", value: "051-111-157-157, shown on the NDMA website" },
      { label: "Role", value: "Federal coordination of disaster risk reduction, early warning and relief" },
      { label: "Forecasts", value: "Weather itself is forecast by the Pakistan Meteorological Department" },
      { label: "On the ground", value: "Provincial PDMAs, district administration and rescue services act locally" },
    ],
    intro: [
      "The National Disaster Management Authority is the federal body that coordinates Pakistan's disaster risk reduction, early warning and emergency relief. Its public face is the advisory: dated warnings of heavy rain, floods, heatwaves, snowfall, avalanches and other hazards, published at ndma.gov.pk with the areas affected and the actions people should take.",
      "NDMA does not forecast the weather, rescue people from rooftops or run your district's relief camp. The Meteorological Department forecasts, provincial disaster authorities and district administration respond, and rescue services save lives. NDMA's value is the national picture and the warning that reaches you in time — provided you read the current advisory rather than a forwarded screenshot from last season.",
    ],
    sections: [
      [
        "Reading NDMA alerts and advisories properly",
        "The alerts section of ndma.gov.pk lists current warnings by hazard and region with severity wording, while advisories are issued as dated documents carrying the authority's reference and the period they cover. Always check the date first: an advisory for a rain spell that ended last week, recirculated during a new spell, misleads in both directions. Then read the affected districts, the expected timing and the protective actions, which differ sharply between urban flooding, riverine floods, glacial lake outburst risk in the north and heatwave guidance for cities. A genuine advisory is specific; a vague forwarded warning with no date, area or source should be verified on the site before it changes your plans.",
      ],
      [
        "Early warning: who detects what",
        "NDMA's early warning work combines inputs from the Meteorological Department's forecasts, river and flood data, seismic information and provincial reports into national alerts and weekly weather watches. Its technical early warning wing monitors multiple hazards and issues risk-informed guidance to authorities and the public. For a citizen, the practical chain is simple: PMD tells you what the sky will do, NDMA and your PDMA tell you what it means for your district, and district administration tells you if you must move. Following all three during monsoon is not duplication; each link answers a different question.",
      ],
      [
        "Floods, heatwaves, earthquakes: acting on the warning",
        "For flood warnings, move documents, medicines, chargers and valuables above expected water level, avoid crossing flooded roads and nullahs on foot or by vehicle, and follow district instructions on evacuation routes rather than rumours. For heatwaves, the guidance is hydration, shade, checking on elderly neighbours and recognising heatstroke as a medical emergency. For earthquakes, no authority can give a reliable short-term prediction, so preparedness means knowing safe spots, securing heavy furniture and keeping an emergency bag; anyone claiming a predicted date and magnitude is selling fear. In every hazard, the first call for a person in immediate danger is the local rescue service, not a federal switchboard.",
      ],
      [
        "Relief, compensation and the limits of NDMA's role",
        "After a disaster, NDMA coordinates federal support and relief goods to provinces, while assessment of losses, distribution on the ground and compensation processes run through provincial governments and district administration. That division explains why an affected family deals with the district office and PDMA for its case, even when NDMA's name is on the relief convoy. Register losses through the official district process announced for the event, keep CNIC and property documents copied and photographed in advance, and beware intermediaries charging to 'enter' names into relief lists. Genuine registration does not require a fee to a middleman.",
      ],
      [
        "Contacting NDMA and checking an app claim",
        "The NDMA website lists its universal access number 051-111-157-157, a WhatsApp number and an email address for information and coordination, with headquarters on Main Murree Road, Islamabad. Those channels suit reporting hazards and seeking guidance; they do not replace local rescue in an emergency. Regarding mobile apps, this guide makes no recommendation: the disaster alert app found in the store during checking was published under an individual's name rather than the authority's, so until NDMA's own website links an app whose publisher is verifiably the authority, rely on the website advisories and official broadcasts instead of installing a lookalike.",
      ],
    ],
    stepsEn: [
      "Open ndma.gov.pk and go to the alerts or advisories section.",
      "Check the advisory date and the period it covers before acting on it.",
      "Read the affected districts, severity and protective actions for your hazard.",
      "Follow PMD for the forecast, your PDMA and district administration for local instructions.",
      "In immediate danger, call local rescue first; use NDMA's UAN 051-111-157-157 for information and coordination.",
    ],
    inputs: [
      "No account or document is needed to read advisories",
      "For relief registration after a disaster: CNIC and loss documents through the district process",
    ],
    warnings: [
      "Old advisories recirculate during new weather spells; always check the date on ndma.gov.pk before acting.",
      "No app is recommended here because the store listing checked was not published under NDMA's own name; use the official website advisories.",
      "Relief registration through district administration is free; intermediaries charging to add names to lists are exploiting victims.",
    ],
    faqs: [
      { q: "Where does NDMA publish alerts?", a: "In the alerts and advisories sections of ndma.gov.pk, as dated warnings naming the hazard, areas and protective actions." },
      { q: "Does NDMA forecast the weather?", a: "No. The Pakistan Meteorological Department forecasts; NDMA turns hazard information into national alerts and coordination." },
      { q: "What is NDMA's contact number?", a: "The website lists UAN 051-111-157-157, along with a WhatsApp number and email. Local rescue remains the first call in immediate danger." },
      { q: "Who handles relief in my district?", a: "Provincial disaster authorities and district administration assess losses and distribute relief, coordinated and supported federally by NDMA." },
      { q: "Can earthquakes be predicted by NDMA?", a: "No authority can reliably predict an earthquake's date and magnitude. Preparedness, not prediction, is the protection: secure heavy furniture, agree a family meeting point, keep torches and medicines reachable, and teach children the drop, cover and hold response before any tremor tests it." },
      {
        q: "How do I read an NDMA advisory before acting on it?",
        a: "Open the alerts or advisories section at ndma.gov.pk, check the advisory date and the period it covers, then read the affected districts, severity and protective actions for your hazard. Old advisories recirculate during new weather spells.",
      },
      {
        q: "Why does NDMA not forecast the weather itself?",
        a: "Forecasting is the Pakistan Meteorological Department's job; NDMA turns hazard information into national alerts, early-warning coordination and relief support. Follow PMD for the forecast and your PDMA and district administration for local instructions.",
      },
      {
        q: "Which authority should I call first in immediate danger?",
        a: "Local rescue first. NDMA's UAN 051-111-157-157, shown on ndma.gov.pk, is for information and coordination, while provincial PDMAs, district administration and rescue services act on the ground.",
      },
    ],
    related: ["wapda-dams-hydropower", "nha-m-tag-registration", "pakistan-citizen-portal"],
    keywords: "NDMA alerts advisories ndma.gov.pk disaster early warning flood heatwave Pakistan",
    sources: [
      { label: "National Disaster Management Authority", href: "https://www.ndma.gov.pk/" },
      { label: "NDMA alerts", href: "https://www.ndma.gov.pk/alerts" },
    ],
  }),
  page({
    slug: "pakistan-bureau-of-statistics",
    name: "Pakistan Bureau of Statistics — Census, CPI & Data",
    shortName: "PBS Statistics",
    dept: "Pakistan Bureau of Statistics (PBS)",
    category: "services",
    officialUrl: "https://www.pbs.gov.pk/",
    officialLabel: "pbs.gov.pk",
    blurb:
      "Find official inflation, census, population and economic data from the Pakistan Bureau of Statistics at pbs.gov.pk, and read CPI releases correctly.",
    title: "Pakistan Bureau of Statistics — pbs.gov.pk Data",
    description:
      "PBS guide: monthly CPI inflation, SPI and WPI, census and population figures, labour and trade statistics, and how to cite pbs.gov.pk releases.",
    h1: "Pakistan Bureau of Statistics — Inflation, Census and Official Data",
    ctaLabel: "Open the Pakistan Bureau of Statistics website",
    ctaNote:
      "You are leaving PakPortalOnline for pbs.gov.pk. Quote figures from the dated PBS release itself, not from headlines that round or mix them.",
    quickFacts: [
      { label: "Official website", value: "pbs.gov.pk" },
      { label: "Monthly headline", value: "Consumer Price Index (CPI) inflation, national, urban and rural" },
      { label: "Also publishes", value: "SPI, WPI, trade, labour force, population and census data" },
      { label: "Census", value: "Population and housing census conducted by PBS" },
      { label: "Reading rule", value: "Year-on-year, month-on-month and period average are three different numbers" },
    ],
    intro: [
      "The Pakistan Bureau of Statistics is the country's official numbers office. When a headline says inflation rose, exports fell or the population reached a new figure, the underlying release almost always comes from PBS at pbs.gov.pk — monthly price indices, trade statistics, labour force surveys and the population census itself.",
      "Official statistics reward careful reading. A single CPI release contains a year-on-year rate, a month-on-month change and a period average, each answering a different question, and commentary routinely picks whichever suits the argument. This guide explains what PBS publishes, where to find it, and how to quote it without misleading yourself or your readers.",
    ],
    sections: [
      [
        "The monthly CPI release and its three headline numbers",
        "The Consumer Price Index tracks the cost of a fixed basket of goods and services bought by households, priced across urban and rural markets. Each monthly release gives the index level, the month-on-month change against the previous month, the year-on-year inflation rate against the same month last year, and the average inflation for the fiscal year to date. Urban and rural indices are published separately before combining into the national figure, and food, housing, transport and other groups show which prices drove the movement. When quoting inflation, name which of these you mean and for which month; 'inflation is nine percent' without that precision is not a statistic, it is a slogan.",
      ],
      [
        "SPI, WPI and core inflation: related, not interchangeable",
        "PBS also publishes the Sensitive Price Indicator, a weekly measure of essential items weighted toward lower-income households, and the Wholesale Price Index, which tracks prices at the wholesale stage before retail margins. Core inflation, excluding food and energy, is derived to show underlying price pressure and appears in detailed reviews rather than every headline release. Each answers a different question — what the poorest households feel this week, what traders pay, what persistent inflation looks like beneath volatile items — and substituting one for another in an argument is a category error. Check which index a claim uses before comparing it with last month's headline.",
      ],
      [
        "Census and population data",
        "PBS conducts the population and housing census, the count on which constituency delimitation, resource distribution and planning baselines rest, and publishes population estimates and demographic breakdowns between censuses. Census results are released in stages — headline population first, detailed district, age, literacy and housing tables later — so a figure quoted without its table and year may be an estimate, a provisional count or a final result. Students and journalists should cite the census year and the specific PBS table, and treat any population figure circulating without a source release as unverified, however confidently it is repeated.",
      ],
      [
        "Trade, labour and economic surveys",
        "Beyond prices and population, PBS publishes monthly external trade statistics of exports and imports, labour force survey results on employment and unemployment, household income and expenditure data, and sectoral statistics covering agriculture, manufacturing and services. These series feed the national accounts and the Economic Survey, and their reference periods differ — monthly for trade, periodic for labour — so the date attached to a figure is part of the figure. Businesses use the releases for market sizing and wage benchmarking; researchers use the underlying tables and methodology notes, which PBS publishes so that methods can be inspected rather than taken on trust.",
      ],
      [
        "Finding and citing PBS data without errors",
        "Start at pbs.gov.pk, where releases are organised by subject with dated press releases and downloadable tables. Download the release for the month you need rather than relying on a news summary, because summaries round, select and occasionally transpose urban and rural figures. Cite the indicator, reference period, release date and whether the number is year-on-year, month-on-month or an average. If a figure you need is not in the release — a district breakdown, a specific commodity — check the detailed tables before concluding it does not exist, and if it truly is not published, say so instead of estimating it from a different index.",
      ],
    ],
    stepsEn: [
      "Open pbs.gov.pk and choose the subject area: prices, census, trade, labour or other statistics.",
      "Open the dated release for the period you need and download the full tables.",
      "Identify whether your figure is year-on-year, month-on-month or a period average.",
      "Check urban, rural and national values separately before quoting the headline.",
      "Cite the indicator, period and release date whenever you publish the number.",
    ],
    inputs: [
      "No account is needed for public releases and tables",
      "For research use: the specific PBS table and methodology note for your series",
    ],
    warnings: [
      "Inflation figures change monthly; this page states no current rate — read the latest dated release on pbs.gov.pk.",
      "CPI, SPI, WPI and core inflation measure different things and must not be substituted for one another.",
      "Population figures may be estimates, provisional counts or final census results; cite the year and table.",
    ],
    faqs: [
      { q: "Where is official inflation data published?", a: "In the monthly CPI release on pbs.gov.pk, with national, urban and rural indices and group-wise breakdowns." },
      { q: "What is the difference between year-on-year and month-on-month inflation?", a: "Year-on-year compares prices with the same month last year; month-on-month compares with the previous month. A release contains both, plus the fiscal-year average." },
      { q: "Who conducts Pakistan's census?", a: "The Pakistan Bureau of Statistics conducts the population and housing census and publishes its results in stages." },
      { q: "What is the SPI?", a: "The Sensitive Price Indicator is a weekly PBS measure of essential items, weighted toward lower-income households." },
      { q: "How should I cite a PBS figure?", a: "Name the indicator, reference period, release date and whether it is year-on-year, month-on-month or an average. That single habit separates a citable statistic from a number that cannot be checked, and it protects your own argument when the next month's release revises the story." },
      {
        q: "Can I download PBS data without an account?",
        a: "Yes — public releases and tables at pbs.gov.pk need no account. Choose the subject area (prices, census, trade, labour), open the dated release for your period and download the full tables, including the methodology note for research use.",
      },
      {
        q: "Why must CPI, SPI and WPI not be swapped for each other?",
        a: "They measure different baskets: CPI is the monthly consumer inflation headline with national, urban and rural values, SPI is a weekly essential-items measure weighted to lower-income households, and WPI tracks wholesale prices. Quoting one as another misstates the release.",
      },
      {
        q: "Which PBS population figure should I quote?",
        a: "Check whether the number is an estimate, a provisional count or a final census result, and cite the year and table with it. PBS conducts the population and housing census and publishes results in stages, so the stage matters as much as the figure.",
      },
    ],
    related: ["fbr-iris-return-filing", "smeda-sme-registration", "competition-commission-pakistan-complaint"],
    keywords: "Pakistan Bureau of Statistics pbs.gov.pk CPI inflation census population SPI WPI",
    sources: [
      { label: "Pakistan Bureau of Statistics", href: "https://www.pbs.gov.pk/" },
    ],
  }),
  page({
    slug: "supreme-court-cause-list",
    name: "Supreme Court Cause List & Case Status",
    shortName: "Supreme Court",
    dept: "Supreme Court of Pakistan",
    category: "verification",
    officialUrl: "https://www.supremecourt.gov.pk/",
    officialLabel: "supremecourt.gov.pk",
    indexVerified: true,
    blurb:
      "Check Supreme Court of Pakistan cause lists and case status by registry, case type, number and year through the court's official online services.",
    title: "Supreme Court Cause List & Case Status Online",
    description:
      "Supreme Court guide: weekly and supplementary cause lists, online case status by registry and case number, judgment search and hearing preparation.",
    h1: "Supreme Court of Pakistan — Cause Lists and Online Case Status",
    ctaLabel: "Open the Supreme Court website",
    ctaNote:
      "You are leaving PakPortalOnline for the Supreme Court's official website. This guide is general information, not legal advice; confirm dates with the court or your counsel.",
    quickFacts: [
      { label: "Official website", value: "supremecourt.gov.pk (services also under scp.gov.pk)" },
      { label: "Registries", value: "Islamabad principal seat, Lahore, Karachi, Peshawar and Quetta" },
      { label: "Cause lists", value: "Weekly final lists plus supplementary lists during the week" },
      { label: "Case status search", value: "Case type, number, year and registry; advanced search by party" },
      { label: "Hearing dates", value: "Treat dates beyond the current week as provisional" },
    ],
    intro: [
      "The Supreme Court of Pakistan sits at its principal seat in Islamabad and at branch registries in Lahore, Karachi, Peshawar and Quetta, and it publishes its working information online: cause lists showing which cases are fixed before which bench, case status search, and judgments. For litigants and lawyers, these services answer the two questions that matter — where does my case stand, and is it fixed for hearing?",
      "The two tools answer different questions and must be used together. Case status tells you the stage of a case; the cause list tells you the date. A case can be perfectly registered and still have no hearing fixed, and a hearing can be added by supplementary list after the weekly list is published. Checking only one is how parties miss dates.",
    ],
    sections: [
      [
        "How cause lists are organised",
        "A final cause list covers a working week, registry by registry and bench by bench, listing cases in order with their numbers, titles and counsel. Supplementary lists then add or adjust cases for particular days as benches and urgent matters require, and proposed lists indicate cases that may be fixed in coming weeks. Download the final list for your registry, search the document for your case number, and then check every supplementary list dated after it. Rechecking on the evening before a hearing is professional habit, not paranoia: benches change, cases are adjourned by order, and a list printed on Monday may not describe Thursday.",
      ],
      [
        "Searching case status by number, party or diary",
        "The online case information service asks for the case type — civil petition for leave to appeal, civil appeal, criminal matters and the court's other categories — together with the case number, year and registry. If you do not know the number, advanced search options allow searching by party name and other particulars, though common names return long lists that need narrowing by year and registry. The result shows the case stage, hearing history and orders, which together tell you whether the matter awaits fixation, stands adjourned, or has been decided. Keep your diary number from filing safe; it is the key that resolves confusion when numbers and titles resemble another case.",
      ],
      [
        "Judgments and orders: reading what the court decided",
        "Judgment search filters by judge, party, keyword, case type, number and year, and distinguishes reported judgments from unreported orders. For your own case, the order sheet from each hearing is the authoritative record of what happened — adjourned, dismissed, allowed, or fixed for a date — and it governs over any summary by either side. Certified copies are obtained through the court's copying process for use before other forums. When citing a judgment, cite it as the court published it, with its citation where assigned, rather than from a headnote on a private website that may compress the reasoning inaccurately.",
      ],
      [
        "Registries and the constitutional-cases change",
        "Choose the registry where your case was filed; searching Islamabad for a Lahore registry case returns nothing and proves nothing. A structural change also matters: following the 27th Constitutional Amendment in November 2025, constitutional matters moved to the newly created Federal Constitutional Court, and a large number of cases were transferred there. If a constitutional case you are tracking no longer appears in Supreme Court services, check the Federal Constitutional Court's own case information and cause lists before assuming it was disposed of. Your counsel and the filing registry can confirm where a transferred case now sits.",
      ],
      [
        "Preparing for a hearing date you found online",
        "A cause list entry gives the bench, courtroom sequence and serial position, but cases are called in order and adjournments, part-heard matters and bench availability move the day. Parties should coordinate with counsel on attendance, documents and any compliance due before the hearing, and confirm the listing again the evening before through the updated lists. Hearing dates shown beyond the current week should be treated as provisional planning information, not fixtures to book travel around without confirmation. Nothing on a private website overrides the court's own list and orders; where they differ, the court record wins.",
      ],
    ],
    stepsEn: [
      "Open the Supreme Court website and choose Online Case Information or Cause Lists.",
      "Select the registry where the case was filed: Islamabad, Lahore, Karachi, Peshawar or Quetta.",
      "Search case status by case type, number and year, or use advanced search by party name.",
      "Download the weekly final cause list for your registry and search it for your case number.",
      "Check supplementary lists and recheck the evening before any hearing date.",
    ],
    inputs: [
      "Case type, number and year, or diary number from filing",
      "Registry where the case was filed",
      "Party names for advanced search when the number is unknown",
    ],
    warnings: [
      "Hearing dates beyond the current week are provisional; confirm through the latest cause lists and your counsel.",
      "Constitutional cases moved to the Federal Constitutional Court after the 27th Amendment; a missing case may have transferred rather than ended.",
      "This page is general information about court services, not legal advice for any case.",
    ],
    faqs: [
      { q: "Where do I see the Supreme Court cause list?", a: "On the court's official website, organised by registry, with weekly final lists and supplementary lists added during the week." },
      { q: "How do I check my case status?", a: "Use Online Case Information with the case type, number, year and registry, or advanced search by party name." },
      { q: "My case is registered but has no date. Why?", a: "Registration and fixation are separate stages. The case status shows the stage; only the cause list shows a hearing date once fixed." },
      { q: "Why did my constitutional case disappear from the lists?", a: "Constitutional matters transferred to the Federal Constitutional Court after the 27th Amendment in November 2025; check that court's services." },
      { q: "Are future hearing dates final?", a: "Dates beyond the current week are provisional. Recheck the final and supplementary lists before travelling." },
      {
        q: "What do I need to search Supreme Court case status?",
        a: "The case type, number and year plus the registry where it was filed — Islamabad, Lahore, Karachi, Peshawar or Quetta. If the number is unknown, advanced search by party name is the alternative route on the court's website.",
      },
      {
        q: "Can I rely on a Supreme Court hearing date next month?",
        a: "Treat dates beyond the current week as provisional. Download the weekly final cause list for your registry, check supplementary lists during the week, and recheck the evening before any hearing date before travelling.",
      },
      {
        q: "Which list shows whether my case is actually fixed for hearing?",
        a: "The cause list, not the case status. Registration and fixation are separate stages: status shows where the case stands, while the weekly final and supplementary cause lists show a hearing date once the case is fixed before a bench.",
      },
    ],
    related: ["islamabad-high-court-case-status", "ecp-voter-check-8300", "pakistan-citizen-portal"],
    keywords: "Supreme Court Pakistan cause list case status supremecourt.gov.pk scp.gov.pk registry judgment",
    sources: [
      { label: "Supreme Court of Pakistan", href: "https://www.supremecourt.gov.pk/" },
      { label: "Supreme Court services (scp.gov.pk)", href: "https://scp.gov.pk/" },
    ],
  }),
  page({
    slug: "islamabad-high-court-case-status",
    name: "Islamabad High Court Case Status & Cause List",
    shortName: "Islamabad High Court",
    dept: "Islamabad High Court (IHC)",
    category: "verification",
    officialUrl: "https://mis.ihc.gov.pk/",
    officialLabel: "mis.ihc.gov.pk",
    blurb:
      "Search Islamabad High Court cases and daily cause lists on the court's MIS portal at mis.ihc.gov.pk by case number, title, parties or diary number.",
    title: "Islamabad High Court Case Status — mis.ihc.gov.pk",
    description:
      "IHC guide: case search and cause lists on mis.ihc.gov.pk, regular and supplementary lists, order abbreviations, copy status and district court searches.",
    h1: "Islamabad High Court — Case Search, Cause Lists and Copy Status",
    ctaLabel: "Open the IHC MIS portal",
    ctaNote:
      "You are leaving PakPortalOnline for mis.ihc.gov.pk, the Islamabad High Court's case information system. Confirm important dates with the court branch or your counsel.",
    quickFacts: [
      { label: "Case portal", value: "mis.ihc.gov.pk — case search, cause lists, copy status" },
      { label: "Search by", value: "Case number, case title, FIR number, parties or diary number" },
      { label: "Also covers", value: "Islamabad district courts East and West, special courts and tribunals" },
      { label: "Cause lists", value: "Regular, supplementary, urgent and lawyer-wise categories" },
      { label: "Dates", value: "Only the current week's hearing dates are confirmed" },
    ],
    intro: [
      "The Islamabad High Court publishes its case information through a management information system at mis.ihc.gov.pk, where litigants and lawyers search cases, read the daily cause list and check the status of certified copy applications. The same system also covers Islamabad's district courts and special courts, making it the single starting point for court information in the capital.",
      "The portal is genuinely useful and still only a window on the court record. Hearing dates beyond the current week are provisional, short order abbreviations need decoding, and a missing entry is a reason to contact the concerned branch — not proof that a case does not exist. This guide explains how to search well and read what comes back.",
    ],
    sections: [
      [
        "Searching a case on the MIS portal",
        "Open mis.ihc.gov.pk, select the court — Islamabad High Court, District Court East, District Court West, or special courts and tribunals — and choose your search type: case number, case title, FIR number, case parties or diary number. Only the case number field is required when searching by number, and the number field takes digits, so enter the number itself and confirm type and year in the results. A successful search shows case category, number and year, bench, title, institution date, last hearing and next hearing. If party-name searching returns near matches, narrow by year and compare titles carefully; Islamabad litigation reuses common names heavily.",
      ],
      [
        "Reading the daily cause list",
        "The cause list is published through the same system in categories: the regular list for the day's fixed cases, supplementary and urgent lists for additions, and a lawyer-wise view arranging the day by counsel. Select the court, the category and the hearing date, then find your case by number or scroll the bench list. Colour conventions on the portal distinguish old cases, civil miscellaneous matters and connected cases, which helps when several matters travel together. Lists are usually published the working day before and can be revised, so a list downloaded early in the week is a plan; the list on the morning of the hearing is the fixture.",
      ],
      [
        "Decoding short orders: adj, dnp, W/O and L/O",
        "Case histories use abbreviations that baffle first-time readers. Adj means adjourned to another date, dnp means dismissed for non-prosecution, W/O means wait for order, and L/O means left over — not reached during the day's sitting. These entries summarise the order sheet; the signed order itself, uploaded to the system or obtained as a certified copy, is the authoritative text. A dnp entry deserves immediate attention from counsel, because restoration has its own procedure and time limits, while an adjournment entry should be read with the next date and any compliance directed before it.",
      ],
      [
        "Certified copies and copy status",
        "A party who needs an official copy of an order or judgment applies to the copying branch against a receipt stating the delivery date and charges, and the copy status facility on the website shows where that application stands. Certified copies are what other courts, departments and banks accept; a printout of the portal screen is information, not a certified record. Apply early when a copy is needed for an appeal limitation period or a departmental deadline, because copying queues do not bend for urgency discovered late. Keep the receipt number safe — it is the key to the status search and to collecting the copy.",
      ],
      [
        "When the portal and reality disagree",
        "The court itself notes that website information is for guidance and that missing or incorrect data should be taken to the concerned case branch, with an information desk and kiosk at the court for litigants. Use that route when a case you filed does not appear, a date contradicts the order sheet, or a party name is misspelled in the system. Take the diary number, filing receipt and last order with you. Advocates additionally use lawyer-case listings tied to their registration to see their matters together, but the individual case record remains the source of truth for every hearing.",
      ],
    ],
    stepsEn: [
      "Open mis.ihc.gov.pk and select Islamabad High Court or the relevant district or special court.",
      "Search by case number, title, FIR number, parties or diary number.",
      "Read the case stage, bench, last hearing and next hearing from the result.",
      "Open the cause list category for your hearing date and confirm your case and serial position.",
      "Recheck the list on the hearing morning; contact the case branch if data is missing or wrong.",
    ],
    inputs: [
      "Case number (digits), or case title, party names, FIR or diary number",
      "Court selection: IHC, district court East or West, or special court",
      "Copy application receipt number for certified copy status",
    ],
    warnings: [
      "Hearing dates beyond the current week are provisional and may change; confirm before travelling.",
      "Portal data is guidance; the court record and signed order govern where they differ.",
      "This page explains court services in general and is not legal advice for any case.",
    ],
    faqs: [
      { q: "Where do I check an Islamabad High Court case?", a: "On mis.ihc.gov.pk: select Islamabad High Court and search by case number, title, FIR number, parties or diary number." },
      { q: "How do I see today's cause list?", a: "Open the cause list section on the MIS portal, choose the court and category — regular, supplementary, urgent or lawyer-wise — and the hearing date." },
      { q: "What do adj, dnp, W/O and L/O mean?", a: "Adjourned, dismissed for non-prosecution, wait for order, and left over respectively. The signed order remains the authoritative record." },
      { q: "Can I search district court cases on the same portal?", a: "Yes. The system also covers Islamabad district courts East and West and special courts and tribunals." },
      { q: "How do I track a certified copy application?", a: "Use the copy status facility on the IHC website with your copying branch receipt number." },
      {
        q: "Why might my IHC hearing date change after I see it online?",
        a: "Only the current week's hearing dates are confirmed; dates beyond that are provisional and may change. Recheck the cause list on the hearing morning and confirm your case and serial position before travelling.",
      },
      {
        q: "Which courts does mis.ihc.gov.pk cover besides the High Court?",
        a: "The same MIS portal covers Islamabad district courts East and West, special courts and tribunals, so select the right court before searching by case number, title, FIR number, parties or diary number.",
      },
      {
        q: "What should I do if my case data on the IHC portal looks wrong?",
        a: "Portal data is guidance — the court record and signed order govern where they differ. Recheck the list, then contact the case branch if data is missing or wrong rather than acting on the portal entry alone.",
      },
    ],
    related: ["supreme-court-cause-list", "cda-islamabad-complaint-building-control", "pakistan-citizen-portal"],
    keywords: "Islamabad High Court case status cause list mis.ihc.gov.pk IHC diary number copy status",
    sources: [
      { label: "Islamabad High Court MIS portal", href: "https://mis.ihc.gov.pk/" },
      { label: "Islamabad High Court", href: "https://ihc.gov.pk/" },
    ],
  }),
  page({
    slug: "cda-islamabad-complaint-building-control",
    name: "CDA Islamabad — Complaints & Building Control",
    shortName: "CDA Islamabad",
    dept: "Capital Development Authority (CDA)",
    category: "complaints",
    officialUrl: "https://www.cda.gov.pk/",
    officialLabel: "cda.gov.pk",
    indexVerified: true,
    blurb:
      "File and track CDA complaints at complaints.cda.gov.pk, verify building approvals in Islamabad, and understand CDA versus MCI responsibilities.",
    title: "CDA Islamabad Complaint & Building Approval Guide",
    description:
      "CDA guide: online complaint system at complaints.cda.gov.pk, building plan approval and illegal construction reporting, and verifying a project's status.",
    h1: "CDA Islamabad — Online Complaints and Building Control",
    ctaLabel: "Open the CDA website",
    ctaNote:
      "You are leaving PakPortalOnline for cda.gov.pk. Complaints are filed through CDA's complaint management system linked from its official site.",
    quickFacts: [
      { label: "Official website", value: "cda.gov.pk" },
      { label: "Complaint system", value: "complaints.cda.gov.pk — account with CNIC, photos, tracking" },
      { label: "Building control", value: "Construction in ICT needs prior CDA approval under its regulations" },
      { label: "Verify before buying", value: "Check approval status of any building or project with CDA" },
      { label: "City services", value: "Many municipal services now sit with Metropolitan Corporation Islamabad" },
    ],
    intro: [
      "The Capital Development Authority plans, develops and regulates Islamabad under the CDA Ordinance 1960: sector development, estate management, building control, environment and major infrastructure. For residents, its most-used faces are the complaint system for civic problems and the building control directorate that approves — or stops — construction across the capital territory.",
      "Islamabad's governance split confuses complainants. Many day-to-day municipal services now run through the Metropolitan Corporation Islamabad, while CDA retains planning, land and regulatory functions, and CDA's grievance handling covers complaints about both. Filing through the official system with a precise location and photographs gets a complaint routed to the right directorate without you needing to know the organogram.",
    ],
    sections: [
      [
        "Filing a complaint through CDA's online system",
        "CDA's Complaint Management System at complaints.cda.gov.pk works through an account created with your full name, CNIC or passport number, gender, email, mobile number and a password. Once signed in, describe the problem with its exact location — sector, street, house or landmark — say since when it has existed, attach clear photographs and choose the category that fits. The system routes the complaint to the responsible directorate, updates you as it moves, and lets you reopen it if the closure does not match reality on the ground. A complaint with a precise location and dated photographs is actionable; 'water problem in my sector' is not.",
      ],
      [
        "What belongs in the complaint system, and what does not",
        "Broken streetlights, sanitation failures, encroachments, damaged roads and footpaths, water supply issues and illegal construction reports suit the online system, which creates a record and a status you can check. Emergencies do not: fire, a road crash or a person in danger belongs to rescue services immediately, not to a web form. Billing disputes need the bill and the relevant revenue office rather than a general complaint, though attaching the document helps any route. The system shows no fee for complaining, and anyone asking for money to speed up a repair or close a complaint is not following CDA's process.",
      ],
      [
        "Building approval: the rule every Islamabad builder must know",
        "Construction, alteration, renovation or occupancy within Islamabad Capital Territory — including Zones I, II, IV and V — requires prior approval from CDA under the CDA Ordinance, the ICT Zoning Regulations and the Building Control Regulations, as CDA's public notices repeatedly caution. Building first and seeking approval later exposes owners to enforcement, sealing and demolition proceedings, and regularisation is neither automatic nor guaranteed. Approved building plans, completion and occupancy requirements exist so that structures are safe, setbacks and land use are respected, and buyers inherit a legal building rather than a dispute. Engage a licensed architect or engineer who knows current CDA regulations, and submit through the prescribed channel before breaking ground.",
      ],
      [
        "Verifying a plot, building or housing project before investing",
        "CDA advises the public to verify the approval status of any building, plot or project within ICT limits with its building and housing control directorate before investing, precisely because unauthorised schemes and unapproved floors are marketed with convincing brochures. Ask the seller for the approval letter and layout plan status, then confirm them with CDA rather than accepting photocopies at face value. For private housing schemes, layout plan approval and the no-objection certificate are the milestones that separate a legal scheme from a file-selling operation. Money paid into an unapproved project is recoverable, if at all, through years of litigation; verification costs an afternoon.",
      ],
      [
        "Estate matters and one-window facilitation",
        "Plot allotment, transfer, possession and related estate work runs through CDA's estate management and one-window facilitation arrangements, where cases are registered and file movement is tracked. Transactions increasingly use biometric verification and electronic payment channels to reduce impersonation and cash handling. For any estate matter, work from the allotment letter and the authority's current requirements, appear personally where biometrics are required, and never hand original documents to an intermediary who promises to 'get the file moved'. The file moves through the system; the person who can truly expedite it is the officer whose desk it is on, reached through the facilitation centre.",
      ],
    ],
    stepsEn: [
      "Open complaints.cda.gov.pk and create an account with your name, CNIC, email and mobile number.",
      "Describe the problem with exact location and duration, attach photographs and choose the category.",
      "Submit and keep the complaint reference; follow status updates on your account.",
      "Reopen the complaint with fresh photographs if it is closed without the problem being fixed.",
      "For building matters, verify approval status with CDA building control before constructing or buying.",
    ],
    inputs: [
      "Name, CNIC or passport number, email and mobile for the complaint account",
      "Exact location of the problem and clear photographs",
      "For building verification: plot or project details and any approval letter the seller provides",
    ],
    warnings: [
      "Construction without prior CDA approval in ICT is illegal under CDA's regulations and risks enforcement; verify approval before building or buying.",
      "The complaint system is not for emergencies; call rescue services for fire, crashes or danger to life.",
      "No fee is charged to file a CDA complaint; payment demands to expedite repairs or closures are not CDA process.",
    ],
    faqs: [
      { q: "How do I complain to CDA online?", a: "Create an account at complaints.cda.gov.pk with your CNIC details, describe the problem with exact location and photographs, choose a category and submit." },
      { q: "Can I track my CDA complaint?", a: "Yes. The system shows status on your account and updates you as the complaint moves; you can reopen it if closure does not match the ground." },
      { q: "Do I need CDA approval to build in Islamabad?", a: "Yes. Construction, alteration or occupancy in ICT requires prior CDA approval under the CDA Ordinance and building control regulations." },
      { q: "How do I check if a housing project is approved?", a: "Ask for its layout plan approval and NOC, then verify the status directly with CDA's building and housing control directorate before investing." },
      { q: "What is the difference between CDA and MCI?", a: "CDA handles planning, land, building control and major development; Metropolitan Corporation Islamabad runs many municipal services. CDA grievance handling covers complaints about both." },
      {
        q: "Where do I file a CDA complaint, and what does it cost?",
        a: "At complaints.cda.gov.pk, after creating an account with your name, CNIC, email and mobile number. No fee is charged to file; a payment demand to expedite repairs or closure is not CDA process.",
      },
      {
        q: "Why verify CDA building approval before buying in Islamabad?",
        a: "Construction, alteration or occupancy in ICT without prior CDA approval is illegal under CDA's regulations and risks enforcement. Ask for the layout plan approval and NOC, then verify status with CDA building control before building or investing.",
      },
      {
        q: "Which body handles municipal services — CDA or MCI?",
        a: "Many municipal services now sit with Metropolitan Corporation Islamabad, while CDA handles planning, land, building control and major development under the CDA Ordinance 1960. CDA's complaint system covers grievances about both.",
      },
    ],
    related: ["islamabad-high-court-case-status", "nha-m-tag-registration", "pakistan-citizen-portal"],
    keywords: "CDA Islamabad complaints.cda.gov.pk building control approval illegal construction cda.gov.pk",
    sources: [
      { label: "Capital Development Authority", href: "https://www.cda.gov.pk/" },
      { label: "CDA Complaint Management System", href: "https://complaints.cda.gov.pk/" },
    ],
  }),
  page({
    slug: "drap-medicine-registration-check",
    name: "DRAP — Medicine Registration & Price Check",
    shortName: "DRAP",
    dept: "Drug Regulatory Authority of Pakistan (DRAP)",
    category: "health",
    officialUrl: "https://www.dra.gov.pk/",
    officialLabel: "dra.gov.pk",
    indexVerified: true,
    blurb:
      "Check whether a medicine is registered with DRAP and its legal price through the Registered Drugs and PharmaPrice indexes linked from dra.gov.pk.",
    title: "DRAP Medicine Registration Check — dra.gov.pk",
    description:
      "DRAP guide: search the Registered Drugs Index by brand, generic or registration number, check legal prices, and report fake, defective or short medicines.",
    h1: "DRAP — Checking Medicine Registration, Prices and Reporting Problems",
    ctaLabel: "Open the DRAP website",
    ctaNote:
      "You are leaving PakPortalOnline for dra.gov.pk, the Drug Regulatory Authority's official site. Note the domain: dra.gov.pk, not drap.",
    quickFacts: [
      { label: "Official website", value: "dra.gov.pk" },
      { label: "Registration check", value: "Registered Drugs Index — brand, generic or registration number" },
      { label: "Price check", value: "PharmaPrice Index for legal maximum prices" },
      { label: "Regulates", value: "Drugs, biologicals and medical devices under the DRAP Act 2012" },
      { label: "Index status", value: "Provisional list; a missing record is a reason to ask, not proof of crime" },
    ],
    intro: [
      "The Drug Regulatory Authority of Pakistan, established under the DRAP Act 2012, regulates therapeutic goods: registering medicines and medical devices, licensing manufacturers and importers, monitoring quality and safety, and controlling prices of essential medicines. Its official website is dra.gov.pk — a detail worth stating because lookalike domains trade on the authority's name.",
      "For patients, DRAP's most practical tools are two free searches. The Registered Drugs Index tells you whether a medicine is registered and who holds its registration; the PharmaPrice Index tells you its legal maximum price. Together they answer the two questions that arise at a pharmacy counter when a pack looks unfamiliar or a price feels invented.",
    ],
    sections: [
      [
        "Checking registration in the Registered Drugs Index",
        "Open the Registered Drugs Index through DRAP's e-services links and search by registration number printed on the pack, by brand name or by generic name. A genuine record shows the product name, dosage form and strength, composition, registration number and date, the market authorisation holder and the manufacturer. Compare those details with the pack in your hand: a real registration number copied onto a fake pack will describe a different product, strength or company. DRAP itself cautions that the index is a provisional list that may contain errors or omissions and is not a legal reference, so a missing record justifies questions and a report, not an accusation on the spot.",
      ],
      [
        "Checking the legal price before you pay",
        "The PharmaPrice Index, reached through DRAP's e-services, searches a medicine by name and shows its approved maximum retail price for the pack size. Under DRAP's pricing policy, medicines on the National Essential Medicines List have regulated prices, and selling above the printed maximum retail price is overcharging. Check the pack's printed MRP against the index when a pharmacy quotes more, and keep the receipt with the medicine name and batch number if you intend to complain. Prices are revised by notification, so a screenshot from last year proves little; the index entry and the pack in front of you are the current evidence.",
      ],
      [
        "Reporting a fake, defective or substandard medicine",
        "Quality defects — discoloured tablets, broken seals, wrong labelling, a pack that does not match its registration record — are reported through DRAP's safety reporting and product quality defect forms on dra.gov.pk, with the product name, strength, registration and batch numbers from the label and a description of the defect. Keep the pack and receipt; the batch number is what lets DRAP trace distribution and order a recall. DRAP publishes recall and rapid alerts directing provincial drug control departments to seize falsified products, and checking those alerts is worthwhile when a medicine in your home is named in news reports.",
      ],
      [
        "Side effects and medicine shortages",
        "Adverse reactions can be reported through DRAP's Med Vigilance e-reporting system, by patients as well as healthcare professionals; telling your doctor or pharmacist matters first for your own treatment, and reporting helps the regulator spot patterns across the country. Shortages of essential medicines are also reportable to DRAP through the channels published on its website, which helps the authority distinguish a local stock-out from a national supply failure. In both cases, report facts — medicine, batch, dates, what happened — rather than conclusions, and never stop a prescribed medicine abruptly on the strength of an internet report without medical advice.",
      ],
      [
        "For manufacturers and importers: registration in outline",
        "A pharmaceutical or biological product generally cannot be imported or supplied in Pakistan unless registered with DRAP, and product registration requires an establishment licence first — a drug manufacturing licence for local manufacture or a drug sale licence for import. Applications for new registrations, variations and renewals are submitted online through DRAP's e-services, evaluated by the relevant division and decided by the Registration Board on quality, safety and efficacy, with dossier formats prescribed by rules. Fees and timelines are set by statutory schedules and revised by notification, so applicants should work from the current application-process and fee pages on dra.gov.pk and take regulatory advice for their product category rather than relying on summaries.",
      ],
    ],
    stepsEn: [
      "Note the brand name, generic name, strength and registration number from the medicine pack.",
      "Search the Registered Drugs Index through dra.gov.pk e-services and compare the record with your pack.",
      "Search the PharmaPrice Index for the legal maximum price of that pack size.",
      "If details mismatch or quality is defective, keep pack and receipt and report through DRAP safety reporting with the batch number.",
      "Check DRAP recall and rapid alerts if your medicine is named in reports.",
    ],
    inputs: [
      "Medicine pack: brand, generic, strength, registration number and batch number",
      "Pharmacy receipt for price or quality complaints",
      "For industry: establishment licence before product registration",
    ],
    warnings: [
      "DRAP's official domain is dra.gov.pk. Sites using other spellings are not the authority.",
      "The Registered Drugs Index is provisional and may contain errors; a missing record is grounds to ask and report, not proof by itself.",
      "Registration fees and timelines change by notification and are not stated here; use the current schedules on dra.gov.pk.",
    ],
    faqs: [
      { q: "How do I check if a medicine is registered with DRAP?", a: "Search the Registered Drugs Index through dra.gov.pk by registration number, brand name or generic name, and compare the record with your pack." },
      { q: "How do I check a medicine's legal price?", a: "Search the PharmaPrice Index through DRAP e-services and compare the approved maximum price with the MRP printed on the pack." },
      { q: "What if the pack details do not match the index?", a: "Keep the pack and receipt, note the batch number, and report a product quality defect through DRAP's safety reporting on dra.gov.pk." },
      { q: "How do I report a side effect?", a: "Tell your doctor or pharmacist, and report through DRAP's Med Vigilance e-reporting system with the medicine and batch details." },
      { q: "What is DRAP's official website?", a: "dra.gov.pk — note the spelling. The authority is the Drug Regulatory Authority of Pakistan, established under the DRAP Act 2012." },
      {
        q: "Can a medicine missing from the DRAP index still be legal?",
        a: "The Registered Drugs Index is a provisional list and may contain errors, so a missing record is a reason to ask and report, not proof of a crime by itself. Compare brand, generic, strength and registration number from the pack before concluding anything.",
      },
      {
        q: "Where do I check DRAP recalls and safety alerts?",
        a: "Through dra.gov.pk — check its recall and rapid alerts if your medicine is named in reports, and report quality defects or side effects through DRAP's safety and Med Vigilance reporting with the batch number from the pack.",
      },
      {
        q: "Why is the spelling dra.gov.pk important?",
        a: "DRAP's official domain is dra.gov.pk, and lookalike domains trade on the authority's name. Registration and price checks should start from that address, not from a similarly spelled site.",
      },
    ],
    related: ["nih-islamabad-services", "pemra-complaint-tv-channel", "pakistan-citizen-portal"],
    keywords: "DRAP dra.gov.pk medicine registration check PharmaPrice fake medicine report Pakistan",
    sources: [
      { label: "Drug Regulatory Authority of Pakistan", href: "https://www.dra.gov.pk/" },
    ],
  }),
  page({
    slug: "nih-islamabad-services",
    name: "NIH Islamabad — Public Health, Labs & Vaccines",
    shortName: "NIH Islamabad",
    dept: "National Institute of Health (NIH), Islamabad",
    category: "health",
    officialUrl: "https://nih.org.pk/",
    officialLabel: "nih.org.pk",
    blurb:
      "What the National Institute of Health in Islamabad does: disease surveillance, reference laboratories, vaccine production, allergy and diagnostic services.",
    title: "NIH Islamabad Services — nih.org.pk Guide",
    description:
      "NIH Islamabad guide: public health surveillance, reference labs, vaccine manufacturing, allergy centre and diagnostic services at Park Road, Chak Shahzad.",
    h1: "National Institute of Health, Islamabad — Labs, Vaccines and Surveillance",
    ctaLabel: "Open the NIH website",
    ctaNote:
      "You are leaving PakPortalOnline for nih.org.pk. Confirm service timings and test availability on the official site before travelling to Chak Shahzad.",
    quickFacts: [
      { label: "Official website", value: "nih.org.pk" },
      { label: "Location", value: "Park Road, Chak Shahzad, Islamabad" },
      { label: "Mandate", value: "Disease surveillance, reference laboratories, research and vaccine production" },
      { label: "Parent ministry", value: "Ministry of National Health Services, Regulations and Coordination" },
      { label: "Public services", value: "Diagnostic laboratories and allergy centre among others" },
    ],
    intro: [
      "The National Institute of Health in Islamabad is Pakistan's national public health institute: the laboratory and surveillance backbone behind disease outbreak detection, vaccine production and health research. Conceived as a national health centre in the early 1960s and functioning since 1965 near Rawal Lake, it now sits at Park Road, Chak Shahzad, under the Ministry of National Health Services.",
      "Most citizens meet NIH indirectly — through the surveillance data behind an outbreak announcement, or a vaccine produced in its facilities. But it also runs services the public can use directly, including diagnostic laboratories and an allergy centre. This guide separates its national functions from its walk-in services so you know what a visit can and cannot do.",
    ],
    sections: [
      [
        "Disease surveillance: the institute's national watch",
        "NIH has been designated the national public health institute with a broad disease surveillance mandate, serving as focal point for the International Health Regulations and supporting global health security work in Pakistan. Its laboratories confirm outbreaks that district reports suspect — viral haemorrhagic fevers, influenza, polio environmental samples and other priority diseases — and its field epidemiology training programme builds the workforce that investigates them. When health authorities announce confirmed cases of a dangerous infection, the confirmation chain very often ends at an NIH reference laboratory. That is why its statements during outbreaks carry weight that social media case counts do not.",
      ],
      [
        "Reference laboratories and quality roles",
        "Beyond outbreak confirmation, NIH houses reference functions that other laboratories rely on: viral diagnostics, influenza and polio reference work, and appellate laboratory roles in drug and food quality control for the federal territory. A reference laboratory does not replace your local diagnostic lab; it resolves disputed, unusual or high-consequence results and sets quality benchmarks. Samples reach it through hospitals, provincial health departments and surveillance programmes rather than by walk-in request for most specialised tests. If a hospital says a sample has been sent to NIH, that signals the case matters beyond routine diagnosis, and results return through the referring institution.",
      ],
      [
        "Vaccine and biological production",
        "NIH has produced vaccines and biological products for decades, part of Pakistan's long effort to supply its immunisation programme from domestic capacity. Production sits alongside research institutes working on health systems, nutrition, traditional medicine and clinical trials, making the campus a research complex rather than a single laboratory. Vaccine availability for your child, however, is delivered through the Expanded Programme on Immunization at public health facilities and outreach sessions, not by visiting NIH. The institute's role is upstream: making, testing and assuring the products that the programme administers.",
      ],
      [
        "Services the public can use directly",
        "The public health laboratories division offers diagnostic testing services, and the allergy centre provides allergy testing and treatment services that draw patients from across the region. The official website lists opening hours for the institute and its centres, including Saturday timings for some services, but schedules change with holidays and administrative decisions. Confirm the service, its timing, any referral or prescription requirement and the fee position through nih.org.pk or by phone before travelling, particularly from outside Islamabad. Bring previous reports and prescriptions; allergy and diagnostic work builds on your history, and repeating tests for want of old paperwork wastes money and time.",
      ],
      [
        "Research, training and public information",
        "NIH runs training programmes in field epidemiology and laboratory practice, hosts national programmes connected with tuberculosis, AIDS and other priority diseases, and publishes health information through its website and events. For students and professionals, its announcements cover courses, workshops and research opportunities with their own eligibility and deadlines. For the general public, the practical value during a health scare is authoritative information: what the disease is, how it spreads, and what precautions actually work, stated by the institute that confirms the cases. Checking nih.org.pk before forwarding a remedy or a case count is a small act of public health in itself.",
      ],
    ],
    stepsEn: [
      "Open nih.org.pk and identify whether you need a public service or national programme information.",
      "For diagnostic or allergy services, confirm timings, referral requirements and fees on the site or by phone.",
      "Travel to Park Road, Chak Shahzad, Islamabad with previous reports and prescriptions.",
      "For outbreak information, read NIH and health ministry announcements rather than forwarded counts.",
      "For training or research opportunities, follow the eligibility and deadline in the official announcement.",
    ],
    inputs: [
      "Previous medical reports and prescriptions for diagnostic or allergy visits",
      "Referral documents where the specific service requires them",
      "For specialised tests: referral through a hospital or health department",
    ],
    warnings: [
      "Service timings and test availability change; confirm on nih.org.pk before travelling, especially from another city.",
      "Childhood vaccination is delivered through EPI facilities, not by walk-in at NIH.",
      "During outbreaks, trust NIH and health ministry confirmations over social media case counts and remedies.",
    ],
    faqs: [
      { q: "What does NIH Islamabad do?", a: "It is Pakistan's national public health institute: disease surveillance, reference laboratories, vaccine production, research and training under the health ministry." },
      { q: "Where is NIH located?", a: "Park Road, Chak Shahzad, Islamabad. Confirm service timings on nih.org.pk before visiting." },
      { q: "Can the public use NIH services directly?", a: "Yes, services such as diagnostic laboratories and the allergy centre serve the public; specialised reference tests usually arrive through hospitals and health departments." },
      { q: "Does NIH vaccinate children?", a: "NIH produces vaccines and biologicals; childhood immunisation is delivered through EPI health facilities and outreach sessions." },
      { q: "Why do outbreak confirmations mention NIH?", a: "Its reference laboratories confirm priority diseases for the national surveillance system, so confirmed-case announcements rest on its testing. That confirmation step is deliberately slower than rumour, and the gap between a suspected case and a confirmed one is where misinformation usually grows fastest and does the most damage." },
      {
        q: "How do I use NIH diagnostic or allergy services?",
        a: "Confirm timings, referral requirements and fees on nih.org.pk or by phone first, then travel to Park Road, Chak Shahzad, Islamabad with previous reports and prescriptions. Specialised reference tests usually arrive through a hospital or health department referral.",
      },
      {
        q: "Which NIH services are for the public and which are national programmes?",
        a: "Diagnostic laboratories and the allergy centre serve the public directly. Disease surveillance, reference laboratories, vaccine production and research are national functions under the Ministry of National Health Services — childhood vaccination itself is delivered through EPI facilities, not walk-in at NIH.",
      },
      {
        q: "Why confirm NIH timings before travelling from another city?",
        a: "Service timings and test availability change, so a long trip on old information can end at a closed counter. Check nih.org.pk first, and during outbreaks trust NIH and health ministry confirmations over social media case counts.",
      },
    ],
    related: ["drap-medicine-registration-check", "ndma-disaster-alerts", "pakistan-citizen-portal"],
    keywords: "NIH Islamabad nih.org.pk National Institute of Health allergy centre diagnostic laboratory vaccine",
    sources: [
      { label: "National Institute of Health, Islamabad", href: "https://nih.org.pk/" },
    ],
  }),
  page({
    slug: "pemra-complaint-tv-channel",
    name: "PEMRA Complaint — TV, Radio & Cable",
    shortName: "PEMRA Complaint",
    dept: "Pakistan Electronic Media Regulatory Authority (PEMRA)",
    category: "complaints",
    officialUrl: "https://pemra.gov.pk/",
    officialLabel: "pemra.gov.pk",
    indexVerified: true,
    blurb:
      "Complain to PEMRA about a TV channel, programme, advert or cable operator via the 0800-73672 helpline, the official app or a Council of Complaints.",
    title: "PEMRA Complaint — 0800-73672, App & Councils",
    description:
      "PEMRA complaint guide: toll-free 0800-73672, the PEMRA app by National IT Board, Councils of Complaints in five cities and what to include in a complaint.",
    h1: "PEMRA Complaint — Television, Radio and Cable Operator Grievances",
    ctaLabel: "Open the PEMRA website",
    ctaNote:
      "You are leaving PakPortalOnline for pemra.gov.pk. Note the channel, programme, date and time before calling 0800-73672 or filing in the app.",
    quickFacts: [
      { label: "Official website", value: "pemra.gov.pk" },
      { label: "Toll-free helpline", value: "0800-73672 (PEMRA), listed on PEMRA's own pages" },
      { label: "Official app", value: "PEMRA — publisher: National IT Board, Government Of Pakistan" },
      { label: "Councils of Complaints", value: "Islamabad, Lahore, Karachi, Quetta and Peshawar" },
      { label: "Regulates", value: "Licensed TV channels, FM radio and cable distribution operators" },
    ],
    intro: [
      "PEMRA, the Pakistan Electronic Media Regulatory Authority, licenses and regulates television channels, FM radio stations and cable TV operators. When a broadcast crosses the code of conduct — indecent or hateful content, a misleading advertisement, an illegal cable operation, a channel ignoring its licence conditions — PEMRA is the regulator that can act, and it maintains public complaint routes for exactly that purpose.",
      "A complaint is not a ban button. It starts a process in which the licensee is asked to explain, a Council of Complaints may hear the matter, and the authority decides on censure, fines or stronger action under its ordinance. Complaints that name the channel, programme, date and time, and describe the specific violation, travel through that process; general outrage about television does not.",
    ],
    sections: [
      [
        "The fastest route: helpline and app",
        "PEMRA's complaint and call centre takes reports on the toll-free number 0800-73672, and its official mobile app — published by the National IT Board, Government of Pakistan — allows complaint lodging with attachments and status tracking. The Pakistan Citizen Portal is also linked from PEMRA's complaint pages for those who prefer filing there. Whichever route you choose, file once and keep the complaint number; parallel complaints through every channel split the record and slow the response. Report promptly while the broadcast is fresh, because the licensee's recording and your own evidence are easiest to align in the first days.",
      ],
      [
        "Writing a complaint that can be acted on",
        "State the channel or operator, the programme or advertisement, the date and the exact time it aired, and what specifically breached the code — the words, scene, claim or conduct at issue. Attach a recording, screenshots or photographs where the route allows, and say what outcome you seek. For cable operator complaints, name the operator and your area, and describe the service failure or illegal operation with dates. Keep the tone factual: councils decide on evidence and the licensee's reply, and a precise complaint from one viewer outweighs a thousand copied messages that never identify the broadcast.",
      ],
      [
        "Councils of Complaints and formal hearings",
        "For a formal hearing, complaints go to the Council of Complaints for your region — councils sit in Islamabad, Lahore, Karachi, Quetta and Peshawar — addressed through PEMRA's officers as its guidance specifies. Councils receive and review public complaints against programmes broadcast or distributed by licensees, can summon the complainant and the licensee for explanation, and render opinions and recommendations to the authority, which may include censure or fines. Since the 2023 amendment, councils also review electronic media employees' complaints about unpaid wages and dues. Council rules set disposal timelines, and the written complaint with evidence is the foundation of the hearing.",
      ],
      [
        "What PEMRA regulates, and what it does not",
        "PEMRA's jurisdiction covers stations established under its licences: satellite TV channels in categories such as news, entertainment, sports and regional language, FM radio, and cable distribution services. It does not regulate newspapers, which have their own press council, or the general internet, where social media content raises different legal questions under other laws and agencies. A YouTube video, a Facebook page or a foreign streaming service is not a PEMRA licensee, and complaining to PEMRA about it wastes the effort. Conversely, the same content broadcast by a licensed channel is squarely within PEMRA's remit, whoever originally produced it.",
      ],
      [
        "Licensing information for businesses",
        "Companies seeking satellite TV or other broadcast licences apply when PEMRA invites applications through newspaper advertisements and its website, meeting eligibility criteria under the PEMRA Ordinance as amended, including SECP registration and paid-up capital requirements for satellite TV, with licences awarded through open bidding where applications exceed the advertised number. A company may hold only a limited number of satellite TV licences directly or indirectly. Businesses should work from the current invitation and PEMRA's licensing guidance on pemra.gov.pk and take legal advice on category and eligibility, rather than relying on consultants who claim influence over licence awards.",
      ],
    ],
    stepsEn: [
      "Note the channel or operator, programme or advert, date and exact time of broadcast.",
      "Call PEMRA's toll-free 0800-73672, or file through the PEMRA app with attachments.",
      "Describe the specific violation and keep the complaint number issued.",
      "For a formal hearing, submit a written complaint to your regional Council of Complaints through PEMRA.",
      "Track the complaint through the channel you filed on and respond if summoned for explanation.",
    ],
    inputs: [
      "Channel or operator name, programme or advert, date and time",
      "Recording, screenshots or photographs of the broadcast where available",
      "For cable complaints: operator name, area and dates of the problem",
    ],
    warnings: [
      "PEMRA regulates licensed broadcasters and cable operators, not newspapers, social media or streaming services.",
      "Helpline hours are reported inconsistently; the number 0800-73672 is from PEMRA's own pages, but confirm current hours on pemra.gov.pk.",
      "File through one route and keep the complaint number; duplicate filings split the record.",
    ],
    faqs: [
      { q: "How do I complain to PEMRA about a TV channel?", a: "Call the toll-free 0800-73672, file through the PEMRA app published by the National IT Board, or write to your regional Council of Complaints." },
      { q: "What should my complaint include?", a: "The channel, programme or advert, date and exact time, the specific violation, and any recording or screenshots you have." },
      { q: "Where are Councils of Complaints located?", a: "Islamabad, Lahore, Karachi, Quetta and Peshawar, covering their respective regions." },
      { q: "Can PEMRA act on social media content?", a: "No. PEMRA regulates its licensed TV, radio and cable operators; online platforms fall under other laws and agencies." },
      { q: "Can media employees complain to PEMRA?", a: "Yes. Since the 2023 amendment, Councils of Complaints also review electronic media employees' complaints about unpaid wages and dues. Employees should attach appointment letters, salary slips and bank records showing the shortfall, so the council can test the claim against documents rather than assertions." },
      {
        q: "Why should I note the exact broadcast time in a PEMRA complaint?",
        a: "PEMRA acts on a specific broadcast, so the channel, programme or advert, date and exact time identify what was aired, backed by any recording or screenshots. File through one route — helpline 0800-73672, the PEMRA app, or your regional Council of Complaints — and keep the complaint number.",
      },
      {
        q: "Which media does PEMRA not regulate?",
        a: "Newspapers, social media and streaming services sit outside PEMRA. Its licence regime covers television channels, FM radio stations and cable distribution operators, so a complaint about a licensed broadcaster or cable operator is the kind it can act on.",
      },
      {
        q: "Can a cable subscriber complain about an illegal cable operation?",
        a: "Yes — illegal cable operation is within PEMRA's remit over cable distribution operators. Note the operator name, your area and the dates of the problem, then file on 0800-73672 or through the PEMRA app.",
      },
    ],
    related: ["fia-complaint-online", "competition-commission-pakistan-complaint", "pakistan-citizen-portal"],
    keywords: "PEMRA complaint 0800-73672 pemra.gov.pk TV channel cable operator Council of Complaints",
    sources: [
      { label: "Pakistan Electronic Media Regulatory Authority", href: "https://pemra.gov.pk/" },
      { label: "PEMRA Council of Complaints", href: "https://pemra.gov.pk/coc/" },
    ],
  }),
  page({
    slug: "competition-commission-pakistan-complaint",
    name: "Competition Commission of Pakistan — Complaints",
    shortName: "CCP Pakistan",
    dept: "Competition Commission of Pakistan (CCP)",
    category: "complaints",
    officialUrl: "https://cc.gov.pk/",
    officialLabel: "cc.gov.pk",
    blurb:
      "Report price-fixing, misleading advertising and abuse of dominance to the Competition Commission of Pakistan through cc.gov.pk or complaints@cc.gov.pk.",
    title: "Competition Commission Complaint — cc.gov.pk",
    description:
      "CCP guide: report cartels, deceptive marketing and abuse of dominance at cc.gov.pk, who can file formally, evidence to include and merger notifications.",
    h1: "Competition Commission of Pakistan — Reporting Anti-Competitive Conduct",
    ctaLabel: "Open the Competition Commission website",
    ctaNote:
      "You are leaving PakPortalOnline for cc.gov.pk. Include the business name, dates, place and supporting material in any report you submit.",
    quickFacts: [
      { label: "Official website", value: "cc.gov.pk" },
      { label: "Report by email", value: "complaints@cc.gov.pk and miu@cc.gov.pk, as CCP publishes" },
      { label: "Law", value: "Competition Act 2010" },
      { label: "Covers", value: "Cartels, abuse of dominance, deceptive marketing, mergers" },
      { label: "Individual disputes", value: "A single faulty purchase belongs in consumer court, not CCP" },
    ],
    intro: [
      "The Competition Commission of Pakistan guards the level playing field: it acts against cartels that fix prices, dominant firms that abuse their power, deceptive marketing that misleads consumers, and mergers that would strangle competition. Its authority comes from the Competition Act 2010, and its public reporting channels invite citizens and businesses to surface conduct the commission cannot see from Islamabad.",
      "CCP is a market regulator, not a refund desk. A single defective product or a shopkeeper's rudeness belongs in a consumer court; a pattern of misleading advertisements, forced tie-in sales, hidden charges or suspiciously identical prices across competitors is CCP territory. Sending each problem to its right forum is the difference between action and a polite redirection letter.",
    ],
    sections: [
      [
        "Conduct worth reporting to CCP",
        "Report suspected price-fixing or market-sharing between competitors, bid-rigging in tenders, a dominant company forcing dealers to drop rival products or tying an unwanted product to a wanted one, and deceptive marketing: false claims of official approval, invented discounts, hidden charges and advertisements that misrepresent what a product does. CCP's own awareness material lists exactly these examples and asks reporters for the business name, date, location and supporting material. A single consumer's observation can trigger the commission's own enquiry even where a formal complaint requires a business or consumer association, so reporting with evidence is worthwhile even if you are only one buyer.",
      ],
      [
        "Alerting CCP versus filing a formal complaint",
        "Two tracks exist. Anyone can alert the commission through its online complaint facility at cc.gov.pk or by email to complaints@cc.gov.pk and miu@cc.gov.pk, and CCP may start an enquiry on its own initiative, on a federal government reference, or on a formal complaint. A formal complaint under the Act is filed by an undertaking — a business — or a registered association of consumers, must contain prescribed particulars about complainant, respondents, facts, alleged contravention, evidence schedule and relief sought, and carries a filing fee set by regulations, which the commission may waive for consumer associations. Because fee figures in secondary sources conflict, this guide states none; a formal filer should confirm the current fee from CCP's own guidance before submitting.",
      ],
      [
        "Evidence that makes a report actionable",
        "Attach the advertisement, packaging, invoice, price list, tender notice or correspondence that shows the conduct, with dates and places. For suspected price-fixing, parallel price announcements alone prove little; documents showing communication, identical unusual terms or market allocation are what investigators need, and insiders can report through the commission's channels. For deceptive marketing, preserve the claim exactly as published — a screenshot with the date and the seller's identity — alongside what was actually delivered or charged. Write facts in order and separate what you saw from what you suspect; the commission's enquiry powers do the rest, including calling for information and hearing the parties.",
      ],
      [
        "Mergers, exemptions and advisory opinions",
        "Businesses also meet CCP before the fact: mergers and acquisitions above statutory thresholds require pre-merger notification and clearance, which can be filed and tracked through CCP's online systems, and arrangements claimed to qualify for exemption from prohibitions must be submitted for assessment under the legal framework. Advisory opinions help undertakings test whether planned conduct complies. These are professional filings with prescribed forms and fees, where competition counsel earns their keep; the cost of closing an unnotified merger or running an unassessed arrangement dwarfs the cost of asking first. Thresholds and forms are revised, so work from the current material on cc.gov.pk.",
      ],
      [
        "What CCP action looks like, and its limits",
        "After enquiry and hearing, the commission can order conduct to stop, impose penalties under the Act, and require corrective measures such as withdrawing a deceptive campaign. Its orders are appealable through the appellate structure the law provides, and proceedings take time measured in months, not days. CCP does not award individual compensation for a bad purchase, set retail prices, or replace sector regulators for telecom, energy or media matters, though it coordinates where markets overlap. Understanding that remit keeps expectations honest: report market conduct to CCP, personal loss to the consumer forum, and service failures to the sector regulator.",
      ],
    ],
    stepsEn: [
      "Identify the conduct: cartel, abuse of dominance, deceptive marketing or an unnotified merger.",
      "Collect evidence with business name, dates, location and documents or screenshots.",
      "Alert CCP through cc.gov.pk or email complaints@cc.gov.pk with the material attached.",
      "Businesses and consumer associations filing formally should follow CCP's prescribed complaint contents and confirm the current fee.",
      "Keep the tracking or acknowledgement reference and respond to any enquiry questions.",
    ],
    inputs: [
      "Business name, date and location of the conduct",
      "Supporting material: advertisements, invoices, price lists, correspondence",
      "For formal complaints: prescribed particulars, evidence schedule and relief sought",
    ],
    warnings: [
      "Formal complaint fees in secondary sources conflict and are not stated here; confirm the current fee from CCP guidance before filing.",
      "CCP does not settle individual purchase disputes or award personal compensation; consumer courts handle those.",
      "Parallel prices alone do not prove a cartel; send documents and facts, not only suspicion.",
    ],
    faqs: [
      { q: "How do I report anti-competitive conduct to CCP?", a: "Through the online facility at cc.gov.pk or by email to complaints@cc.gov.pk and miu@cc.gov.pk, with the business name, dates, location and supporting material." },
      { q: "Who can file a formal CCP complaint?", a: "An undertaking (business) or a registered association of consumers, with prescribed particulars and the regulated filing fee; anyone can alert CCP, which may enquire on its own." },
      { q: "Does CCP handle my faulty product refund?", a: "No. Individual purchase disputes belong in consumer courts. CCP acts on market conduct such as cartels, abuse of dominance and deceptive marketing." },
      { q: "What counts as deceptive marketing?", a: "False approval claims, misleading advertisements, hidden charges and similar practices that misrepresent goods or services to consumers." },
      { q: "When must a merger be notified to CCP?", a: "Mergers above statutory thresholds need pre-merger notification and clearance through CCP's systems; confirm current thresholds on cc.gov.pk." },
      {
        q: "Where do I send evidence of price-fixing or misleading advertising?",
        a: "To the Competition Commission through cc.gov.pk, or by email to complaints@cc.gov.pk and miu@cc.gov.pk, with the business name, dates, location and supporting material such as advertisements, invoices or price lists attached.",
      },
      {
        q: "Why do parallel prices alone not prove a cartel?",
        a: "Similar prices can have ordinary market explanations, so CCP needs documents and facts, not only suspicion. Send the evidence of coordination — dates, correspondence, price lists — rather than a bare claim that prices look alike.",
      },
      {
        q: "Can anyone alert CCP, or only businesses?",
        a: "Anyone can alert the commission, which may enquire on its own. A formal complaint with prescribed particulars and the regulated filing fee is filed by an undertaking or a registered association of consumers; confirm the current fee from CCP guidance before filing.",
      },
    ],
    related: ["pemra-complaint-tv-channel", "smeda-sme-registration", "fbr-iris-return-filing"],
    keywords: "Competition Commission Pakistan CCP cc.gov.pk complaint price fixing deceptive marketing cartel",
    sources: [
      { label: "Competition Commission of Pakistan", href: "https://cc.gov.pk/" },
    ],
  }),
  page({
    slug: "smeda-sme-registration",
    name: "SMEDA — SME Registration & Business Support",
    shortName: "SMEDA",
    dept: "Small and Medium Enterprises Development Authority (SMEDA)",
    category: "services",
    officialUrl: "https://smeda.org.pk/",
    officialLabel: "smeda.org.pk",
    blurb:
      "Register your business free on SMEDA's SME Registration Portal, and use its pre-feasibility studies, calculators, training and finance guidance at smeda.org.pk.",
    title: "SMEDA SME Registration — smeda.org.pk Guide",
    description:
      "SMEDA guide: free SME registration on SMERP, pre-feasibility studies, financial calculators, consultant and banking databases, training and export support.",
    h1: "SMEDA — Free SME Registration, Business Plans and Support",
    ctaLabel: "Open the SMEDA website",
    ctaNote:
      "You are leaving PakPortalOnline for smeda.org.pk. SME registration through SMEDA's portal is free; beware anyone charging to register you.",
    quickFacts: [
      { label: "Official website", value: "smeda.org.pk" },
      { label: "Established", value: "October 1998, under the Ministry of Industries and Production" },
      { label: "SME registration", value: "Free through the SME Registration Portal (SMERP)" },
      { label: "Tools", value: "Pre-feasibility studies, financial calculators, accounting package" },
      { label: "Support", value: "Training, consultant database, banking products database, e-learning" },
    ],
    intro: [
      "SMEDA, the Small and Medium Enterprises Development Authority, is the federal body charged with encouraging and facilitating small and medium enterprises — the workshops, traders, small manufacturers and service firms that employ most of Pakistan's workforce. Established in 1998 under the Ministry of Industries and Production, it works through facilitation, training, research and digital tools rather than by lending money itself.",
      "For a small business owner, SMEDA's practical value is concrete: free registration that formalises the enterprise, pre-feasibility studies that test a business idea before capital is committed, calculators and accounting tools, and databases connecting firms to consultants and bank products. This guide explains how to use each without paying intermediaries for free services.",
    ],
    sections: [
      [
        "Registering your SME free on SMERP",
        "SMEDA's SME Registration Portal, known as SMERP, registers micro, small and medium enterprises free of charge as a step toward formalisation. Registration records the owner's and business's particulars — identity, contact, business name, sector, location and size — and places the enterprise in SMEDA's system for support programmes, including certification grant opportunities where announced. Formalisation matters beyond the certificate: banks, buyers and government programmes increasingly ask whether a business is registered, tax-filing and documented, and SMERP registration is one visible piece of that record. Complete it yourself on the official portal linked from smeda.org.pk; the process asks for business facts only you know, and no agent's fee improves your entry.",
      ],
      [
        "Pre-feasibility studies: testing an idea before spending",
        "SMEDA publishes pre-feasibility studies across manufacturing, agriculture, services and other sectors — template analyses of investment, machinery, operating costs, market and returns for a typical small unit. Used properly, a study is a starting framework to localise with your own quotations, rents and prices, not a promise of profit. Read the assumptions first: capacity utilisation, selling price and input costs decide the result, and a study whose assumptions do not match your city or season must be adjusted before it guides a loan application. Banks and youth loan appraisals respond better to a plan whose numbers the applicant can defend line by line than to a downloaded document recited by heart.",
      ],
      [
        "Calculators, accounting and everyday digital tools",
        "The SMEDA website offers financial calculators for budgeting and forecasting, an accounting package built around Pakistani SME documentation needs, a consultant database for finding service providers, and a banking products database that searches loans offered by banks to entrepreneurs. Together these address the unglamorous failures that kill small firms: unrecorded cash, unpriced credit to customers, and borrowing without comparing products. Adopting even basic accounting discipline — daily sales, receivables, payables and stock — transforms both tax filing and loan appraisal, because the business can finally show its own numbers. Tools are free; the habit is the investment.",
      ],
      [
        "Training, e-learning and export readiness",
        "SMEDA runs training programmes and an e-learning portal aimed at business skills, formalisation and export readiness, alongside cluster development work in sectors where small firms gain from shared facilities and standards. Export-oriented support helps firms understand certification, packaging, documentation and buyer requirements before they chase foreign orders they cannot fulfil. Certification grant schemes, where announced, typically require SMERP registration and first-come applications within a financial year, so registered firms that watch announcements gain an advantage. Check current programmes on smeda.org.pk rather than assuming a scheme from a previous year still accepts applications.",
      ],
      [
        "Finance: what SMEDA does and does not provide",
        "SMEDA does not lend. It facilitates: helping firms prepare bankable proposals, publishing banking product information, and supporting government financing schemes executed through banks, such as youth business loans. A firm that arrives at a bank with registration, accounts, a realistic pre-feasibility and tax records is appraised on its business; a firm with only an idea and a guarantor is appraised on its collateral. Use SMEDA's facilitation and regional business centres for guidance on which scheme fits, then deal directly with the bank. Anyone charging a percentage to 'arrange' a government scheme loan is inserting themselves into a free process.",
      ],
    ],
    stepsEn: [
      "Open smeda.org.pk and follow the SME registration link to the SMERP portal.",
      "Register the enterprise with owner and business particulars; registration is free.",
      "Download a relevant pre-feasibility study and localise its assumptions with your own costs and prices.",
      "Use SMEDA calculators and accounting tools to organise sales, expenses and forecasts.",
      "Search the banking products and consultant databases, and watch announcements for training and certification support.",
    ],
    inputs: [
      "Owner CNIC and contact details",
      "Business name, sector, location and size particulars",
      "Tax registration details where the business already has them",
    ],
    warnings: [
      "SME registration through SMERP is free; anyone charging to register your business is not acting for SMEDA.",
      "SMEDA facilitates finance but does not lend; loans are appraised and issued by banks under their schemes.",
      "Grant and training schemes open and close by announcement and financial year; confirm current status on smeda.org.pk.",
    ],
    faqs: [
      { q: "How do I register my business with SMEDA?", a: "Through the SME Registration Portal (SMERP) linked from smeda.org.pk. Registration is free and records owner and business particulars for support programmes." },
      { q: "What is a SMEDA pre-feasibility study?", a: "A template analysis of investment, costs, market and returns for a typical small business in a sector, meant to be localised with your own figures." },
      { q: "Does SMEDA give loans?", a: "No. SMEDA facilitates and guides; banks appraise and issue loans, including under government schemes." },
      { q: "What free tools does SMEDA offer?", a: "Financial calculators, an accounting package, a consultant database, a banking products database and e-learning through its website." },
      { q: "Why formalise a small business?", a: "Registration, accounts and tax records improve access to bank finance, buyers and government support programmes that ask for documented enterprises. Formalisation is therefore not paperwork for its own sake; it is the evidence trail that lets strangers trust your business with money and orders." },
      {
        q: "Where do I register my SME with SMEDA?",
        a: "Through the SME Registration Portal (SMERP), reached from the registration link on smeda.org.pk. Registration is free and records owner and business particulars — owner CNIC and contact details, business name, sector, location and size.",
      },
      {
        q: "Can SMEDA arrange a loan for my business?",
        a: "SMEDA facilitates finance but does not lend. It points you to its banking products database and guidance; the loan itself is appraised and issued by a bank under its own or a government scheme.",
      },
      {
        q: "Which SMEDA tools help before starting a business?",
        a: "The pre-feasibility studies are the starting point — a template of investment, costs, market and returns for a sector, localised with your own figures — backed by financial calculators, an accounting package, and consultant and banking databases on smeda.org.pk.",
      },
    ],
    related: ["fbr-iris-return-filing", "competition-commission-pakistan-complaint", "pakistan-bureau-of-statistics"],
    keywords: "SMEDA smeda.org.pk SME registration SMERP pre-feasibility small business Pakistan",
    sources: [
      { label: "Small and Medium Enterprises Development Authority", href: "https://smeda.org.pk/" },
    ],
  }),
  page({
    slug: "opf-membership-overseas-pakistanis",
    name: "OPF Membership — Overseas Pakistanis Foundation",
    shortName: "OPF Membership",
    dept: "Overseas Pakistanis Foundation (OPF)",
    category: "welfare",
    officialUrl: "https://opf.org.pk/",
    officialLabel: "opf.org.pk",
    indexVerified: true,
    blurb:
      "Join the Overseas Pakistanis Foundation through opf.org.pk: compulsory and voluntary membership, the membership card, family benefits and documents.",
    title: "OPF Membership Card — opf.org.pk Guide",
    description:
      "OPF membership guide: who is automatically registered, voluntary membership for Rs 10,000 as listed by OPF, card validity, documents and family benefits.",
    h1: "OPF Membership — Registration and Card for Overseas Pakistanis",
    ctaLabel: "Open the OPF website",
    ctaNote:
      "You are leaving PakPortalOnline for opf.org.pk. Apply through OPF's own membership portal and pay only through its official payment channels.",
    quickFacts: [
      { label: "Official website", value: "opf.org.pk" },
      { label: "Compulsory members", value: "Protected work-visa emigrants through BE&OE or OEC since 23 March 1979" },
      { label: "Voluntary membership", value: "Rs 10,000 one-time fee as listed on OPF's membership page" },
      { label: "Card validity", value: "Five years" },
      { label: "Family benefits", value: "Education, housing, welfare and complaint services for members' families" },
    ],
    intro: [
      "The Overseas Pakistanis Foundation exists for the millions of Pakistanis working abroad and the families they support at home. Membership connects an overseas worker and their dependents to OPF services — education facilities and quotas, housing schemes, welfare assistance, airport facilitation and complaint handling — and the membership card is the proof that gives access to them.",
      "Many workers are already members without knowing it. Those who travelled on protected work visas through official emigration channels were registered automatically, while others — professionals, students turned workers, those who emigrated independently — join voluntarily. This guide explains which category you fall in, what the card costs as OPF currently lists it, and how to apply without intermediaries.",
    ],
    sections: [
      [
        "Compulsory membership: you may already be registered",
        "Pakistanis who proceeded abroad after 23 March 1979 on valid protected work visas through the Protectorate of Emigrants, the Bureau of Emigration and Overseas Employment, or the Overseas Employment Corporation are automatically registered with OPF and can avail its services. If your passport carries the protectorate registration seal from your departure, you are very likely in this category, and the task is obtaining or renewing the membership card rather than joining from scratch. Check your status through OPF before paying any voluntary fee, because paying to join an organisation you already belong to is a common and avoidable loss.",
      ],
      [
        "Voluntary membership and what it costs",
        "Overseas Pakistanis outside the compulsory category can register voluntarily. OPF's membership page lists a one-time voluntary membership fee of Rs 10,000, with separate listed charges for the new card's privileges for compulsory members, duplicate cards and urgent processing; because fees are revised administratively, confirm the current amounts on opf.org.pk before paying. Online membership payment is accepted by Visa and Mastercard through OPF's internet payment gateway, while office applications use pay order or bank draft in favour of OPF as the page directs. Pay only through those official channels, never to a personal account an agent provides.",
      ],
      [
        "Documents and the online application",
        "The membership page lists a copy of your valid passport and, for compulsory members, the passport page showing the Protectorate of Emigrants registration seal, together with identity and family documents as the application requires. Online registration runs through the OPF web portal linked from the membership page: create the account, complete personal, overseas employment and family details, upload clear document copies and pay the applicable fee. Applicants who prefer paper can apply at designated OPF offices or through Pakistani embassies and consulates abroad using the downloadable form. Clear scans and names matching your passport and NICOP prevent the verification queries that stall applications.",
      ],
      [
        "What membership gives your family",
        "OPF services are aimed as much at the family in Pakistan as at the worker abroad: educational institutions and reserved opportunities for members' children, housing schemes in various cities, welfare and financial assistance in hardship cases, legal and complaint support where property or family matters need an official channel, and facilitation at airports. Each service has its own eligibility and application process, and membership is the entry ticket rather than a guarantee of a plot, seat or grant. Families should keep the membership card details accessible in Pakistan, because the person who needs a service is often the spouse or parent at home, not the worker overseas.",
      ],
      [
        "Card validity, duplicates and keeping records current",
        "The OPF membership card is valid for five years and renewable, so note its expiry against your passport and NICOP renewals rather than discovering it lapsed when a child applies for admission. Duplicate cards and urgent processing carry listed service charges and require the documents OPF specifies for replacement. Update OPF when your overseas employment, address or family composition changes, particularly after marriage or the birth of children who may later claim education benefits. Records that match across passport, NICOP, protectorate registration and OPF membership make every future claim — welfare, housing or education — a verification exercise instead of an investigation.",
      ],
    ],
    stepsEn: [
      "Check whether you are already a compulsory member through protected emigration after 23 March 1979.",
      "Open the membership section at opf.org.pk and confirm your category and current fee.",
      "Register on the OPF web portal, complete personal and family details, and upload passport and identity documents.",
      "Pay through OPF's official gateway or pay order as directed, never to a personal account.",
      "Keep the membership card details with your family in Pakistan and note its five-year validity.",
    ],
    inputs: [
      "Copy of valid passport; protectorate registration seal page for compulsory members",
      "CNIC or NICOP and family documents as the application requires",
      "Visa or Mastercard for online payment, or pay order in favour of OPF for office applications",
    ],
    warnings: [
      "Membership and card charges are revised by OPF; the Rs 10,000 voluntary fee is as listed on its membership page when checked — confirm current amounts on opf.org.pk before paying.",
      "Check compulsory status before paying a voluntary fee; protected emigrants are already registered.",
      "Pay only through OPF's official gateway or pay order in its favour, never to an agent's personal account.",
    ],
    faqs: [
      { q: "Who is automatically an OPF member?", a: "Pakistanis who went abroad after 23 March 1979 on protected work visas through the Protectorate of Emigrants, BE&OE or OEC." },
      { q: "How much is voluntary OPF membership?", a: "OPF's membership page lists a one-time fee of Rs 10,000 for voluntary members; confirm the current amount on opf.org.pk before paying." },
      { q: "How long is the OPF membership card valid?", a: "Five years, after which it is renewable." },
      { q: "What documents do I need?", a: "A copy of your valid passport, the protectorate seal page if you are a compulsory member, and identity and family documents as the application requires." },
      { q: "What benefits does membership give my family?", a: "Access to OPF education, housing, welfare, facilitation and complaint services, each under its own eligibility rules. Because each service is applied for separately, families should watch OPF announcements for housing balloting, admission quotas and welfare windows instead of assuming membership alone enrols them." },
      {
        q: "Where do I join OPF and pay the membership fee?",
        a: "Through the membership section at opf.org.pk: register on the OPF web portal, complete personal and family details, upload passport and identity documents, and pay through OPF's official gateway or a pay order in OPF's favour — never to a personal account.",
      },
      {
        q: "Why check compulsory status before paying for voluntary membership?",
        a: "Pakistanis who went abroad after 23 March 1979 on protected work visas through the Protectorate of Emigrants, BE&OE or OEC are already compulsory members. Paying the Rs 10,000 voluntary fee without checking could pay twice for the same membership.",
      },
      {
        q: "Can my family in Pakistan use OPF services on my membership?",
        a: "Yes — membership connects your dependents to OPF education, housing, welfare, facilitation and complaint services, each under its own eligibility rules. Keep the membership card details with your family and note its five-year validity.",
      },
    ],
    related: ["dgip-online-passport-renewal", "nadra-pak-identity-cnic", "pakistan-citizen-portal"],
    keywords: "OPF membership opf.org.pk Overseas Pakistanis Foundation card voluntary compulsory",
    sources: [
      { label: "Overseas Pakistanis Foundation", href: "https://opf.org.pk/" },
      { label: "OPF membership", href: "https://opf.org.pk/membership-opf/" },
    ],
  }),
];
