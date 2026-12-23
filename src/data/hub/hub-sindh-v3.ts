/**
 * Hub data — Sindh portal, v3 tranche (13 new institutions).
 *
 * Verify-first: every official address, helpline and app named below was
 * checked against the department's own website (or, for the Sindh
 * Information Commission, the Sindh Laws text of its Act) on
 * 2026-12-23. No fee, helpline or app is stated unless an official
 * source published it; where a figure could not be confirmed from an
 * official page, the guide says to confirm it with the department
 * instead of guessing. PakPortalOnline is an independent guide — every
 * check, application and complaint happens on the department's own
 * portal, never here.
 */

import type { HubInstitution } from "./hubTypes";

const EVIDENCE = "Official department websites checked 2026-12-23";

export const V3_INSTITUTIONS: HubInstitution[] = [
  {
    slug: "sindh-police-services",
    path: "/institution/sindh-police-services/",
    portal: "sindh",
    name: "Sindh Police — Complaint, Verification & Online Services",
    shortName: "Sindh Police",
    dept: "Sindh Police, Government of Sindh",
    category: "services",
    mode: "B",
    isNew: true,
    officialUrl: "https://www.sindhpolice.gov.pk/",
    officialLabel: "sindhpolice.gov.pk",
    blurb:
      "Sindh Police online services: IGP complaint cell 1715, police character verification (PRVS) and what still needs a police station visit.",
    title: "Sindh Police Complaint 1715 & Verification | PakPortalOnline",
    description:
      "Complain to Sindh Police free on 1715 or igpcms.sindhpolice.gov.pk, and apply for a police character certificate on PRVS. Emergency is 15.",
    h1: "Sindh Police: complaint cell, character verification and online services",
    intro: [
      "Sindh Police runs two citizen-facing online systems that matter most: the IGP Complaint Management System for grievances against police conduct, and the Police Record Verification System (PRVS) for character and residence verification certificates. This guide separates them, explains what each one can and cannot do, and keeps the emergency number distinct from the complaint number.",
    ],
    quickFacts: [
      { label: "Emergency", value: "15 (police emergency)" },
      { label: "Complaint helpline", value: "1715 (IGP Complaint Cell)" },
      { label: "Complaint portal", value: "igpcms.sindhpolice.gov.pk" },
      { label: "Verification portal", value: "prvs.sindhpolice.gov.pk" },
      { label: "Cost to complain", value: "Free of charge" },
    ],
    sections: [
      { type: "heading", level: 2, text: "Two different systems, two different jobs" },
      {
        type: "paragraph",
        text: "People often arrive at the Sindh Police website looking for one service and land on the other. The complaint system exists for problems with policing itself: an FIR that a station will not register, an investigation you believe is faulty, a bribe demand, illegal detention, or a false FIR registered against you. The verification system exists for certificates about you: a police character certificate for a visa, immigration file or job, or a residence verification. Choosing the right door first is the single most useful step on this page.",
      },
      {
        type: "paragraph",
        text: "Neither system replaces the police station for reporting a fresh crime. There is no Sindh Police web page where a citizen completes a brand-new FIR from home with no police involvement; a report still has to be taken up and verified by police before a formal FIR exists. What the online systems do is give you a recorded, trackable route when the station route fails, and a way to request verification without first queuing at a counter.",
      },
      { type: "heading", level: 2, text: "Complaining about police conduct through the IGP cell" },
      {
        type: "paragraph",
        text: "The Centralized Complaint Cell at the Central Police Office takes complaints online through the IGP Complaint Management System, by phone or SMS on 1715, by email, by post, or in person. The department's own FAQ lists the complaint types it accepts — non-registration of an FIR, faulty investigation, bribery or corruption, illegal detention or custody, false FIR registration, and other matters of police behaviour or performance — and states plainly that filing is completely free of charge. Keep your CNIC number ready, because the cell asks complainants to mention it, and keep any FIR copy, application receipt or officer name and station detail that supports your account.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open igpcms.sindhpolice.gov.pk yourself by typing the address, rather than following a forwarded link.",
          "Register or log in as the portal directs, then choose the complaint category that matches your grievance.",
          "Write the facts in order: station, date, officers involved if known, and what happened when you approached the station.",
          "Attach copies of supporting documents where the form allows, and submit.",
          "Save the reference number the system gives you; use it to track progress on the portal or when you call 1715.",
        ],
      },
      {
        type: "paragraph",
        text: "If you have no internet access, the same grievance can be raised by calling or messaging 1715, by visiting the nearest police station, or by sending a written complaint to the Central Police Office on I.I. Chundrigar Road, Karachi. Keep the reference number: escalation later depends on showing when you first complained.",
      },
      { type: "heading", level: 2, text: "Character and residence verification through PRVS" },
      {
        type: "paragraph",
        text: "PRVS, linked from the Online Public Services section of the Sindh Police website as Police Verification, handles new applications, renewals and tracking in one place. A new application starts by choosing nationality and purpose — purposes include visa, immigration, employment, general verification and residence verification — then entering your CNIC and completing the personal, address and witness details the form asks for, with document uploads such as a photograph and address proof. When you submit, note the Case ID carefully: tracking asks for your CNIC together with that Case ID, and without it you cannot follow the application online.",
      },
      {
        type: "paragraph",
        text: "Renewal is narrower than a fresh application. The portal allows renewing an existing certificate only when the previous case is completed or the certificate was issued, and it is at least six months old; if your earlier certificate is younger than that, or the case never completed, expect to apply afresh. The purpose and country selected at the start shape the certificate issued, so check them before submitting.",
      },
      { type: "heading", level: 2, text: "What you need before you start" },
      {
        type: "list",
        items: [
          "For a complaint: your CNIC number, the police station and date involved, and copies of any FIR, application or receipt you already hold.",
          "For verification: your CNIC, a recent photograph, proof of your current address, and details of the witnesses or guarantors the form requests.",
          "For tracking either service: the reference number or Case ID issued when you submitted.",
          "A mobile number you actually use, so the department can contact you for clarification.",
        ],
      },
      { type: "heading", level: 2, text: "Warnings worth taking seriously" },
      {
        type: "callout",
        tone: "warning",
        text: "1715 is a complaint line, not an emergency number. If someone is in danger now, call police emergency 15 first and complain later.",
      },
      {
        type: "paragraph",
        text: "Only trust addresses ending in sindhpolice.gov.pk for these services. Lookalike sites and forwarded messages that ask for your CNIC plus an online payment are a known scam pattern around police certificates; the department does not need your bank password, card PIN or one-time code for a complaint or a verification application. Likewise, anyone who promises to register your FIR or issue your certificate faster in exchange for cash is not acting for Sindh Police — a bribe demand is itself one of the complaint categories the IGP cell exists to receive.",
      },
    ],
    stepsEn: [
      "For a conduct complaint, open igpcms.sindhpolice.gov.pk, register, choose the category, state the facts with your CNIC, and save the reference number.",
      "Without internet, call or SMS 1715, or send a written complaint to the Central Police Office, I.I. Chundrigar Road, Karachi.",
      "For a character or residence certificate, open prvs.sindhpolice.gov.pk from the Online Public Services section of sindhpolice.gov.pk.",
      "Choose nationality and purpose, enter your CNIC, complete the form and uploads, and note the Case ID.",
      "Track a verification application with your CNIC and Case ID on the PRVS home page.",
    ],
    inputs: [
      "CNIC number (complaints and verification)",
      "Police station, date and supporting documents for a conduct complaint",
      "Photograph, address proof and witness details for verification",
      "Reference number or Case ID for tracking",
    ],
    warnings: [
      "1715 is not an emergency number — dial 15 in an emergency.",
      "No website completes a brand-new FIR from home; a report still requires police verification at station level.",
      "Use only sindhpolice.gov.pk addresses; never pay a middleman or share an OTP for a certificate or complaint.",
    ],
    helpline: "1715",
    faqs: [
      {
        q: "How do I complain if a Sindh police station will not register my FIR?",
        a: "Use the IGP Complaint Management System at igpcms.sindhpolice.gov.pk or call/SMS 1715. Non-registration of an FIR is one of the complaint categories the cell lists, and filing is free. Keep the reference number for tracking.",
      },
      {
        q: "Can I register a new FIR online in Sindh?",
        a: "No. The online systems handle conduct complaints and verification certificates. A fresh crime report still has to be taken up and verified by police before a formal FIR is registered.",
      },
      {
        q: "Where do I apply for a Sindh Police character certificate?",
        a: "On PRVS at prvs.sindhpolice.gov.pk, linked as Police Verification from the Online Public Services section of sindhpolice.gov.pk. Choose your purpose, enter your CNIC and complete the form.",
      },
      {
        q: "How do I track my police verification application?",
        a: "On the PRVS home page, enter your CNIC number and the Case ID issued at submission, then use the track option. Without the Case ID the online tracking cannot identify your application.",
      },
      {
        q: "What is the difference between 15 and 1715?",
        a: "15 is the police emergency number for danger happening now. 1715 is the IGP complaint helpline for grievances about police conduct, such as a refused FIR or a bribe demand.",
      },
      {
        q: "Why are there two separate Sindh Police online systems?",
        a: "They do different jobs: the IGP Complaint Management System handles grievances about police conduct, while PRVS issues character and residence verification certificates about you. Choosing the right door first is the most useful step.",
      },
      {
        q: "Which portal do I use — igpcms or prvs.sindhpolice.gov.pk?",
        a: "Use igpcms.sindhpolice.gov.pk for a conduct complaint such as non-registration of an FIR or a bribe demand, and prvs.sindhpolice.gov.pk for a character or residence certificate for visa, immigration, employment or general verification.",
      },
      {
        q: "What should I keep ready before filing a Sindh Police complaint?",
        a: "Your CNIC number, the police station and date involved, and copies of any FIR, application receipt or officer details you hold. Save the reference number the system gives you for tracking.",
      },
    ],
    related: ["sindh-safe-cities-authority", "sindh-ombudsman-complaint", "pdma-sindh", "sindh-high-court-cause-list"],
    keywords: "Sindh Police complaint 1715 IGPCMS character certificate PRVS police verification FIR not registered",
    sources: [
      { label: "Sindh Police — official website", href: "https://www.sindhpolice.gov.pk/" },
      { label: "IGP Complaint Management System — FAQs", href: "https://igpcms.sindhpolice.gov.pk/faqs" },
      { label: "Police Record Verification System (PRVS)", href: "https://prvs.sindhpolice.gov.pk/" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: sindhpolice.gov.pk, igpcms.sindhpolice.gov.pk`,
  },
  {
    slug: "sbca-e-permit",
    path: "/institution/sbca-e-permit/",
    portal: "sindh",
    name: "SBCA e-Permit — Building Plan Approval & Verification",
    shortName: "SBCA e-Permit",
    dept: "Sindh Building Control Authority (SBCA)",
    category: "land",
    mode: "B",
    isNew: true,
    officialUrl: "https://www.sbca.gos.pk/",
    officialLabel: "sbca.gos.pk",
    blurb:
      "SBCA construction permits through the Single Window Facility: how owners apply through licensed professionals, and how buyers verify a project.",
    title: "SBCA e-Permit & Building Approval Check | PakPortalOnline",
    description:
      "Apply for an SBCA construction permit through the Single Window Facility, track your file, and verify approved plans and sale NOCs at sbca.gos.pk.",
    h1: "SBCA e-permit: building plan approval, tracking and project verification",
    intro: [
      "The Sindh Building Control Authority approves building plans and construction permits in Karachi and other areas under its jurisdiction, and its digital Single Window Facility is now the front door for residential permit cases. This guide explains who actually submits a case, what a buyer should verify before booking a flat, and where SBCA approval does not apply at all.",
    ],
    quickFacts: [
      { label: "Authority", value: "Sindh Building Control Authority (SBCA)" },
      { label: "Official website", value: "sbca.gos.pk" },
      { label: "Permit route", value: "Single Window Facility / e-permit" },
      { label: "Who submits", value: "Owner or attorney through a licensed architect/engineer" },
      { label: "Buyer check", value: "Approved plans, public sale projects, permit QR code" },
    ],
    sections: [
      { type: "heading", level: 2, text: "What SBCA approval actually covers" },
      {
        type: "paragraph",
        text: "SBCA is the regulator that checks whether a proposed building conforms to the Karachi Building and Town Planning Regulations before construction begins. Its approval is about the building itself — the plan, the floors, the use and the safety of the structure — not about who owns the land. A clear title with no approved plan, and an approved plan on disputed land, are both problems, and they are solved in different offices. An SBCA document is not proof of ownership, and a sale deed is not permission to build.",
      },
      {
        type: "paragraph",
        text: "Jurisdiction matters just as much. Areas such as DHA Karachi and cantonments have their own approving authorities, so a plot inside those boundaries does not go to SBCA at all. Before preparing any file, confirm which authority governs the plot; submitting to the wrong one wastes the professional fees you will already have paid your architect.",
      },
      { type: "heading", level: 2, text: "How the e-permit and Single Window route works" },
      {
        type: "paragraph",
        text: "Under SBCA's automated construction permit procedure, a residential case is forwarded by the lessor or concerned agency through the portal, verified by the planning agency through the same system, and then submitted online by a licensed professional with fees paid through e-payment. The Single Window Facility prescreens and processes Category-I residential building plans, with exceptions the regulations name, such as plots falling under Clause 25-9 and Katchi Abadi plots, which are referred to the concerned district office instead. SBCA also publishes pre-approved designs for relevant plot types, which can shorten the design stage for a standard house.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Confirm the plot falls under SBCA jurisdiction and that the proposed use matches the approved layout plan.",
          "Engage a licensed architect or engineer; the owner or attorney applies through that professional, not as a walk-in individual file.",
          "Arrange forwarding from the lessor or society and planning verification through the portal where your case requires it.",
          "Submit the proposal online in the format SBCA specifies, with ownership documents and the owner's or attorney's CNIC.",
          "Pay the assessed fees through the e-payment route the portal shows, and keep the challan record.",
          "Answer any objections raised during scrutiny, then track the file until the permit is issued.",
        ],
      },
      {
        type: "paragraph",
        text: "Fees depend on the category and size of the proposal, so this guide deliberately does not print an amount: the figure that matters is the one assessed on your own case in the portal. Timelines quoted by agents deserve the same caution: an incomplete file or unanswered objections stop the clock in practice.",
      },
      { type: "heading", level: 2, text: "Verifying a project before you book a flat or plot" },
      {
        type: "paragraph",
        text: "For buyers, SBCA's public tools are as important as the permit route. The website publishes approved building plans searchable by plot or file number, lists of public sale projects holding an NOC for sale and advertisement, e-tracking for a permit file's stage, and lists of illegal societies. Construction permits also carry a QR code, introduced so the public can distinguish legal construction from illegal work and pull up project information by scanning it. A builder who cannot show matching approved plan and sale NOC is asking you to carry a risk the registers can settle.",
      },
      {
        type: "paragraph",
        text: "Compare documents against reality, not just against each other. If the approved plan shows fewer floors than the building being marketed, the extra floors are unauthorised however polished the brochure looks. If the project appears on an illegal list, or the NOC belongs to a different plot, walk away and verify independently at SBCA before paying any booking amount.",
      },
      { type: "heading", level: 2, text: "Documents and details to keep ready" },
      {
        type: "list",
        items: [
          "Property ownership documents for the plot, and the valid CNIC of the owner or attorney.",
          "Proposed plans prepared by your licensed architect or engineer, in the sets and format SBCA requires.",
          "Forwarding letter from the lessor, society or concerned agency where the procedure requires it.",
          "For verification: the plot or file number, project name, and the builder's NOC number if one is claimed.",
          "E-payment challan records for every fee paid on the case.",
        ],
      },
      { type: "heading", level: 2, text: "Complaints and cautions" },
      {
        type: "paragraph",
        text: "Illegal or unauthorised construction, and violations by builders, can be reported through SBCA's complaint channels published on sbca.gos.pk, including its smart complaint mechanism and mobile app route; start from the official website so you reach the genuine channel rather than a lookalike. Photographs, the exact plot address and any permit board displayed at the site make a complaint actionable. Never pay an intermediary who promises an approval outside the portal, and never begin construction on the strength of a verbal assurance — the permit, with its QR code, is the document that protects you when a neighbour, buyer or inspector asks questions later.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "An SBCA approval is not a title document, and a sale deed is not a building permit. Verify both, in their own offices, before building or buying.",
      },
    ],
    stepsEn: [
      "Confirm SBCA jurisdiction for the plot and that the proposed use matches the approved layout plan.",
      "Engage a licensed architect or engineer to prepare and submit the proposal.",
      "Complete lessor forwarding and planning verification through the portal where required.",
      "Submit online with ownership documents and CNIC, and pay assessed fees by e-payment.",
      "Clear objections, track the file on sbca.gos.pk, and keep the issued permit with its QR code.",
    ],
    inputs: [
      "Ownership documents and owner/attorney CNIC",
      "Plans by a licensed architect or engineer",
      "Lessor or society forwarding where required",
      "Plot/file number and NOC details for buyer verification",
    ],
    warnings: [
      "DHA and cantonment areas have their own approving authorities; SBCA does not cover them.",
      "Do not rely on a fee or timeline quoted by an agent — use the amount assessed on your case in the portal.",
      "Match approved floors and NOC plot details against what is being sold before booking.",
    ],
    faqs: [
      {
        q: "Can I apply for an SBCA construction permit myself online?",
        a: "The owner or attorney applies through a licensed architect or engineer under the automated Single Window procedure. The professional submits the proposal online after lessor forwarding and planning verification where required.",
      },
      {
        q: "How do I check whether a Karachi building project is SBCA approved?",
        a: "Use sbca.gos.pk: search approved building plans by plot or file number, check the public sale projects list for the sale NOC, and scan the permit QR code where one is displayed. Match plot, project and floors.",
      },
      {
        q: "Does SBCA approval prove I own the plot?",
        a: "No. SBCA approves the building plan against building regulations. Ownership is a separate land-record matter and must be verified separately.",
      },
      {
        q: "What does the QR code on an SBCA permit do?",
        a: "SBCA issues QR-coded construction permits so the public can obtain project information and distinguish legal construction from illegal work by scanning the code.",
      },
      {
        q: "My plot is in DHA Karachi. Do I need SBCA approval?",
        a: "No. DHA and cantonment areas have their own approving authorities. Confirm jurisdiction before preparing a file so you apply to the right office.",
      },
      {
        q: "Where is an SBCA building permit case submitted?",
        a: "Through SBCA's Single Window Facility / e-permit route linked from sbca.gos.pk, after confirming SBCA jurisdiction for the plot and that the proposed use matches the approved layout plan.",
      },
      {
        q: "Why does a licensed architect or engineer submit the SBCA case?",
        a: "The owner or attorney acts through a licensed architect or engineer who prepares and submits the proposal, with ownership documents and CNIC, lessor forwarding where required, and assessed fees paid by e-payment.",
      },
      {
        q: "Which details should a buyer match before booking an SBCA-approved project?",
        a: "The plot or file number and NOC details, and the approved floors against what is actually being sold — keeping the issued permit with its QR code. DHA and cantonment areas sit under their own authorities, not SBCA.",
      },
    ],
    related: ["kmc-karachi", "sindh-excise-property-tax", "sindh-ombudsman-complaint", "sswmb-garbage-complaint"],
    keywords: "SBCA e-permit building plan approval Karachi Single Window Facility approved project NOC verification",
    sources: [
      { label: "Sindh Building Control Authority — official website", href: "https://www.sbca.gos.pk/" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: sbca.gos.pk`,
  },
  {
    slug: "kmc-karachi",
    path: "/institution/kmc-karachi/",
    portal: "sindh",
    name: "KMC Karachi — Municipal Services & 1339 Complaints",
    shortName: "KMC Karachi",
    dept: "Karachi Metropolitan Corporation (KMC)",
    category: "services",
    mode: "B",
    isNew: true,
    officialUrl: "https://kmc.gos.pk/",
    officialLabel: "kmc.gos.pk",
    blurb:
      "Karachi Metropolitan Corporation services, tenders and the 1339 citizen complaint portal for roads, drains, parks, parking and encroachments.",
    title: "KMC Karachi & 1339 Complaint Portal | PakPortalOnline",
    description:
      "Use kmc.gos.pk and the 1339 complaint portal for Karachi municipal problems. Know which issues belong to KMC and which belong to SSWMB or KWSC.",
    h1: "KMC Karachi: municipal services and the 1339 complaint portal",
    intro: [
      "The Karachi Metropolitan Corporation is the city's municipal governing body, responsible for major roads, drains, parks, parking, encroachment control and other city services, while garbage collection and water supply sit with separate authorities. This guide shows how to route a Karachi civic problem to the office that can actually fix it, using KMC's website and the 1339 complaint system.",
    ],
    quickFacts: [
      { label: "Body", value: "Karachi Metropolitan Corporation (KMC)" },
      { label: "Official website", value: "kmc.gos.pk" },
      { label: "Complaint portal", value: "1339.gos.pk (Citizen Complaint Information System)" },
      { label: "Head office", value: "M.A. Jinnah Road, Karachi" },
      { label: "Office hours", value: "Monday to Friday, 9:00 am to 5:00 pm (as published by KMC)" },
    ],
    sections: [
      { type: "heading", level: 2, text: "What KMC does — and what it does not" },
      {
        type: "paragraph",
        text: "Karachi's services are split across several bodies, and most failed complaints fail at the routing stage. KMC handles metropolitan functions: major roads and their repair, storm-water drains, large parks, charged parking, anti-encroachment drives, municipal utility charges and city hospitals and institutions under its control. Garbage lifting and disposal belong to the Sindh Solid Waste Management Board, and water supply and sewerage belong to the Karachi Water and Sewerage Corporation. A complaint about uncollected garbage filed against KMC, or a burst water main reported as a road problem, will travel between offices while the problem stays where it was.",
      },
      {
        type: "paragraph",
        text: "Town and district municipal corporations handle many neighbourhood-level functions, which is why the complaint system asks for your local council, town and union council before it asks what is wrong. Your union council decides which office receives the ticket. Cantonments and DHA answer to their own administrations.",
      },
      { type: "heading", level: 2, text: "Logging a complaint on the 1339 portal" },
      {
        type: "paragraph",
        text: "The Citizen Complaint Information System at 1339.gos.pk, linked from KMC's own website, gives one form for Karachi's local councils and the offices residents most often need. You select your local council, town and union council, enter your name and mobile number, choose the complaint domain that matches the responsible office, describe the fault and its exact location, and submit. The portal issues a ticket number, and its status page asks for that ticket number together with the password shown at submission, so save both before closing the tab.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Decide which body owns the problem: KMC or town for roads, drains, parks and encroachments; SSWMB for garbage; KWSC for water and sewerage.",
          "Open 1339.gos.pk and choose the log-complaint option.",
          "Select your local council, town and union council, then enter your name, mobile number and address details.",
          "Pick the complaint domain and description that match the fault, and write the exact location in plain words.",
          "Submit, then save the ticket number and password exactly as shown.",
          "Check progress later through the already-logged-complaint status page using the ticket number and password.",
        ],
      },
      {
        type: "paragraph",
        text: "A precise location beats a long complaint. Street, block, nearest landmark and a photograph where the form allows one help a field team find a broken drain cover or an encroached footpath without a round of phone calls. The portal does not promise a resolution time, so treat any timeframe quoted elsewhere with caution and use the ticket number for every follow-up instead of filing duplicates, which split the record.",
      },
      { type: "heading", level: 2, text: "Using the KMC website beyond complaints" },
      {
        type: "paragraph",
        text: "kmc.gos.pk is also where KMC publishes tenders, notifications, development projects, department information and a contact diary of its offices, along with transparency material such as asset and property records and the Karachi Development Map that the corporation has been putting online. Contractors looking for work should start from the tenders section and follow the instructions in each notice rather than relying on summaries circulating on social media. Residents who cannot resolve an issue through the ticket system can also use the Speak with Mayor form on the website, quoting the existing complaint number so the mayor's office can trace the file instead of starting a parallel one.",
      },
      {
        type: "paragraph",
        text: "KMC's E-KMC section signals the corporation's move to digitise collection and payment services. Until a specific charge is shown as payable through an official channel on the website, pay municipal dues only against a proper bill or challan through the channel printed on it, and keep the receipt. Anyone collecting cash at your door for a KMC charge without a verifiable bill should be turned away and reported through the complaint system.",
      },
      { type: "heading", level: 2, text: "What to keep ready" },
      {
        type: "list",
        items: [
          "Your local council, town and union council, and the exact street address of the problem.",
          "A mobile number you answer, for the field team's follow-up call.",
          "Photographs of the fault, encroachment or damaged facility where possible.",
          "For municipal utility charge queries, the consumer number printed on your bill.",
          "The 1339 ticket number and password for every follow-up.",
        ],
      },
      { type: "heading", level: 2, text: "Cautions for Karachi residents" },
      {
        type: "callout",
        tone: "warning",
        text: "Parking at a site KMC lists as free should cost nothing. Note the place, time and collector's details and complain through 1339 if a fee is demanded there.",
      },
      {
        type: "paragraph",
        text: "Check the official website before paying for parking, a tender document or any municipal service, because rates, lists and procedures change by notification and old screenshots keep circulating long after they expire. The same applies to job advertisements in KMC's name: verify them on kmc.gos.pk before sending documents or money to anyone. KMC does not need your bank password or one-time code to register a civic complaint, and no genuine officer will ask for either.",
      },
    ],
    stepsEn: [
      "Identify the responsible body first: KMC/town, SSWMB for garbage, or KWSC for water and sewerage.",
      "Open 1339.gos.pk and log the complaint with your council, town and union council.",
      "Describe the fault with its exact location and submit.",
      "Save the ticket number and password, and track status with them.",
      "Escalate with the ticket number through KMC's Speak with Mayor form if nothing moves.",
    ],
    inputs: [
      "Local council, town and union council",
      "Name, mobile number and exact location of the problem",
      "Photographs where possible",
      "Consumer number for municipal utility charge queries",
      "Ticket number and password for tracking",
    ],
    warnings: [
      "Garbage belongs to SSWMB and water/sewerage to KWSC; filing against the wrong body delays the fix.",
      "The 1339 portal does not promise a resolution time; avoid duplicate complaints and follow up with your ticket number.",
      "Pay municipal charges only against a verifiable bill through the channel printed on it.",
    ],
    faqs: [
      {
        q: "How do I complain about a broken road or drain in Karachi?",
        a: "Log it on the 1339 Citizen Complaint Information System at 1339.gos.pk, selecting your council, town and union council and the KMC domain, then save the ticket number and password for tracking.",
      },
      {
        q: "Does KMC collect Karachi's garbage?",
        a: "No. Garbage collection and disposal are the Sindh Solid Waste Management Board's job. KMC covers metropolitan functions such as major roads, drains, parks, parking and encroachments.",
      },
      {
        q: "Where does KMC publish tenders and notifications?",
        a: "On its official website, kmc.gos.pk, in the tenders and notifications sections. Follow the instructions in each notice and verify any advertisement circulating elsewhere against the website.",
      },
      {
        q: "How do I track a 1339 complaint?",
        a: "Use the already-logged-complaint status page on 1339.gos.pk with the ticket number and password issued when you submitted. Keep both safe; the status page requires them.",
      },
      {
        q: "What if my complaint is not resolved?",
        a: "Follow up with the ticket number, and escalate through the Speak with Mayor form on kmc.gos.pk quoting that number, rather than filing a duplicate complaint that splits the record.",
      },
      {
        q: "Can I escalate a KMC complaint if nothing moves?",
        a: "Yes — escalate with your 1339 ticket number through KMC's Speak with Mayor form, quoting the same ticket instead of filing duplicates. The portal does not promise a resolution time.",
      },
      {
        q: "Why identify the responsible body before filing a Karachi civic complaint?",
        a: "Filing against the wrong body delays the fix: KMC and towns handle major roads, drains, parks and encroachment, while garbage belongs to SSWMB and water and sewerage to KWSC.",
      },
      {
        q: "Which body handles garbage, water and roads in Karachi?",
        a: "SSWMB for garbage collection, KWSC for water and sewerage, and KMC or your town for major roads, drains, parks, parking and encroachment control. Log KMC matters on 1339.gos.pk with council, town and union council.",
      },
    ],
    related: ["sswmb-garbage-complaint", "sbca-e-permit", "sindh-excise-property-tax", "sindh-ombudsman-complaint"],
    keywords: "KMC Karachi Metropolitan Corporation 1339 complaint portal municipal services tenders parking encroachment",
    sources: [
      { label: "Karachi Metropolitan Corporation — official website", href: "https://kmc.gos.pk/" },
      { label: "1339 Citizen Complaint Information System", href: "https://1339.gos.pk/" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: kmc.gos.pk`,
  },
  {
    slug: "sswmb-garbage-complaint",
    path: "/institution/sswmb-garbage-complaint/",
    portal: "sindh",
    name: "SSWMB — Garbage Collection Complaint, Karachi & Sindh",
    shortName: "SSWMB Complaint",
    dept: "Sindh Solid Waste Management Board (SSWMB)",
    category: "utilities",
    mode: "B",
    isNew: true,
    officialUrl: "https://www.sswmb.gos.pk/",
    officialLabel: "sswmb.gos.pk",
    blurb:
      "Report uncollected garbage to SSWMB on helpline 1128, through its official complaint app, or on sswmb.gos.pk, with the details that get a truck sent.",
    title: "SSWMB Garbage Complaint Helpline 1128 | PakPortalOnline",
    description:
      "Report uncollected garbage in Karachi and other SSWMB areas on helpline 1128 or the SSWMB Complaints app. What details to give and how to escalate.",
    h1: "SSWMB garbage complaint: helpline 1128, app and website",
    intro: [
      "The Sindh Solid Waste Management Board runs garbage collection and disposal in Karachi and several other Sindh cities, largely through contractors it supervises. When waste piles up on your street, SSWMB — not KMC — is the body to report it to, and this guide covers its helpline, its official complaint app and the information that turns a complaint into a collection visit.",
    ],
    quickFacts: [
      { label: "Board", value: "Sindh Solid Waste Management Board (SSWMB)" },
      { label: "Helpline", value: "1128" },
      { label: "Official website", value: "sswmb.gos.pk" },
      { label: "Official app", value: "SSWMB Complaints Karachi (linked from SSWMB channels)" },
      { label: "Not SSWMB", value: "Water/sewerage (KWSC), roads and drains (KMC/towns)" },
    ],
    sections: [
      { type: "heading", level: 2, text: "Whose job your garbage actually is" },
      {
        type: "paragraph",
        text: "Karachi residents often blame the nearest municipal office for every civic failure, but solid waste has its own board. SSWMB was created under its own Act to manage collection, transfer and disposal, and it operates through contractors in Karachi's districts as well as in cities such as Hyderabad, Sukkur and Larkana. Door-to-door collection, street sweeping, lifting from collection points and transport to landfill sites fall under this system, while the road surface beneath the garbage, the drain beside it and the water line under it belong to other bodies. Reporting each problem to its owner is not bureaucratic pedantry; it is the difference between a ticket that reaches a contractor's route supervisor and one that circulates between offices.",
      },
      {
        type: "paragraph",
        text: "The distinction also matters inside a single street. A heap of household waste at a collection point is SSWMB's. Construction debris dumped by a builder, an encroached footpath, or a choked storm drain may need the town, KMC or the building authority instead, and the complaint system works better when you name the right problem rather than describing everything as garbage.",
      },
      { type: "heading", level: 2, text: "Ways to register a complaint" },
      {
        type: "paragraph",
        text: "SSWMB publishes helpline 1128 across its official channels as the number to register a complaint, promotes its SSWMB Complaints Karachi mobile app for Android and iOS, and carries a complaint route on sswmb.gos.pk. Whichever channel you choose, the content of the complaint decides its usefulness: district, town or union council, street and block, a nearby landmark, how long the waste has been sitting, and a photograph if the channel accepts one. A complaint that says only that an area is dirty gives a supervisor nothing to dispatch against; one that pins the exact collection point lets the contractor's vehicle be rerouted the same day.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Note the exact location: district, town or union council, street, block and nearest landmark.",
          "Take a clear photograph of the waste pile or missed collection point if you can do so safely.",
          "Call 1128, or open the official SSWMB Complaints app or the complaint route on sswmb.gos.pk.",
          "Describe the problem plainly — missed door-to-door collection, overflowing point, street not swept — and give your mobile number.",
          "Save any complaint or reference number you receive, with the date and time.",
          "If the waste is still there after a reasonable interval, follow up quoting the reference instead of starting a fresh complaint.",
        ],
      },
      { type: "heading", level: 2, text: "Making door-to-door collection work" },
      {
        type: "paragraph",
        text: "Where door-to-door collection operates, the system depends on households handing waste over at the collection time or placing it as the local arrangement requires, rather than dumping it at a corner after the vehicle has passed. Repeated corner dumping recreates the heap that residents then complain about, and it attracts more dumping. If your street has no regular collection at all, that is a service-coverage complaint worth raising as such, with the number of houses affected, instead of a one-day missed-lifting report. Shopkeepers and restaurants generating larger volumes should ask SSWMB or their town about the arrangement for commercial waste rather than overloading a household collection point.",
      },
      {
        type: "paragraph",
        text: "During Eid-ul-Azha and other peak periods, animal waste needs the special arrangements SSWMB announces each year through its official channels, including regional complaint cells. Use those announced routes during the festival instead of ordinary channels, and follow the board's instructions on where remains should be placed for lifting, because a bag left at the wrong point may not be on any vehicle's route.",
      },
      { type: "heading", level: 2, text: "What to keep ready" },
      {
        type: "list",
        items: [
          "District, town or union council, street, block and a landmark near the waste.",
          "A dated photograph of the pile or collection point.",
          "Your name and a mobile number the supervisor can call back.",
          "The complaint reference number and the date you first reported it.",
          "For a coverage problem, roughly how many houses or shops are affected.",
        ],
      },
      { type: "heading", level: 2, text: "Escalation and cautions" },
      {
        type: "paragraph",
        text: "If a complaint produces no lifting, escalate with evidence rather than volume: the reference number, dates, photographs and the names of any officers you spoke to. That record is what a district officer, the board's head office, or an outside forum such as the Sindh Ombudsman needs to act. Paying a private party who claims he can get your street cleaned through connections is money wasted; collection is a public service already funded through the system, and no genuine SSWMB complaint channel asks for your bank details, password or one-time code.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Download the complaint app only through SSWMB's official website or social channels, and check the publisher before installing. Copies using the board's name can harvest your location and contacts.",
      },
    ],
    stepsEn: [
      "Pin down the exact location and photograph the waste if possible.",
      "Call SSWMB helpline 1128, or use the official SSWMB Complaints app or sswmb.gos.pk.",
      "State district, town/union council, street and landmark, and leave your mobile number.",
      "Save the complaint reference and follow up with it if collection does not happen.",
      "Escalate with dates and photographs if the problem persists.",
    ],
    inputs: [
      "District, town/union council, street, block and landmark",
      "Photograph of the waste or collection point",
      "Name and mobile number",
      "Complaint reference number for follow-up",
    ],
    warnings: [
      "Water and sewerage belong to KWSC and roads/drains to KMC or towns; report each problem to its owner.",
      "Install the app only from SSWMB's official channels and verify the publisher.",
      "No genuine complaint channel asks for bank details, passwords or one-time codes.",
    ],
    helpline: "1128",
    faqs: [
      {
        q: "What is the SSWMB complaint helpline?",
        a: "1128. SSWMB publishes it across its official channels for registering garbage collection complaints, alongside its complaint app and website.",
      },
      {
        q: "Is there an official SSWMB complaint app?",
        a: "Yes, SSWMB Complaints Karachi, promoted by the board for Android and iOS. Reach it through SSWMB's official website or social channels and check the publisher before installing.",
      },
      {
        q: "Should I complain to KMC about uncollected garbage?",
        a: "No. Garbage collection and disposal are SSWMB's responsibility in Karachi and its other operating cities. KMC handles metropolitan functions such as major roads, drains and parks.",
      },
      {
        q: "What details make a garbage complaint effective?",
        a: "District, town or union council, street, block, a landmark, how long the waste has sat there, a photograph and your mobile number. Save the reference number for follow-up.",
      },
      {
        q: "What if SSWMB does not act on my complaint?",
        a: "Follow up quoting the reference number, then escalate with your dated record and photographs to the board's district or head office, or to the Sindh Ombudsman if the failure continues.",
      },
      {
        q: "How do I register a garbage complaint with SSWMB?",
        a: "Call helpline 1128, or use the official SSWMB Complaints app or sswmb.gos.pk. State district, town or union council, street and landmark, leave your mobile number, and save the complaint reference.",
      },
      {
        q: "Where should I install the SSWMB complaints app from?",
        a: "Only from SSWMB's official channels linked at sswmb.gos.pk, verifying the publisher — no genuine complaint channel asks for bank details, passwords or one-time codes.",
      },
      {
        q: "Can I report a water or sewerage problem to SSWMB?",
        a: "No — water and sewerage belong to KWSC, and roads and drains to KMC or towns. SSWMB runs garbage collection and disposal in Karachi and several other Sindh cities, so report each problem to its owner.",
      },
    ],
    related: ["kmc-karachi", "sindh-ombudsman-complaint", "pdma-sindh", "sbca-e-permit"],
    keywords: "SSWMB complaint 1128 garbage collection Karachi Sindh Solid Waste Management Board app",
    sources: [
      { label: "Sindh Solid Waste Management Board — official website", href: "https://www.sswmb.gos.pk/" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: sswmb.gos.pk`,
  },
  {
    slug: "sindh-safe-cities-authority",
    path: "/institution/sindh-safe-cities-authority/",
    portal: "sindh",
    name: "Sindh Safe Cities Authority — Cameras, e-Challan & Evidence",
    shortName: "Sindh Safe Cities",
    dept: "Sindh Safe Cities Authority (SSCA)",
    category: "services",
    mode: "B",
    isNew: true,
    isInfoOnly: true,
    officialUrl: "https://www.ssca.gos.pk/",
    officialLabel: "ssca.gos.pk",
    blurb:
      "What the Sindh Safe Cities Authority does: Karachi Safe City cameras, ANPR and dispatch, and why citizens cannot request footage directly.",
    title: "Sindh Safe Cities Authority Explained | PakPortalOnline",
    description:
      "SSCA runs Karachi Safe City cameras and dispatch under the 2019 Act. What it does, how evidence requests work, and where citizens should go instead.",
    h1: "Sindh Safe Cities Authority: what it does and what citizens can ask of it",
    intro: [
      "The Sindh Safe Cities Authority is the provincial body building technology-driven public safety systems in Sindh, starting with the Karachi Safe City Project's camera network and integrated command centre. It is not a public counter: there is no citizen portal for footage or challans, and this guide explains the authority's real role and the correct doors for the requests people bring to it.",
    ],
    quickFacts: [
      { label: "Authority", value: "Sindh Safe Cities Authority (SSCA)" },
      { label: "Legal basis", value: "Sindh Safe Cities Authority Act, 2019 (later amended)" },
      { label: "Official website", value: "ssca.gos.pk" },
      { label: "Flagship project", value: "Karachi Safe City Project, Phase-1" },
      { label: "Citizen lookup", value: "None — no public footage or challan portal" },
    ],
    sections: [
      { type: "heading", level: 2, text: "An authority behind the cameras, not a service counter" },
      {
        type: "paragraph",
        text: "SSCA was established under the Sindh Safe Cities Authority Act, 2019 as the apex provincial body for modern, technology-driven public safety systems. Its own description centres on an integrated Command, Control, Communication and Surveillance framework: cameras watch key corridors, software flags vehicles and incidents, and a control room dispatches response vehicles. That makes SSCA an infrastructure and operations authority supporting Sindh Police, rather than a department where a citizen files an application, pays a fee or collects a document. Understanding that single point prevents most wasted effort around this institution.",
      },
      {
        type: "paragraph",
        text: "The flagship Karachi Safe City Project is being built in phases. SSCA describes Phase-1 as a deployment of ANPR (number-plate recognition), facial-recognition and PTZ cameras across pole sites covering areas such as the Red Zone and the airport corridor, monitored from an integrated command and control centre at the Central Police Office, with expansion to other Sindh cities such as Hyderabad, Sukkur, Larkana, Shaheed Benazirabad and Mirpurkhas described as upcoming. Camera counts and coverage change as phases complete, so treat any fixed number circulating online as a snapshot, not a permanent fact.",
      },
      { type: "heading", level: 2, text: "The services SSCA lists — and who they serve" },
      {
        type: "paragraph",
        text: "The authority's published services are aimed at law enforcement. Live monitoring combines ANPR, facial recognition, intelligent traffic and PTZ cameras, with alerts integrated against excise and law-enforcement data and dispatched to emergency response vehicles through a computer-aided dispatch system. Its evidence-search service assists investigating officers by providing digital evidence and video footage for cases, and its downloads include an evidence search form for requesting a search of video evidence and digital records from the control centre. The form's existence does not make footage a public product: the request route runs through the investigating officer on a registered case, because the material is evidence, with chain-of-custody and privacy consequences.",
      },
      {
        type: "list",
        items: [
          "Live monitoring and alerts: for police control rooms and response vehicles, not public viewing.",
          "Computer-aided dispatch: routes emergency response vehicles to incidents flagged by the system.",
          "Evidence search: footage and digital records supplied to investigating officers for cases.",
          "Arming and disarming records: controlled services for authorised law-enforcement units.",
        ],
      },
      { type: "heading", level: 2, text: "Where citizens should actually go" },
      {
        type: "paragraph",
        text: "If a crime has happened and you believe a Safe City camera may have captured it, the practical route is the police station: get the incident recorded, ideally in an FIR, and ask the investigating officer to request the footage through the evidence-search channel while recordings still exist. Time matters, because surveillance systems overwrite older material; a request made weeks later may find nothing left to retrieve. Note the exact location, date and time window, and direction of travel of any vehicle involved, since an officer searching hours of footage across many cameras needs a narrow window to work with.",
      },
      {
        type: "paragraph",
        text: "Traffic matters follow their own systems. A Karachi e-challan is checked through Sindh Police's TRACS system, not through SSCA, and a complaint about police conduct belongs to the IGP complaint cell on 1715. SSCA's website is the right place for the authority's projects, downloads, tenders and job advertisements, and its office is at the Central Police Office on I.I. Chundrigar Road, Karachi, but arriving there expecting a public counter for footage will end in redirection to a police station.",
      },
      { type: "heading", level: 2, text: "What to keep ready if footage may matter" },
      {
        type: "list",
        items: [
          "The FIR or station report reference for the incident.",
          "Exact location, date and the narrowest time window you can honestly give.",
          "Vehicle registration, colour and direction of travel, or a description of the persons involved.",
          "The investigating officer's name and station, for follow-up on the evidence request.",
          "Your CNIC and a mobile number for the station's record.",
        ],
      },
      { type: "heading", level: 2, text: "Cautions around cameras and challans" },
      {
        type: "callout",
        tone: "warning",
        text: "Anyone offering to sell you Safe City footage, delete a camera record, or clear a challan for cash is running a fraud. Footage moves only through investigating officers, and challans only through official police systems.",
      },
      {
        type: "paragraph",
        text: "Be equally careful with messages claiming a camera has fined you and demanding payment through a link. Verify any traffic challan on the official TRACS system using your own details, typed by you, before paying anything. SSCA does not collect money from citizens through forwarded links, and its genuine website is ssca.gos.pk; job and tender notices should be confirmed there rather than through agents who charge for forms the authority publishes free.",
      },
    ],
    stepsEn: [
      "For an incident a camera may have captured, report it at the police station and get it recorded.",
      "Give the investigating officer the exact location, date, time window and vehicle or person details.",
      "Ask the officer to request footage through SSCA's evidence-search channel promptly, before recordings are overwritten.",
      "Check traffic challans on Sindh Police TRACS, not through SSCA.",
      "Use ssca.gos.pk for the authority's projects, downloads, tenders and jobs.",
    ],
    inputs: [
      "FIR or station report reference",
      "Exact location, date and narrow time window",
      "Vehicle or person description",
      "Investigating officer and station details",
    ],
    warnings: [
      "There is no public portal for Safe City footage or challans; footage is supplied to investigating officers as evidence.",
      "Act quickly — surveillance recordings are overwritten over time.",
      "Never pay anyone promising footage, record deletion or challan clearance.",
    ],
    faqs: [
      {
        q: "Can I get Karachi Safe City camera footage of an incident?",
        a: "Not directly. SSCA's evidence-search service supplies footage to investigating officers. Report the incident at the police station, get it recorded, and ask the investigating officer to request the footage promptly.",
      },
      {
        q: "Does SSCA issue traffic e-challans?",
        a: "No. Karachi traffic challans are checked through Sindh Police's TRACS system. SSCA operates cameras, monitoring and dispatch that support policing.",
      },
      {
        q: "What is the Karachi Safe City Project?",
        a: "SSCA's flagship multi-phase project: ANPR, facial-recognition and PTZ cameras across key Karachi corridors, monitored from an integrated command centre, with other Sindh cities described as upcoming phases.",
      },
      {
        q: "Where is SSCA's office and website?",
        a: "Its office is at the Central Police Office, I.I. Chundrigar Road, Karachi, and its official website is ssca.gos.pk, which carries projects, downloads, tenders and jobs.",
      },
      {
        q: "Someone offered to delete my camera record for money. Is that possible?",
        a: "No. That is a fraud pattern. Footage is evidence handled through investigating officers, and no genuine channel sells deletion or challan clearance.",
      },
      {
        q: "How does camera footage reach an investigation in Karachi?",
        a: "Report the incident at the police station, give the investigating officer the exact location, date, time window and vehicle or person details, and ask the officer to request footage through SSCA's evidence-search channel. There is no public footage portal.",
      },
      {
        q: "Why act quickly if Safe City footage may matter?",
        a: "Surveillance recordings are overwritten over time, so the investigating officer's request to SSCA should go promptly, before the relevant recording is lost.",
      },
      {
        q: "Which portal checks a Karachi traffic challan — SSCA or TRACS?",
        a: "Sindh Police TRACS, not SSCA. The Safe Cities Authority builds the camera network and command centre; it issues no challans and offers no citizen lookup.",
      },
    ],
    related: ["sindh-police-services", "pdma-sindh", "sindh-ombudsman-complaint", "sindh-high-court-cause-list"],
    keywords: "Sindh Safe Cities Authority SSCA Karachi Safe City cameras ANPR evidence footage e-challan",
    sources: [
      { label: "Sindh Safe Cities Authority — official website", href: "https://www.ssca.gos.pk/" },
      { label: "SSCA — About and services", href: "https://www.ssca.gos.pk/about.html" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: ssca.gos.pk`,
  },
  {
    slug: "pdma-sindh",
    path: "/institution/pdma-sindh/",
    portal: "sindh",
    name: "PDMA Sindh — Disaster Alerts, Helpline 1736 & Relief",
    shortName: "PDMA Sindh",
    dept: "Provincial Disaster Management Authority, Sindh",
    category: "services",
    mode: "B",
    isNew: true,
    officialUrl: "https://pdma.gos.pk/",
    officialLabel: "pdma.gos.pk",
    blurb:
      "PDMA Sindh disaster advisories, emergency helpline 1736, monsoon and flood information, and how relief and damage reporting actually work.",
    title: "PDMA Sindh Helpline 1736 & Disaster Alerts | PakPortalOnline",
    description:
      "PDMA Sindh official alerts and helpline 1736 for disasters. Rescue is 1122. How advisories, district authorities and relief reporting work.",
    h1: "PDMA Sindh: disaster advisories, helpline 1736 and relief information",
    intro: [
      "The Provincial Disaster Management Authority is Sindh's official body for disaster preparedness, response coordination and relief, publishing weather advisories, situation reports and risk maps for floods, drought, heatwaves and other hazards. This guide separates its helpline from rescue services and explains where a household reports damage or seeks help during an emergency.",
    ],
    quickFacts: [
      { label: "Authority", value: "Provincial Disaster Management Authority (PDMA), Sindh" },
      { label: "Official website", value: "pdma.gos.pk" },
      { label: "PDMA emergency helpline", value: "1736" },
      { label: "Rescue service", value: "Sindh Emergency Rescue Service 1122" },
      { label: "Published material", value: "Advisories, situation reports, GIS maps, risk atlases, plans" },
    ],
    sections: [
      { type: "heading", level: 2, text: "Coordination at provincial level, response at district level" },
      {
        type: "paragraph",
        text: "PDMA Sindh is responsible for disaster management within the province: planning before a hazard strikes, coordinating departments and districts while it unfolds, and organising relief and recovery afterwards. The authority sits in Karachi, but the first administrative response to a flooded village or a collapsed house is local — the district administration and its District Disaster Management Authority, supported by rescue services, police, health teams and the armed forces where called in. A citizen who understands that chain reports an incident to the nearest authority first and treats PDMA's channels as the provincial escalation and information layer, rather than waiting for Karachi to discover a local emergency.",
      },
      {
        type: "paragraph",
        text: "That structure also explains what PDMA's website is for. It publishes alerts and weather advisories, monsoon situation reports, disaster management plans, hazard risk atlases and GIS maps, training and awareness material, and reports on past disasters. During a monsoon or flood, those publications are the verified provincial picture against which rumours on social media should be checked, because old flood photographs recirculate every season and can send families fleeing from, or into, the wrong places.",
      },
      { type: "heading", level: 2, text: "Which number to call" },
      {
        type: "paragraph",
        text: "PDMA's own guidance gives its Emergency Helpline as 1736 for reporting a disaster, with the local District Disaster Management Authority as the district contact, and the Sindh Emergency Rescue Service on 1122 for incident response. The practical order matters: if people are trapped, injured or in immediate danger, rescue comes first on 1122, and police emergency remains 15. Helpline 1736 is for reporting a disaster situation and seeking provincial assistance or information, not a substitute for an ambulance or a rescue team already able to reach you.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "If life is in immediate danger, call Rescue 1122 first; for a crime or security emergency, call police 15.",
          "Report the disaster situation to your district administration or District Disaster Management Authority, with exact location and scale.",
          "Use PDMA helpline 1736 to report a disaster or seek provincial-level assistance and information.",
          "Follow advisories on pdma.gos.pk and PDMA's official social channels, not forwarded screenshots.",
          "Keep CNICs, property documents and photographs of damage safe for any later relief or compensation survey.",
        ],
      },
      { type: "heading", level: 2, text: "Relief, damage surveys and compensation" },
      {
        type: "paragraph",
        text: "After a major disaster, relief distribution and damage assessment are organised through district administrations, with PDMA coordinating provincial resources and publishing situation and damage reports. Households are typically recorded through local surveys rather than a self-service website where an individual claims cash, so the household's job is to be visible to that survey: report the damage to the local administration, keep identity and property documents ready, photograph damage before clearing it where safe, and note the names and dates of any survey team that visits. Announcements about compensation, housing support or cash assistance should be verified on pdma.gos.pk or through the district administration, because disaster seasons attract fraudulent registration drives that collect CNIC copies and fees for schemes that do not exist.",
      },
      {
        type: "paragraph",
        text: "Preparedness material is the quieter half of PDMA's work and the half most worth using before an emergency. Its training and education resources, hazard maps and district plans show which areas flood, which routes stay open and what precautions apply to heatwaves, drought and other Sindh hazards. A family in a flood-prone taluka that has read its district plan in a dry month will make faster, calmer decisions than one meeting the information for the first time in rising water.",
      },
      { type: "heading", level: 2, text: "What to keep ready in disaster season" },
      {
        type: "list",
        items: [
          "CNICs and essential documents in a waterproof pouch, with phone photographs as backup.",
          "Your district administration and nearest rescue contact, saved in your phone before you need them.",
          "A torch, power bank, drinking water and basic medicines for the first day of any disruption.",
          "Photographs of your house, livestock and belongings taken in normal times, to support any later damage claim.",
          "The official PDMA website and helpline 1736, rather than numbers from forwarded messages.",
        ],
      },
      { type: "heading", level: 2, text: "Cautions" },
      {
        type: "callout",
        tone: "warning",
        text: "No genuine relief registration charges a fee or asks for your bank password or one-time code. Verify any scheme on pdma.gos.pk or through your district administration before handing over documents.",
      },
      {
        type: "paragraph",
        text: "Treat viral flood videos and casualty figures as unverified until PDMA or the district administration confirms them, and do not forward alarming material that could stampede a neighbourhood. Equally, do not ignore an official advisory because the sky looks clear locally: riverine and flash flooding in Sindh is often decided by rain far upstream, which is precisely what provincial advisories exist to warn about.",
      },
    ],
    stepsEn: [
      "Call Rescue 1122 first if life is in immediate danger; police emergency is 15.",
      "Report the situation to your district administration or District Disaster Management Authority.",
      "Use PDMA helpline 1736 for disaster reporting and provincial assistance.",
      "Follow advisories and situation reports on pdma.gos.pk.",
      "Preserve documents and damage photographs for relief surveys.",
    ],
    inputs: [
      "Exact location and scale of the incident",
      "CNIC and household details for relief surveys",
      "Property documents and damage photographs",
      "A working mobile number for follow-up",
    ],
    warnings: [
      "1736 reports disasters and seeks assistance; immediate rescue is 1122 and police emergency is 15.",
      "Relief is recorded through district surveys, not a cash-claim website; beware fee-charging registration frauds.",
      "Verify viral disaster material against PDMA advisories before acting on it.",
    ],
    helpline: "1736",
    faqs: [
      {
        q: "What is the PDMA Sindh helpline?",
        a: "1736, PDMA's emergency helpline for reporting a disaster and seeking provincial assistance. For immediate rescue call 1122, and for police emergency call 15.",
      },
      {
        q: "Where do I read official flood and weather advisories for Sindh?",
        a: "On pdma.gos.pk, which publishes alerts, weather advisories, monsoon situation reports, GIS maps and risk atlases, and through PDMA's official social channels.",
      },
      {
        q: "How does a flood-affected household get relief?",
        a: "Through the district administration's relief and damage-survey process, coordinated provincially by PDMA. Report damage locally, keep CNIC and property documents ready, and photograph damage where safe.",
      },
      {
        q: "Is there a website where I claim disaster compensation myself?",
        a: "No self-service cash-claim portal is published. Relief and compensation follow official announcements and district surveys; verify any scheme on pdma.gos.pk before giving documents to anyone.",
      },
      {
        q: "What does PDMA publish besides emergency news?",
        a: "Disaster management plans, hazard risk atlases, GIS and assessment maps, training and awareness material, and annual and monsoon reports, all on its official website.",
      },
      {
        q: "Can I call PDMA 1736 instead of Rescue 1122 in an emergency?",
        a: "No — 1736 is for disaster reporting and provincial assistance. If life is in immediate danger call Sindh Emergency Rescue Service 1122 first; police emergency is 15.",
      },
      {
        q: "Why verify viral flood or weather messages before acting?",
        a: "PDMA Sindh publishes official advisories, situation reports and risk maps on pdma.gos.pk for floods, drought and heatwaves — check viral disaster material against those advisories before acting on it.",
      },
      {
        q: "Which number do I call — 1736, 1122 or 15?",
        a: "1122 for immediate rescue, 15 for police emergency, and PDMA helpline 1736 for disaster reporting and provincial assistance, alongside reporting to your district administration or District Disaster Management Authority.",
      },
    ],
    related: ["sindh-police-services", "sswmb-garbage-complaint", "kmc-karachi", "sindh-ombudsman-complaint"],
    keywords: "PDMA Sindh helpline 1736 disaster flood advisory relief Rescue 1122 monsoon situation report",
    sources: [
      { label: "PDMA Sindh — official website", href: "https://pdma.gos.pk/" },
      { label: "PDMA Sindh — frequently asked questions", href: "https://pdma.gos.pk/frequently-asked-questions/" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: pdma.gos.pk`,
  },
  {
    slug: "sindh-ombudsman-complaint",
    path: "/institution/sindh-ombudsman-complaint/",
    portal: "sindh",
    name: "Sindh Ombudsman (Mohtasib) — Complaint Against a Department",
    shortName: "Sindh Ombudsman",
    dept: "Provincial Ombudsman (Mohtasib), Sindh",
    category: "complaints",
    mode: "B",
    isNew: true,
    officialUrl: "https://mohtasibsindh.gov.pk/",
    officialLabel: "mohtasibsindh.gov.pk",
    blurb:
      "Complain free to the Sindh Ombudsman about maladministration by a Sindh government department, online, by email, post or in person.",
    title: "Sindh Ombudsman Complaint Online, Free | PakPortalOnline",
    description:
      "File a free complaint with the Provincial Ombudsman Sindh online, by email or Form A. Who can complain, the 3-month limit and documents needed.",
    h1: "Sindh Ombudsman: free complaint against a Sindh government department",
    intro: [
      "The Provincial Ombudsman (Mohtasib) Sindh investigates maladministration by departments, commissions, corporations and institutions of the Government of Sindh, free of charge. This guide covers who can complain, the time limit, the online and paper routes, and the matters the Ombudsman cannot take up, so a grievance is filed in the forum that can actually decide it.",
    ],
    quickFacts: [
      { label: "Office", value: "Provincial Ombudsman (Mohtasib), Sindh" },
      { label: "Official website", value: "mohtasibsindh.gov.pk" },
      { label: "Online complaints", value: "complaints.mohtasibsindh.gov.pk" },
      { label: "Cost", value: "Free of charge" },
      { label: "Time limit", value: "Ordinarily within 3 months of the grievance" },
    ],
    sections: [
      { type: "heading", level: 2, text: "What the Ombudsman can investigate" },
      {
        type: "paragraph",
        text: "Any person aggrieved by the actions of a functionary of a Sindh government department, commission, corporation or institution controlled by the Government of Sindh can lodge a complaint. In practice that covers the familiar catalogue of maladministration: unreasonable delay, neglect, refusal to act, injustice, discrimination and corruption in provincial offices. The Ombudsman's mandate is to diagnose, redress and rectify injustice done through maladministration, which makes the office a remedy against the provincial administration itself rather than against private parties. A dispute with a shopkeeper, a landlord or a private employer does not become an Ombudsman case merely because it is unfair.",
      },
      {
        type: "paragraph",
        text: "Jurisdiction has edges that save everyone time when respected. Federal bodies operating in Sindh belong to the Wafaqi Mohtasib, not the provincial Ombudsman. Matters already before a court, and a government employee's own service grievances, are outside the office's remit. And the Ombudsman expects you to have approached the concerned department's higher authorities first: a complaint that shows you wrote to the department and were ignored or refused is far stronger than one filed at the first sign of delay.",
      },
      { type: "heading", level: 2, text: "How to file, online or on paper" },
      {
        type: "paragraph",
        text: "A complaint may be written in English, Urdu or Sindhi and lodged on Form A or through the channels the office publishes: online through its website and complaint portal, by email, by postal mail, or in person at the head office in the Sindh Secretariat, Karachi, or a regional office. The office also promotes a mobile application for filing, with video guidance on its website; reach the app through mohtasibsindh.gov.pk so you install the genuine one. Whichever route you choose, attach a copy of your national identity card and the relevant documents, especially recent correspondence with the agency you are complaining against.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Write to the concerned department's higher authority first, and keep a copy with its date and any reply.",
          "Prepare your complaint in English, Urdu or Sindhi, stating what happened, when, and what relief you seek.",
          "Attach your CNIC copy and the correspondence and documents that prove the sequence of events.",
          "File online through complaints.mohtasibsindh.gov.pk, by email, by post on Form A, or in person at the head or a regional office.",
          "Keep the acknowledgement or reference you receive, and respond promptly if the office asks for further information.",
        ],
      },
      {
        type: "paragraph",
        text: "Timing matters. A complaint should ordinarily be filed within three months of the grievance, so a file of old letters assembled a year later starts with a handicap. If the delay was caused by the department itself keeping you waiting, say so explicitly with dates, because that explanation is part of the merits rather than an afterthought.",
      },
      { type: "heading", level: 2, text: "Writing a complaint that can be decided" },
      {
        type: "paragraph",
        text: "The most effective complaints read like a short chronology, not an essay. Name the department and office, the officer or counter involved if known, each application you submitted with its date, each response or silence that followed, and the specific outcome you want — a document issued, a payment released, a record corrected, an inquiry held. Attach documents in the order your narrative mentions them. Emotion is understandable, but the investigating officer acts on verifiable facts, and a clean paper trail is what separates a complaint that produces relief from one that produces correspondence.",
      },
      {
        type: "paragraph",
        text: "The office also runs a children's complaints function for grievances by or about children against Sindh departments, which parents and guardians should ask about where a child's schooling, health or protection issue is stuck in a provincial office. As with adult complaints, the department should normally have been approached first and the documents kept.",
      },
      { type: "heading", level: 2, text: "What to keep ready" },
      {
        type: "list",
        items: [
          "A copy of your CNIC.",
          "Your written complaint or completed Form A, in English, Urdu or Sindhi.",
          "Copies of applications to the department and every reply received, in date order.",
          "Any receipts, challans, orders or notices connected with the grievance.",
          "A postal address and mobile number where the office can reach you.",
        ],
      },
      { type: "heading", level: 2, text: "Cautions" },
      {
        type: "callout",
        tone: "warning",
        text: "Filing with the Sindh Ombudsman is free. Anyone charging a fee to submit your complaint, or promising a guaranteed outcome, is not acting for the office.",
      },
      {
        type: "paragraph",
        text: "Do not file the same grievance in several forums at once without disclosing it; parallel proceedings, especially a court case on the same matter, can take the complaint outside the Ombudsman's jurisdiction. And keep copies of everything you submit, because your own file is your protection if a document is later said never to have arrived.",
      },
    ],
    stepsEn: [
      "Approach the department's higher authority first and keep the correspondence.",
      "Write the complaint in English, Urdu or Sindhi with a clear chronology and the relief sought.",
      "Attach CNIC copy and supporting documents.",
      "File online at complaints.mohtasibsindh.gov.pk, by email, by post on Form A, or in person, ordinarily within 3 months.",
      "Keep the acknowledgement and answer any request for further information.",
    ],
    inputs: [
      "CNIC copy",
      "Written complaint or Form A (English, Urdu or Sindhi)",
      "Correspondence with the department, in date order",
      "Supporting receipts, orders or notices",
    ],
    warnings: [
      "Federal bodies belong to the Wafaqi Mohtasib; court matters and employees' own service grievances are outside this office.",
      "Ordinarily file within 3 months of the grievance.",
      "Filing is free; never pay an intermediary or believe a guaranteed outcome.",
    ],
    faqs: [
      {
        q: "Who can complain to the Sindh Ombudsman?",
        a: "Any person aggrieved by maladministration of a Sindh government department, commission, corporation or institution, after first approaching the concerned higher authorities.",
      },
      {
        q: "How do I file a Sindh Ombudsman complaint online?",
        a: "Through the complaint portal linked from mohtasibsindh.gov.pk (complaints.mohtasibsindh.gov.pk), or by email, by post on Form A, or in person at the head office in Karachi or a regional office.",
      },
      {
        q: "What does it cost and what is the time limit?",
        a: "Filing is free of charge. A complaint should ordinarily be lodged within three months of the grievance, so do not let correspondence drift.",
      },
      {
        q: "Can the Sindh Ombudsman hear a complaint against a federal office in Karachi?",
        a: "No. Federal bodies fall under the Wafaqi Mohtasib. The provincial Ombudsman covers Government of Sindh departments and institutions.",
      },
      {
        q: "What documents should I attach?",
        a: "A copy of your CNIC, your written complaint or Form A, and relevant documents including recent correspondence with the agency, arranged in date order.",
      },
      {
        q: "Where can I file a Sindh Ombudsman complaint?",
        a: "Online at complaints.mohtasibsindh.gov.pk, by email, by post on Form A, or in person — ordinarily within 3 months of the grievance, and free of charge.",
      },
      {
        q: "Why approach the department's higher authority before the Ombudsman?",
        a: "Keep that correspondence in date order and attach it: the Ombudsman investigates maladministration by Sindh government departments and institutions, and your paper trail shows what the department did or failed to do.",
      },
      {
        q: "Which complaints fall outside the Sindh Ombudsman?",
        a: "Federal bodies belong to the Wafaqi Mohtasib, and court matters and employees' own service grievances are outside this office. Sindh departments, commissions, corporations and institutions are its field.",
      },
    ],
    related: ["sindh-information-commission", "sindh-police-services", "kmc-karachi", "sindh-food-authority"],
    keywords: "Sindh Ombudsman Mohtasib complaint online free Form A maladministration department",
    sources: [
      { label: "Provincial Ombudsman Sindh — official website", href: "https://mohtasibsindh.gov.pk/" },
      { label: "Ombudsman Sindh — making a complaint", href: "https://mohtasibsindh.gov.pk/MakeAComplaint/MakingAComplaint" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: mohtasibsindh.gov.pk`,
  },
  {
    slug: "sindh-information-commission",
    path: "/institution/sindh-information-commission/",
    portal: "sindh",
    name: "Sindh Information Commission — Right to Information Complaint",
    shortName: "Sindh Information Commission",
    dept: "Sindh Information Commission",
    category: "complaints",
    mode: "B",
    isNew: true,
    officialUrl: "https://rti.sindh.gov.pk/",
    officialLabel: "rti.sindh.gov.pk",
    blurb:
      "Request records from Sindh public bodies under the Transparency and Right to Information Act 2016, and complain free to the Information Commission.",
    title: "Sindh Information Commission RTI Complaint | PakPortalOnline",
    description:
      "How to request information from a Sindh department and complain free to the Sindh Information Commission if refused, delayed or given incomplete records.",
    h1: "Sindh Information Commission: requesting records and complaining when refused",
    intro: [
      "The Sindh Transparency and Right to Information Act, 2016 gives citizens a legal route to records held by Sindh public bodies, and the Sindh Information Commission exists to enforce that right when a department refuses, delays or answers incompletely. This guide sets out the request-first sequence the Act expects, the deadlines that apply, and how a free complaint to the Commission works.",
    ],
    quickFacts: [
      { label: "Commission", value: "Sindh Information Commission, Karachi" },
      { label: "Official website", value: "rti.sindh.gov.pk" },
      { label: "Law", value: "Sindh Transparency and Right to Information Act, 2016" },
      { label: "Complaint cost", value: "Free of charge (section 11)" },
      { label: "Commission decision", value: "Within 45 days of the complaint (section 11)" },
    ],
    sections: [
      { type: "heading", level: 2, text: "The right, and the body that enforces it" },
      {
        type: "paragraph",
        text: "Article 19A of the Constitution recognises access to information in matters of public importance, and Sindh's 2016 Act turns that principle into a working regime for provincial public authorities: proactive disclosure by departments, designated officials to receive requests, time limits for answers, and an independent Sindh Information Commission to promote, protect and enforce the right. The Commission is therefore an appellate and enforcement body, not the first counter for every record. A request must reach the department holding the record before the Commission can enforce it.",
      },
      {
        type: "paragraph",
        text: "The Act's applicant is a citizen of Pakistan or a legal person registered in Pakistan, and the records in view are those under the control of Sindh public bodies. Federal departments answer under the federal right-of-access law and its own commission, so identifying whether the record sits with a provincial or federal office is the first practical decision, exactly as with an ombudsman complaint.",
      },
      { type: "heading", level: 2, text: "Step one: request the record from the department" },
      {
        type: "paragraph",
        text: "Write to the designated official of the public body that holds the record, describing the information clearly enough that an officer can locate it: the subject, the period, the office or file it belongs to, and the form in which you want it. A precise request for a named notification, tender record or inspection report is far harder to evade than a vague one. Keep a stamped copy or other proof of submission, because every later deadline and remedy is measured from the date the department received your request.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Identify the Sindh public body holding the record and its designated official, usually named on the department's website.",
          "Submit a written request describing the record precisely, with your name, CNIC and contact details.",
          "Keep proof of submission and note the date; the Act's response clock runs from receipt.",
          "If refused, read the reasons given and the internal-review route the refusal must point you to.",
          "Seek internal review from the head of the public body within the Act's period if the answer is a refusal or silence.",
          "Complain to the Sindh Information Commission if the request still has not been dealt with according to the Act.",
        ],
      },
      {
        type: "paragraph",
        text: "The Act sets working-day limits for a department to respond, with a limited extension, and requires reasons where access is denied. Fees, where chargeable at all, must not exceed the requisite cost; charging more than the Act allows is itself a ground of complaint. If an official demands an unofficial payment for a record, do not pay it — document the demand and treat it as part of your complaint.",
      },
      { type: "heading", level: 2, text: "Step two: complaining to the Commission" },
      {
        type: "paragraph",
        text: "Section 11 gives anyone who believes a request has not been dealt with in accordance with the Act the right to lodge a complaint with the Commission, free of charge, and requires the Commission to decide within forty-five days. The grounds the Act recognises map closely onto real frustrations: wrongful denial of access, failure to provide information in time, refusal to receive or process a request, false, misleading or incomplete information, an excessive fee, deliberate destruction of information, failure of proactive disclosure, or any other violation of the Act. The Commission can inquire into the complaint and direct a public body to disclose information, exercising civil-court-like powers in the process.",
      },
      {
        type: "paragraph",
        text: "The burden of showing a violation rests on the applicant, which is why the paper trail built in step one decides cases. Attach your original request, proof of submission, any acknowledgement, refusal or partial reply, and your internal-review correspondence. Dates and documents let the Commission compare the sequence directly against the Act.",
      },
      { type: "heading", level: 2, text: "What to keep ready" },
      {
        type: "list",
        items: [
          "Your original information request, with proof and date of submission.",
          "The department's acknowledgement, refusal or partial reply, if any.",
          "Internal-review application and decision, where you pursued one.",
          "Your CNIC and contact details for the Commission's correspondence.",
          "A short chronology showing which Act deadline or duty was breached.",
        ],
      },
      { type: "heading", level: 2, text: "Cautions and realistic expectations" },
      {
        type: "callout",
        tone: "warning",
        text: "A complaint to the Commission is free. Do not pay any intermediary to file it, and do not pay a department more than the Act's requisite fee for a record.",
      },
      {
        type: "paragraph",
        text: "Not every record is disclosable: the Act itself balances access against reasonable restrictions, so a reasoned refusal citing a genuine exemption is a lawful outcome, however unwelcome. The Commission's role is to test whether the refusal fits the Act, not to order every file opened. Equally, the Commission decides information complaints; it does not award compensation for a bad service, reverse a department's substantive decision, or replace the Sindh Ombudsman for maladministration. Choosing between the two forums by the nature of the grievance — records here, service failure there — gets each complaint heard by the body empowered to grant the relief actually wanted.",
      },
    ],
    stepsEn: [
      "Write to the designated official of the Sindh public body holding the record, describing it precisely.",
      "Keep proof of submission and track the Act's response period.",
      "If refused or ignored, seek internal review from the head of the public body.",
      "Complain free of charge to the Sindh Information Commission under section 11, attaching the full paper trail.",
      "The Commission is required to decide the complaint within 45 days.",
    ],
    inputs: [
      "Written information request with proof of submission",
      "Department acknowledgement, refusal or reply",
      "Internal-review correspondence where applicable",
      "CNIC and contact details",
    ],
    warnings: [
      "Request the record from the department first; the Commission enforces the right, it is not the first counter.",
      "Federal records belong under the federal access law and commission, not Sindh's.",
      "Complaints are free; never pay an intermediary or an excessive record fee.",
    ],
    faqs: [
      {
        q: "How do I request information from a Sindh government department?",
        a: "Write to the designated official of the public body holding the record, describing it precisely, and keep proof of submission. The Act sets response time limits and requires reasons for any refusal.",
      },
      {
        q: "When can I complain to the Sindh Information Commission?",
        a: "When you believe your request was not dealt with under the Act — wrongful refusal, delay, incomplete or false information, excessive fee, or refusal to process the request. Section 11 makes the complaint free.",
      },
      {
        q: "How long does the Commission take to decide?",
        a: "The Act requires the Commission to decide a complaint within forty-five days of receiving it.",
      },
      {
        q: "Can the Commission order a department to release a record?",
        a: "Yes. It can inquire into a complaint and direct a public body to disclose information, with civil-court-like powers, though genuine exemptions under the Act still apply.",
      },
      {
        q: "Is this the same as complaining to the Sindh Ombudsman?",
        a: "No. The Information Commission deals with access to records under the 2016 Act. The Ombudsman deals with maladministration and service failure by Sindh departments.",
      },
      {
        q: "What records can I request under Sindh's Right to Information Act?",
        a: "Records held by Sindh public bodies, described precisely in a written request to the designated official of the body holding the record, under the Sindh Transparency and Right to Information Act, 2016.",
      },
      {
        q: "Where do I complain if a Sindh department refuses information?",
        a: "To the Sindh Information Commission through rti.sindh.gov.pk, free of charge under section 11, after seeking internal review from the head of the public body and attaching the full paper trail.",
      },
      {
        q: "Why request the record from the department before the Commission?",
        a: "The Commission enforces the right; it is not the first counter. The Act expects request first, proof of submission, then internal review, and only then a Commission complaint, which it must decide within 45 days.",
      },
    ],
    related: ["sindh-ombudsman-complaint", "sindh-police-services", "sindh-high-court-cause-list", "kmc-karachi"],
    keywords: "Sindh Information Commission RTI right to information complaint designated official transparency act 2016",
    sources: [
      { label: "Sindh Information Commission — official website", href: "https://rti.sindh.gov.pk/" },
      { label: "Sindh Transparency and Right to Information Act, 2016 (Sindh Laws)", href: "https://www.sindhlaws.gov.pk/DownloadDocument.aspx?PubID=PUB-NEW-20-000002&Lang=EN" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: rti.sindh.gov.pk, sindhlaws.gov.pk`,
  },
  {
    slug: "sindh-food-authority",
    path: "/institution/sindh-food-authority/",
    portal: "sindh",
    name: "Sindh Food Authority — Complaint & Food Business Licence",
    shortName: "Sindh Food Authority",
    dept: "Sindh Food Authority (SFA)",
    category: "complaints",
    mode: "B",
    isNew: true,
    officialUrl: "https://sfa.gos.pk/",
    officialLabel: "sfa.gos.pk",
    blurb:
      "Report unsafe food to the Sindh Food Authority on 021-99336115 or WhatsApp, and understand the licence every Sindh food business needs.",
    title: "Sindh Food Authority Complaint & Licence | PakPortalOnline",
    description:
      "Complain about unsafe food in Sindh on 021-99336115 or WhatsApp 0330-0116553, and see who needs an SFA licence and what documents it requires.",
    h1: "Sindh Food Authority: reporting unsafe food and licensing a food business",
    intro: [
      "The Sindh Food Authority, established under the SFA Act of 2016, regulates food safety across Sindh through inspections, sampling, licensing and enforcement. Consumers use it to report unsafe, stale or adulterated food; businesses use it to obtain the licence without which preparing, selling or distributing food in Sindh is unlawful. This guide covers both doors.",
    ],
    quickFacts: [
      { label: "Authority", value: "Sindh Food Authority (SFA)" },
      { label: "Official website", value: "sfa.gos.pk" },
      { label: "Helpline", value: "021-99336115" },
      { label: "Complaint WhatsApp", value: "0330-0116553 (as published by SFA)" },
      { label: "Head office", value: "D-66, Block-2, Clifton, Karachi" },
    ],
    sections: [
      { type: "heading", level: 2, text: "What the authority polices" },
      {
        type: "paragraph",
        text: "SFA's functions are to regulate food safety standards, monitor compliance through inspections, and enforce food safety law. Its officers can inspect premises, take samples, seize unsafe food, check licences and act against violations, with outcomes ranging from warnings and corrective directions to fines, suspension or cancellation of a licence and closure of premises. The authority began in Karachi Division and Larkana District and has since expanded across Sindh's divisions, so a complaint about a restaurant in Hyderabad or a manufacturer in Sukkur now belongs to the same provincial regulator rather than a patchwork of local arrangements.",
      },
      {
        type: "paragraph",
        text: "That enforcement role defines what a consumer complaint can achieve. SFA can inspect, sample, fine and seal; it is not a refund counter for a bad meal. Money back from a seller is a consumer-court or negotiated matter, while the public-safety question — whether the same kitchen keeps serving unsafe food tomorrow — is exactly what an SFA complaint is for.",
      },
      { type: "heading", level: 2, text: "Reporting unsafe food" },
      {
        type: "paragraph",
        text: "SFA publishes a helpline, 021-99336115, a WhatsApp complaint number, 0330-0116553, an email address and an online Complaint Cell on sfa.gos.pk. WhatsApp suits photographic evidence — the product, its packaging and expiry date, the premises and the bill — while the helpline suits an urgent case during office hours and email creates a written record with receipts attached. Whichever channel you use, name the business and its exact address, say what you bought or were served and when, describe what was wrong, and keep the packaging, receipt and any remaining sample until the authority responds, because a sample that has been thrown away cannot be tested.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Keep the product, packaging, expiry label and receipt; photograph them before anything is discarded.",
          "Note the business name, exact address, date and time of purchase or meal.",
          "Send the complaint on WhatsApp 0330-0116553 with photographs, call 021-99336115, email, or use the online Complaint Cell.",
          "Describe symptoms factually if anyone fell ill, and seek medical care first where needed.",
          "Save any complaint reference and follow up through the same channel.",
        ],
      },
      {
        type: "paragraph",
        text: "If illness is serious, treatment comes before paperwork, and the medical record later becomes part of the evidence. Where adulteration of a staple such as milk, spices or oil is suspected, SFA's website also publishes simple home food-testing guidance, useful for deciding whether a suspicion is worth a formal complaint, though a home test never replaces the authority's laboratory analysis.",
      },
      { type: "heading", level: 2, text: "The licence every food business needs" },
      {
        type: "paragraph",
        text: "An SFA licence is a mandatory legal document for businesses involved in food preparation, manufacturing, storage, transportation, distribution, sale or import and export within Sindh, with licence types matched to the activity — manufacturing, distribution, storage, retail sale and others. The authority's guidance lists the typical document set: business registration documents, National Tax Number, CNIC of the owner, food safety and hygiene certificates where applicable, premises ownership or lease documents, and a menu or list of food products. Applications are made through the official website's route or the nearest SFA office, followed by document review and a site inspection before issue.",
      },
      {
        type: "paragraph",
        text: "Two practical points prevent most licensing trouble. First, the fee varies with the size and nature of the business, and old fee tables still circulate; confirm the current amount for your category with SFA before paying anyone, and pay only through the official challan route. Second, licences are time-bound — the authority's guidance describes validity of one year with renewal on application — so a licence framed on the wall from several years ago is evidence of non-compliance, not compliance. Licences are also non-transferable: buying a restaurant does not buy its licence.",
      },
      { type: "heading", level: 2, text: "What to keep ready" },
      {
        type: "list",
        items: [
          "For a complaint: product and packaging, receipt, photographs, business name and address, date and time.",
          "Medical record where illness followed, after seeking treatment.",
          "For a licence: business registration, NTN, owner CNIC and premises ownership or lease papers.",
          "Menu or product list, and food safety or hygiene certificates where applicable.",
          "The complaint reference or licence application record for follow-up.",
        ],
      },
      { type: "heading", level: 2, text: "Cautions" },
      {
        type: "callout",
        tone: "warning",
        text: "Confirm the current licence fee for your category with SFA before paying. Old fee tables circulate widely, and no genuine process takes cash through a personal account.",
      },
      {
        type: "paragraph",
        text: "Consumers should not threaten a business with an SFA complaint to extract money; extortion dressed as food safety is itself an offence and destroys the credibility of a genuine report. Businesses, for their part, should treat an inspection as a compliance exercise rather than a negotiation, keep licences and medical fitness records current, and correct the hygiene failures officers identify, because repeat violations escalate from warnings to fines, suspension and closure.",
      },
    ],
    stepsEn: [
      "Preserve the product, packaging and receipt, and photograph them.",
      "Report on WhatsApp 0330-0116553, helpline 021-99336115, email or the online Complaint Cell at sfa.gos.pk.",
      "Give the business name, address, date, time and what was wrong.",
      "For a licence, prepare registration, NTN, CNIC, premises papers and product list, then apply through SFA's official route.",
      "Confirm the current fee with SFA and pay only through the official challan.",
    ],
    inputs: [
      "Product, packaging, receipt and photographs for complaints",
      "Business name, address, date and time of purchase",
      "Business registration, NTN and owner CNIC for licensing",
      "Premises ownership or lease documents and product list",
    ],
    warnings: [
      "SFA inspects, samples and can fine or seal; refunds are a consumer-court matter, not an SFA outcome.",
      "Licence fees vary by category and old tables circulate; confirm the current amount with SFA.",
      "Licences are time-bound and non-transferable; an expired or previous owner's licence does not cover you.",
    ],
    helpline: "021-99336115",
    faqs: [
      {
        q: "How do I complain about unsafe food in Sindh?",
        a: "Send photographs and details on WhatsApp 0330-0116553, call the helpline 021-99336115, email SFA, or use the online Complaint Cell on sfa.gos.pk. Keep the product, packaging and receipt.",
      },
      {
        q: "Who needs a Sindh Food Authority licence?",
        a: "Businesses preparing, manufacturing, storing, transporting, distributing, selling or importing/exporting food in Sindh, with the licence type matched to the activity.",
      },
      {
        q: "What documents does an SFA licence application need?",
        a: "Typically business registration, NTN, owner CNIC, premises ownership or lease documents, a menu or product list, and food safety or hygiene certificates where applicable.",
      },
      {
        q: "How long is an SFA licence valid?",
        a: "SFA guidance describes licences as usually valid for one year, renewable on application with documents and fee. Confirm your category's current position with the authority.",
      },
      {
        q: "Can SFA get my money back for a bad meal?",
        a: "No. SFA inspects, samples and can fine, suspend or seal a business. A refund or damages claim belongs in consumer court or negotiation with the seller.",
      },
      {
        q: "Where do I report unsafe food in Sindh?",
        a: "On WhatsApp 0330-0116553, helpline 021-99336115, by email, or through the online Complaint Cell at sfa.gos.pk — giving the business name, address, date, time and what was wrong.",
      },
      {
        q: "Why preserve the product, packaging and receipt before complaining?",
        a: "SFA regulates through inspections, sampling, licensing and enforcement, so the preserved product and receipt, with photographs, are the evidence its officers can act on.",
      },
      {
        q: "Which licence does not cover a food business — expired or a previous owner's?",
        a: "Neither: SFA licences are time-bound and non-transferable, so an expired licence or the previous owner's licence does not cover you. Confirm the current fee with SFA and pay only through the official challan.",
      },
    ],
    related: ["sindh-ombudsman-complaint", "sswmb-garbage-complaint", "kmc-karachi", "sindh-information-commission"],
    keywords: "Sindh Food Authority complaint WhatsApp licence food business unsafe adulterated food Karachi",
    sources: [
      { label: "Sindh Food Authority — official website", href: "https://sfa.gos.pk/" },
      { label: "Sindh Food Authority — FAQs", href: "https://www.sfa.gos.pk/faqs.php" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: sfa.gos.pk`,
  },
  {
    slug: "stevta-admissions",
    path: "/institution/stevta-admissions/",
    portal: "sindh",
    name: "STEVTA Sindh — Technical & Vocational Admissions",
    shortName: "STEVTA Admissions",
    dept: "Sindh Technical Education & Vocational Training Authority",
    category: "jobs",
    mode: "B",
    isNew: true,
    officialUrl: "https://stevta.gos.pk/",
    officialLabel: "stevta.gos.pk",
    blurb:
      "STEVTA admissions in Sindh: DAE, Matric Technical, diplomas and short courses, how forms are submitted at institutes, and documents to prepare.",
    title: "STEVTA Sindh Admissions, Courses & Forms | PakPortalOnline",
    description:
      "Apply for STEVTA DAE, Matric Technical, diploma and short courses in Sindh. Download forms from stevta.gos.pk and submit at the institute with documents.",
    h1: "STEVTA Sindh admissions: diplomas, Matric Technical and short courses",
    intro: [
      "The Sindh Technical Education and Vocational Training Authority runs government technical and vocational institutes across Sindh, from three-year Diploma of Associate Engineering programmes to short skill courses. Admissions follow announced cycles with forms submitted at the institute, and this guide explains the programme ladder, the paper-based application reality, and the documents that decide whether a form is accepted.",
    ],
    quickFacts: [
      { label: "Authority", value: "Sindh Technical Education & Vocational Training Authority (STEVTA)" },
      { label: "Official website", value: "stevta.gos.pk" },
      { label: "Programmes", value: "DAE, Matric Technical/TSC, diplomas, certificates, NVQ courses" },
      { label: "Application route", value: "Downloadable form, submitted in person at the institute" },
      { label: "Head office", value: "ST-19, Block-6, Gulshan-e-Iqbal, Karachi" },
    ],
    sections: [
      { type: "heading", level: 2, text: "A ladder of programmes, not one course" },
      {
        type: "paragraph",
        text: "STEVTA's value is the range of entry points it offers under one provincial system. At the top sits the three-year Diploma of Associate Engineering in fields such as civil, electrical, mechanical, electronics and computer technology, including special dual-diploma arrangements announced in some sessions. Below and beside it sit two-year Matric Technical or Technical School Certificate programmes for classes IX and X, one and two-year diplomas, certificate courses of a few months, and National Vocational Qualification levels across trades from light engineering and automotive work to hospitality, information technology, agriculture, construction and beauty services. Match the programme to your qualification and target job, not simply the longest course listed.",
      },
      {
        type: "paragraph",
        text: "Eligibility follows the rung. Matric Technical has been offered to candidates with middle or equivalent education meeting a minimum marks threshold and an upper age limit, while DAE entry builds on matriculation, and short courses often accept lower formal education with higher age ceilings. Criteria change by session, so the current advertisement and prospectus on stevta.gos.pk are the authority.",
      },
      { type: "heading", level: 2, text: "How admission actually happens" },
      {
        type: "paragraph",
        text: "STEVTA admission is announced by notice, with a prospectus describing programmes, eligibility and institute information, and a prescribed admission form that can be downloaded from the website or obtained from institutes. The completed form, with duly attested documents, is submitted in person at the institute where admission is sought; there is no general online application portal that replaces that step, and anyone charging to apply online on your behalf is selling a service the system does not use. Merit lists are then displayed according to the announced schedule, followed by fee submission and the start of classes for selected candidates.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Read the current admission notice and prospectus on stevta.gos.pk for programmes, eligibility, institutes and dates.",
          "Choose the institute and technology or trade that match your qualification and where you can actually attend.",
          "Download or collect the prescribed admission form and fill it exactly as instructed, in capital letters where required.",
          "Attach attested copies of the documents the form's checklist names, with photographs as specified.",
          "Submit the form in person at the desired institute before the closing date and keep any receipt.",
          "Check the merit list on the announced date, and complete fee and enrolment formalities if selected.",
        ],
      },
      {
        type: "paragraph",
        text: "Fees and charges are session and programme specific, printed in the prospectus and admission material rather than fixed forever on a website. Read the current prospectus figure for your programme, pay only through the challan or channel the institute specifies, and keep the deposit slip. A demand for cash without a slip, from anyone, should be refused and reported to the institute administration.",
      },
      { type: "heading", level: 2, text: "Documents that decide acceptance" },
      {
        type: "paragraph",
        text: "STEVTA forms carry a documents checklist, and incomplete files are the commonest reason a deserving candidate loses a seat. The recurring items are the candidate's CNIC or B-form with parents' or guardian's CNIC, recent passport-size photographs, mark sheets and pass certificates from the relevant board or school, domicile and Permanent Residence Certificate where required, and school or college leaving and migration certificates where applicable. Special programmes add their own requirements — a dual-diploma route involving study abroad has asked for a valid passport and an undertaking, for example — which is another reason the current form, not memory, must govern your file.",
      },
      {
        type: "list",
        items: [
          "CNIC or B-form of the candidate, and CNIC of father, guardian and mother as the form requires.",
          "Mark sheets and pass certificates for the qualifying examination.",
          "Domicile certificate and PRC where the programme requires them.",
          "Recent passport-size colour photographs in the number specified.",
          "Leaving, migration, disability or Hafiz-e-Quran certificates where applicable.",
          "Fee challan or deposit slip copies as the prospectus directs.",
        ],
      },
      { type: "heading", level: 2, text: "After admission: boards, results and trades" },
      {
        type: "paragraph",
        text: "Admission is the start of a system whose examinations sit with related bodies. Diploma results are published by the Sindh Board of Technical Education, while trade-testing results appear as gazettes from the Sindh Trade Testing Board by centre and trade. Note which board certifies your programme at enrolment; it matters at result and verification time. STEVTA's stated aim is employment through skill, and its institutes advertise career counselling, internships and placement support; use those services deliberately, because a certificate plus a placement record is worth more than either alone.",
      },
      { type: "heading", level: 2, text: "Cautions for applicants and parents" },
      {
        type: "callout",
        tone: "warning",
        text: "There is no STEVTA online admission portal that takes payment to secure a seat. Forms are submitted at the institute; anyone selling guaranteed admission is committing fraud.",
      },
      {
        type: "paragraph",
        text: "Verify every date, fee and eligibility line against the current notice on stevta.gos.pk, because admission cycles move and old advertisements are recycled by coaching centres and social pages. Keep photocopies of the complete submitted file, and if a merit list omits your name despite qualifying marks, raise it with the institute administration in writing within the schedule the notice allows rather than waiting for classes to begin.",
      },
    ],
    stepsEn: [
      "Read the current admission notice and prospectus on stevta.gos.pk.",
      "Pick the institute and trade matching your qualification.",
      "Download or collect the admission form and complete it as instructed.",
      "Attach attested documents from the form's checklist.",
      "Submit in person at the institute before the closing date.",
      "Check the merit list and complete enrolment if selected.",
    ],
    inputs: [
      "CNIC/B-form of candidate and parents or guardian",
      "Mark sheets and pass certificates",
      "Domicile and PRC where required",
      "Passport-size photographs as specified",
      "Leaving or migration certificates where applicable",
    ],
    warnings: [
      "Admission forms are submitted in person at the institute; there is no paid online shortcut.",
      "Eligibility, trades and dates change by session — follow the current notice on stevta.gos.pk.",
      "Pay fees only through the specified challan or channel and keep the slip.",
    ],
    faqs: [
      {
        q: "How do I apply for STEVTA admission in Sindh?",
        a: "Download the prescribed form from stevta.gos.pk or collect it from an institute, attach attested documents from the checklist, and submit it in person at the institute where you seek admission before the closing date.",
      },
      {
        q: "What programmes does STEVTA offer?",
        a: "Three-year DAE, two-year Matric Technical/TSC, one and two-year diplomas, short certificate courses and National Vocational Qualification levels across many trades, varying by session and institute.",
      },
      {
        q: "Can I apply for STEVTA admission online?",
        a: "Forms are downloadable, but submission is in person at the institute with attested documents. Anyone charging to apply online or guarantee a seat is not part of the system.",
      },
      {
        q: "Which documents are usually required?",
        a: "Candidate CNIC or B-form and parents' CNIC, mark sheets and pass certificates, domicile and PRC where required, photographs, and leaving or migration certificates where applicable, per the current form's checklist.",
      },
      {
        q: "Who publishes STEVTA students' results?",
        a: "Diploma results come from the Sindh Board of Technical Education, and trade-testing results as gazettes from the Sindh Trade Testing Board by centre and trade.",
      },
      {
        q: "Where do I submit my STEVTA admission form?",
        a: "In person at the institute you are applying to, before the closing date, with attested documents from the form's checklist. There is no paid online shortcut; STEVTA's head office is at ST-19, Block-6, Gulshan-e-Iqbal, Karachi.",
      },
      {
        q: "Why do attested documents decide STEVTA admission acceptance?",
        a: "Eligibility, trades and dates change by session, and the form's checklist — CNIC or B-form, mark sheets, domicile and PRC where required, photographs — is what the institute checks before the merit list.",
      },
      {
        q: "What happens after the STEVTA merit list?",
        a: "Check the merit list for your institute and trade and complete enrolment if selected, paying fees only through the specified challan or channel and keeping the slip.",
      },
    ],
    related: ["sindh-hec", "sindh-ombudsman-complaint", "sindh-information-commission", "sindh-food-authority"],
    keywords: "STEVTA admission Sindh DAE Matric Technical diploma short courses form institute",
    sources: [
      { label: "STEVTA — official website", href: "https://stevta.gos.pk/" },
      { label: "STEVTA — admission forms and prospectus", href: "https://stevta.gos.pk/AddForm.aspx" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: stevta.gos.pk`,
  },
  {
    slug: "sindh-hec",
    path: "/institution/sindh-hec/",
    portal: "sindh",
    name: "Sindh HEC — Higher Education Commission Sindh",
    shortName: "Sindh HEC",
    dept: "Sindh Higher Education Commission (Sindh HEC)",
    category: "scholarships",
    mode: "B",
    isNew: true,
    officialUrl: "https://sindhhec.gov.pk/",
    officialLabel: "sindhhec.gov.pk",
    blurb:
      "What Sindh HEC does for Sindh's universities, its grants and job notices, and why degree attestation still belongs to the federal HEC.",
    title: "Sindh HEC: Grants, Jobs & Universities | PakPortalOnline",
    description:
      "Sindh Higher Education Commission at sindhhec.gov.pk: university support, research and travel grants, job openings, and how it differs from federal HEC.",
    h1: "Sindh HEC: the provincial commission for Sindh's universities",
    intro: [
      "The Sindh Higher Education Commission is the Government of Sindh's body for the province's public universities and degree-awarding institutes, funding laboratories, conferences, travel and research support, and advertising its own posts. It is frequently confused with the federal Higher Education Commission, and this guide separates the two so students and faculty apply to the right one.",
    ],
    quickFacts: [
      { label: "Commission", value: "Sindh Higher Education Commission (Sindh HEC)" },
      { label: "Official website", value: "sindhhec.gov.pk" },
      { label: "Focus", value: "Sindh public universities and degree-awarding institutes" },
      { label: "Published routes", value: "Grants, conference and travel support, job openings" },
      { label: "Not Sindh HEC", value: "Degree attestation and equivalence — federal HEC" },
    ],
    sections: [
      { type: "heading", level: 2, text: "Provincial commission, provincial universities" },
      {
        type: "paragraph",
        text: "After higher education devolved to the provinces, Sindh created its own commission to oversee and support the universities the province charters and funds. Sindh HEC's published work reflects that mandate: strengthening programmes for public-sector universities, laboratory support, grants for organising international conferences and symposia, international travel grants for faculty, and coordination with vice chancellors and the provincial government on higher-education policy. Its audience is therefore primarily institutions and their faculty and researchers, rather than individual school-leavers choosing a degree, who deal directly with the university they wish to join.",
      },
      {
        type: "paragraph",
        text: "That institutional focus explains the shape of sindhhec.gov.pk. Notices, application forms for grant programmes, tender documents, interview schedules and job openings dominate, because the commission's transactions are with universities, researchers and its own recruits. A student looking for admission, a transcript or a fee challan will not find it here; those live with the university, and no commission can issue them on a university's behalf.",
      },
      { type: "heading", level: 2, text: "Grants and support programmes" },
      {
        type: "paragraph",
        text: "The grant routes Sindh HEC publishes follow a consistent pattern: a programme is announced for a financial year, an application form is posted on the website, and eligible universities, institutes or faculty apply within the window with the endorsements the form requires. Laboratory strengthening support for public-sector universities, conference and symposium organisation grants, and international travel grants have all run in this form. Because eligibility, ceilings and deadlines are set per programme and per year, the current form and notice on sindhhec.gov.pk are the only safe source; a form downloaded for a previous financial year, however similar, is the wrong document.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Watch sindhhec.gov.pk for the grant programme notice for the current financial year.",
          "Download the current application form and read its eligibility and endorsement requirements.",
          "Route the application through your university or institute where the form requires institutional forwarding.",
          "Attach the budgets, quotations, invitations or approvals the programme specifies.",
          "Submit within the announced window and keep a complete copy with proof of submission.",
        ],
      },
      {
        type: "paragraph",
        text: "Faculty considering a travel or conference grant should plan around academic calendars rather than discovering the window after an invitation arrives. The strongest applications are complete, institutionally endorsed and arithmetically clean; the commonest failures are missing endorsements, stale forms and budgets that do not match the programme's heads.",
      },
      { type: "heading", level: 2, text: "Jobs at the commission" },
      {
        type: "paragraph",
        text: "Sindh HEC advertises its own vacancies on its website, with prescribed application forms downloadable from the job-openings section and eligibility tied to Sindh domicile for provincial posts. Interview schedules and written-test results are likewise published as notices on the site. Applicants should follow the advertisement's exact submission route — which may involve the provincial job portal or a paper form depending on the notice — and verify every vacancy circulating on job sites against sindhhec.gov.pk before sending documents. No genuine recruitment charges a fee to an agent or promises selection.",
      },
      { type: "heading", level: 2, text: "What Sindh HEC does not do" },
      {
        type: "paragraph",
        text: "Degree attestation and equivalence remain federal HEC functions, handled through the federal commission's attestation system, not in Karachi by Sindh HEC. Likewise, recognition of a university or programme, foreign-degree equivalence and the national scholarship and laptop schemes are federal matters. A graduate who queues at the provincial commission for an attestation stamp loses a day; a faculty member who sends a provincial laboratory grant proposal to Islamabad loses a funding cycle. The two commissions cooperate, but their counters are not interchangeable.",
      },
      {
        type: "list",
        items: [
          "Degree attestation and equivalence: federal HEC.",
          "Admission, transcripts and fee matters: your own university.",
          "Provincial university funding, laboratory, conference and travel grants: Sindh HEC.",
          "Commission vacancies: advertised on sindhhec.gov.pk with prescribed forms.",
        ],
      },
      { type: "heading", level: 2, text: "Cautions" },
      {
        type: "callout",
        tone: "warning",
        text: "Verify grant notices and job advertisements on sindhhec.gov.pk before acting. Recycled forms and invented vacancies are common, and no genuine process charges an agent's fee.",
      },
      {
        type: "paragraph",
        text: "Keep copies of every submitted form and endorsement, and note the programme's financial year on your file. Universities should also keep their utilisation and completion reporting current after a grant is spent, because a clean record on one programme is the practical foundation for being trusted with the next, and unresolved audit observations can stall fresh approvals long after the original work is done. Where a notice gives an email or office for queries, use that channel in writing so the answer is on record, rather than relying on a phone assurance about eligibility or deadlines.",
      },
      { type: "heading", level: 2, text: "What you need" },
      { type: "list", items: ["Current grant application form for the relevant financial year", "Institutional endorsement where the form requires it", "Budgets, invitations or approvals specified by the programme", "CNIC, domicile and qualifications for job applications"] },
    ],
    stepsEn: [
      "For grants, download the current financial year's form from sindhhec.gov.pk and check eligibility.",
      "Route the application through your university where institutional endorsement is required.",
      "Submit within the announced window with complete supporting documents.",
      "For commission jobs, use the prescribed form from the job-openings section and follow the advertisement's route.",
      "For degree attestation, use the federal HEC system instead.",
    ],
    inputs: [
      "Current grant application form for the relevant financial year",
      "Institutional endorsement where the form requires it",
      "Budgets, invitations or approvals specified by the programme",
      "CNIC, domicile and qualifications for job applications",
    ],
    warnings: [
      "Degree attestation and equivalence belong to the federal HEC, not Sindh HEC.",
      "Grant forms and deadlines are set per financial year; do not reuse an old form.",
      "Verify vacancies and notices on sindhhec.gov.pk; never pay an agent for selection.",
    ],
    faqs: [
      {
        q: "What does Sindh HEC do?",
        a: "It is the Government of Sindh's commission for provincial public universities and degree-awarding institutes, running support such as laboratory strengthening, conference and travel grants, and publishing notices and jobs.",
      },
      {
        q: "Can Sindh HEC attest my degree?",
        a: "No. Degree attestation and equivalence are federal HEC functions through the federal attestation system. Sindh HEC handles provincial university support and grants.",
      },
      {
        q: "How do faculty apply for Sindh HEC grants?",
        a: "Download the current financial year's application form from sindhhec.gov.pk, meet its eligibility and endorsement requirements through your institution, and submit within the announced window.",
      },
      {
        q: "Where are Sindh HEC jobs advertised?",
        a: "On sindhhec.gov.pk, including its job-openings section, with prescribed application forms. Verify any vacancy seen elsewhere against the official website.",
      },
      {
        q: "Does Sindh HEC handle university admissions?",
        a: "No. Admissions, transcripts and fees belong to each university. Sindh HEC's work is institutional support, grants and provincial higher-education coordination.",
      },
      {
        q: "Why route a Sindh HEC grant application through my university?",
        a: "Where institutional endorsement is required, the application goes through your university with complete supporting documents, within the announced window, using the current financial year's form from sindhhec.gov.pk.",
      },
      {
        q: "Which HEC handles degree attestation — Sindh HEC or federal HEC?",
        a: "Degree attestation and equivalence belong to the federal HEC. Sindh HEC focuses on Sindh public universities and degree-awarding institutes, with grants, conference and travel support and its own job openings.",
      },
      {
        q: "What form should I use for a Sindh HEC grant this year?",
        a: "The current financial year's form downloaded from sindhhec.gov.pk — grant forms and deadlines are set per financial year, so do not reuse an old form.",
      },
    ],
    related: ["stevta-admissions", "sindh-information-commission", "sindh-ombudsman-complaint", "sindh-high-court-cause-list"],
    keywords: "Sindh HEC Higher Education Commission Sindh grants travel conference laboratory jobs universities",
    sources: [
      { label: "Sindh Higher Education Commission — official website", href: "https://sindhhec.gov.pk/" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: sindhhec.gov.pk`,
  },
  {
    slug: "sindh-excise-property-tax",
    path: "/institution/sindh-excise-property-tax/",
    portal: "sindh",
    name: "Sindh Property Tax — Excise Portal & Local Council Change",
    shortName: "Sindh Property Tax",
    dept: "Excise, Taxation & Narcotics Control Department, Sindh",
    category: "tax",
    mode: "B",
    isNew: true,
    officialUrl: "https://taxportal.excise.gos.pk/",
    officialLabel: "taxportal.excise.gos.pk",
    blurb:
      "Check Sindh urban property tax on the Excise tax portal with your property account number, and understand the shift of collection to local councils.",
    title: "Sindh Property Tax Online Check & Payment | PakPortalOnline",
    description:
      "Check Sindh property tax on taxportal.excise.gos.pk with your property account number. Collection moved to local councils from July 2024 — read this first.",
    h1: "Sindh property tax: checking the bill and who collects it now",
    intro: [
      "Urban immovable property tax in Sindh was long collected by the Excise, Taxation and Narcotics Control Department, whose tax portal still offers an online property tax payment route. Collection has since been devolved to local councils, and that change decides where many owners must now pay and complain. This guide explains both the portal check and the new collection reality.",
    ],
    quickFacts: [
      { label: "Department", value: "Excise, Taxation & Narcotics Control Department, Sindh" },
      { label: "Tax portal", value: "taxportal.excise.gos.pk" },
      { label: "Department website", value: "excise.gos.pk" },
      { label: "Key input", value: "Property tax account number from your bill or challan" },
      { label: "Collection change", value: "Devolved to local councils from 1 July 2024" },
    ],
    sections: [
      { type: "heading", level: 2, text: "A tax that changed hands" },
      {
        type: "paragraph",
        text: "Property tax is a provincial levy on urban immovable property, assessed by reference to the property's annual rental value and the category of its locality, and historically collected in Sindh by the Excise and Taxation Department alongside motor vehicle and other provincial taxes. That arrangement changed when the function of property tax collection was devolved to local councils with effect from 1 July 2024, as the department itself informed the Provincial Assembly. The office answerable for your current demand may now be your municipal or district council, not Excise.",
      },
      {
        type: "paragraph",
        text: "Devolution does not erase history. Arrears, old assessments and account numbers originate in the Excise record, and the department's tax portal remains a published route for checking and paying. Check the record, pay through an official channel with a verifiable receipt, and take discrepancies to the collecting body.",
      },
      { type: "heading", level: 2, text: "Checking the bill on the Excise tax portal" },
      {
        type: "paragraph",
        text: "The department's tax portal at taxportal.excise.gos.pk lists an Online Property Tax Payment route that works without a login: you enter your property tax account number, in the format printed on your demand notice or previous challan, complete the security check the page shows, and the portal displays the bill with its payment options. Read the displayed record before paying — owner name, property description, period and amount — because paying against a wrong account number settles a stranger's liability while your own arrears keep growing. Where the portal offers a payment identifier for banking channels, use it exactly as generated and keep the bank or wallet receipt with the challan record.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Find your property tax account number on a previous demand notice or challan.",
          "Open taxportal.excise.gos.pk yourself and choose the online property tax payment option.",
          "Enter the account number exactly as printed and complete the page's security check.",
          "Verify the owner, property, period and amount shown before proceeding.",
          "Pay through the official option the portal presents, and save the receipt and challan copy.",
          "If the record is wrong or missing, take your documents to the collecting local council or Excise office for correction.",
        ],
      },
      {
        type: "paragraph",
        text: "This guide deliberately prints no rate, rebate percentage or due date. Assessment depends on rental value and locality category, and rebates and deadlines are announced by notification for each year; a figure copied from an old article can make you underpay and accrue surcharge, or overpay without a refund route. The amount that binds you is the one on your current demand, confirmed through the portal or the collecting council.",
      },
      { type: "heading", level: 2, text: "When the portal cannot find you" },
      {
        type: "paragraph",
        text: "A missing or mismatched record usually has a mundane cause: a mistyped account number, a property transferred without the tax record being updated, a subdivided or merged unit, or a demand now issued by the local council under its own reference. Start with the paper trail — previous challans, the sale deed or transfer letter, and CNIC — and present it to the collecting council or the district Excise office so the record can be traced from the property rather than from a number you may not have. New owners in particular should have the tax record mutated into their name promptly; paying in a previous owner's name for years creates a proof problem at the next sale, when a buyer asks for a clear tax history.",
      },
      {
        type: "paragraph",
        text: "Keep every paid challan and receipt permanently, not just for the current year. Clearance surfaces in sales and financing, and your own file beats reconstructing payments from departmental records.",
      },
      { type: "heading", level: 2, text: "What to keep ready" },
      {
        type: "list",
        items: [
          "Property tax account number from a previous demand notice or challan.",
          "CNIC and ownership documents, especially after a purchase or inheritance.",
          "Previous paid challans and receipts, in year order.",
          "The name of the local council now collecting in your area, where known.",
          "A mobile number for the portal or office record.",
        ],
      },
      { type: "heading", level: 2, text: "Cautions" },
      {
        type: "callout",
        tone: "warning",
        text: "Pay property tax only through the official portal options or against a proper challan, and keep the receipt. Cash handed to a visitor without a verifiable challan settles nothing.",
      },
      {
        type: "paragraph",
        text: "Beware lookalike tax portals and messages demanding urgent payment through a link; type taxportal.excise.gos.pk or excise.gos.pk yourself. Property tax is also distinct from the federal taxes on a property transaction and from stamp duty on transfer, so a paid property tax challan does not discharge those, and a transfer tax receipt does not clear annual property tax. Each levy has its own record, and a careful owner keeps all of them.",
      },
    ],
    stepsEn: [
      "Find the property tax account number on your previous demand notice or challan.",
      "Open taxportal.excise.gos.pk and choose online property tax payment.",
      "Enter the account number and verify owner, property, period and amount.",
      "Pay through the official option shown and save the receipt.",
      "For missing or wrong records, approach the collecting local council or Excise office with your documents.",
    ],
    inputs: [
      "Property tax account number",
      "CNIC and ownership documents",
      "Previous challans and paid receipts",
      "Collecting local council details where applicable",
    ],
    warnings: [
      "Collection devolved to local councils from 1 July 2024; your current demand may come from the council, not Excise.",
      "Verify the displayed owner and property before paying; a wrong account number pays someone else's tax.",
      "Rates, rebates and due dates change by notification — rely on your current demand, not old articles.",
    ],
    faqs: [
      {
        q: "How do I check my Sindh property tax online?",
        a: "Open taxportal.excise.gos.pk, choose the online property tax payment option, and enter your property tax account number from a previous demand notice or challan. Verify the record before paying.",
      },
      {
        q: "Who collects property tax in Sindh now?",
        a: "Collection was devolved to local councils from 1 July 2024, as the Excise Department informed the Provincial Assembly. Your current demand and corrections may therefore sit with your municipal or district council.",
      },
      {
        q: "What if the portal does not find my property?",
        a: "Check the account number first, then take previous challans, ownership documents and CNIC to the collecting local council or district Excise office so the record can be traced and corrected.",
      },
      {
        q: "I just bought a property. What should I do about its tax record?",
        a: "Have the record mutated into your name with the collecting authority and keep paying against the correct account. Years of receipts in a previous owner's name create proof problems at resale.",
      },
      {
        q: "Is property tax the same as tax on buying or selling property?",
        a: "No. Annual property tax is a recurring provincial levy. Federal transaction taxes and stamp duty on transfer are separate levies with their own records.",
      },
      {
        q: "Where do I pay Sindh property tax now — Excise or my local council?",
        a: "Collection devolved to local councils from 1 July 2024, so your current demand may come from the council, while the Excise tax portal at taxportal.excise.gos.pk still offers an online property tax payment route. Follow your current demand.",
      },
      {
        q: "Can I pay Sindh property tax online with my account number?",
        a: "Yes — open taxportal.excise.gos.pk, choose online property tax payment, enter the property tax account number from your demand notice or challan, verify owner, property, period and amount, then pay and save the receipt.",
      },
      {
        q: "Why verify the owner and property before paying on the Excise portal?",
        a: "A wrong account number pays someone else's tax. Check the displayed owner, property, period and amount against your previous challans before paying, and approach the collecting local council or Excise office for wrong records.",
      },
    ],
    related: ["kmc-karachi", "sbca-e-permit", "sindh-ombudsman-complaint", "sindh-information-commission"],
    keywords: "Sindh property tax online excise tax portal account number local council challan Karachi",
    sources: [
      { label: "Sindh Excise tax portal", href: "https://taxportal.excise.gos.pk/" },
      { label: "Excise, Taxation & Narcotics Control Department, Sindh", href: "https://www.excise.gos.pk/" },
      { label: "Provincial Assembly of Sindh — Excise Department answers on property tax devolution", href: "https://pas.gov.pk/business/questios-details/33/1813" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: excise.gos.pk, pas.gov.pk`,
  },
  {
    slug: "sindh-high-court-cause-list",
    path: "/institution/sindh-high-court-cause-list/",
    portal: "sindh",
    name: "Sindh High Court — Cause List & Case Search",
    shortName: "Sindh High Court",
    dept: "High Court of Sindh",
    category: "services",
    mode: "B",
    isNew: true,
    officialUrl: "https://sindhhighcourt.gov.pk/",
    officialLabel: "sindhhighcourt.gov.pk",
    blurb:
      "Find the Sindh High Court daily cause list for Karachi, Sukkur, Hyderabad, Larkana and Mirpurkhas, and search case status by number and year.",
    title: "Sindh High Court Cause List & Case Search | PakPortalOnline",
    description:
      "Check the Sindh High Court cause list seat by seat and search case status at cases.shc.gov.pk by case number, year and category. Official links only.",
    h1: "Sindh High Court cause list: daily lists and case search by seat",
    intro: [
      "The High Court of Sindh publishes its cause lists on its own website, seat by seat, alongside a case-search system for status by case number and year. There is no single filtered list across seats, so knowing which seat holds your case matters as much as knowing the date. This guide explains the lists, the search and the court's own mobile app.",
    ],
    quickFacts: [
      { label: "Court", value: "High Court of Sindh" },
      { label: "Official website", value: "sindhhighcourt.gov.pk" },
      { label: "Case search", value: "cases.shc.gov.pk" },
      { label: "Seats", value: "Karachi (principal), Sukkur, Hyderabad, Larkana, Mirpurkhas" },
      { label: "Official app", value: "Sindh High Court Mobile App (new version), as advised by the court" },
    ],
    sections: [
      { type: "heading", level: 2, text: "One court, several seats, separate lists" },
      {
        type: "paragraph",
        text: "The High Court of Sindh sits principally at Karachi, with a bench at Sukkur and circuit courts at Hyderabad, Larkana and Mirpurkhas. Each seat publishes its own daily cause list of cases fixed before its benches, and the court's cause-list page is a set of links organised by seat rather than one searchable register. A litigant who opens the Karachi list for a Hyderabad case will conclude wrongly that the case is not fixed; the first step is always identifying the seat where the case was instituted and is being heard.",
      },
      {
        type: "paragraph",
        text: "Alongside the daily lists, the court publishes advocate-wise cause lists for several seats, arranging the same day's cases by counsel, and roster sittings showing which judges sit where. Advocates use the advocate-wise list as their working document; litigants should pair the daily list with case search.",
      },
      { type: "heading", level: 2, text: "Reading the daily cause list" },
      {
        type: "paragraph",
        text: "A cause list tells you that a case is fixed for hearing on a date, before which bench and court, and at what serial position — it does not guarantee the case will be reached or decided that day, since benches rise, matters are adjourned and urgent cases intervene. Lists for a hearing date are generally published ahead of the day and can be revised, so the list should be rechecked before travelling to court, particularly where a supplementary or revised list has been issued. Note the court number, bench composition and serial number, and confirm with your counsel, because appearance and pass-over requests are managed in the courtroom, not online.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Identify the seat holding your case: Karachi, Sukkur, Hyderabad, Larkana or Mirpurkhas.",
          "Open sindhhighcourt.gov.pk and follow the Cause List links for that seat.",
          "Find your case by number and party names, and note the bench, court and serial number.",
          "Recheck the list before the hearing date for revisions or supplementary lists.",
          "Confirm appearance arrangements with your advocate; the list alone does not secure a hearing.",
        ],
      },
      { type: "heading", level: 2, text: "Searching case status instead" },
      {
        type: "paragraph",
        text: "Where the question is not tomorrow's hearing but the state of a case — its stage, last order or next date — the court's case-search system at cases.shc.gov.pk is the right tool. It offers search by seat, with fields such as case number, case year, category, bench and court on the advanced form. Enter the number exactly as instituted, because a constitutional petition, civil suit, criminal appeal and miscellaneous application live in different series, and a correct number in the wrong category returns nothing. Read judgments through the court's case-law resources, not social-media summaries.",
      },
      {
        type: "paragraph",
        text: "District and sessions courts in Sindh are a separate tier with their own case information arrangements; a case pending before a district judge will not appear in the High Court's lists, and searching for it there wastes the morning of a hearing. Match the forum on your case file to the system you search.",
      },
      { type: "heading", level: 2, text: "The court's mobile app and notices" },
      {
        type: "paragraph",
        text: "The court advises advocates and litigants to use the Sindh High Court Mobile App (new version) from the Play Store, together with advance case search, advocate-wise search and the cause list, for case information. Install it only through the official store listing the court points to, and treat forwarded screenshots of lists as unverified: a screenshot carries no date guarantee and cannot show a revision issued an hour later. Court website notices govern any e-notice or e-filing facility for a seat or case type.",
      },
      { type: "heading", level: 2, text: "What to keep ready" },
      {
        type: "list",
        items: [
          "Case number, year and category exactly as instituted.",
          "The seat where the case is pending and your advocate's name.",
          "Party names as they appear on the case file.",
          "The last order sheet or diary entry, for comparing against the search result.",
          "CNIC and case documents if attending court in person.",
        ],
      },
      { type: "heading", level: 2, text: "Cautions" },
      {
        type: "callout",
        tone: "warning",
        text: "A cause-list entry is not a promise that your case will be heard or decided that day. Recheck for revised lists and confirm with your counsel before travelling.",
      },
      {
        type: "paragraph",
        text: "Never pay anyone who promises to get a case fixed, listed early or decided favourably; listing follows the court's own process, and such offers are fraud or worse. Use only sindhhighcourt.gov.pk and cases.shc.gov.pk for lists and status, typed by you, and treat payment demands arriving by message in the court's name as scams. Court information on this page is a reading aid, not legal advice; for strategy, limitation and appearance, your advocate remains the authority.",
      },
    ],
    stepsEn: [
      "Identify the seat: Karachi, Sukkur, Hyderabad, Larkana or Mirpurkhas.",
      "Open the Cause List section on sindhhighcourt.gov.pk for that seat.",
      "Locate your case and note bench, court and serial number.",
      "Use cases.shc.gov.pk to search status by case number, year and category.",
      "Recheck for revised lists before the hearing and confirm with counsel.",
    ],
    inputs: [
      "Case number, year and category",
      "Seat where the case is pending",
      "Party names and advocate name",
      "Last order or diary details for comparison",
    ],
    warnings: [
      "Each seat publishes its own list; the wrong seat's list will not show your case.",
      "Lists can be revised; recheck before travelling and do not rely on screenshots.",
      "District court cases do not appear in High Court lists.",
    ],
    faqs: [
      {
        q: "Where is the Sindh High Court cause list published?",
        a: "On the court's official website, sindhhighcourt.gov.pk, organised seat by seat: Karachi principal seat, Sukkur bench, and Hyderabad, Larkana and Mirpurkhas circuit courts.",
      },
      {
        q: "How do I search the status of my Sindh High Court case?",
        a: "Use cases.shc.gov.pk, choose the seat, and enter the case number, year and category exactly as instituted. A correct number in the wrong category will not return the case.",
      },
      {
        q: "What is an advocate-wise cause list?",
        a: "A version of the day's list arranged by counsel rather than by court, published for several seats so advocates can see all their fixed matters together.",
      },
      {
        q: "Does appearing in the cause list guarantee my case will be heard?",
        a: "No. It means the case is fixed for that date and bench. Benches rise and matters are adjourned, so recheck revised lists and confirm appearance with your advocate.",
      },
      {
        q: "Is there an official Sindh High Court app?",
        a: "The court advises using the Sindh High Court Mobile App (new version) from the Play Store, alongside advance case search, advocate-wise search and the cause list. Install only the genuine listing.",
      },
      {
        q: "Can a district court case appear in the Sindh High Court cause list?",
        a: "No — district court cases do not appear in High Court lists. The High Court of Sindh publishes cause lists seat by seat for its own cases, with status search at cases.shc.gov.pk.",
      },
      {
        q: "Why recheck the cause list before the hearing?",
        a: "Lists can be revised, so recheck for a revised list before travelling and confirm with counsel rather than relying on a screenshot.",
      },
      {
        q: "Which seat's cause list should I open?",
        a: "The seat where your case is pending — Karachi (principal), Sukkur, Hyderabad, Larkana or Mirpurkhas. Each seat publishes its own list on sindhhighcourt.gov.pk, and the wrong seat's list will not show your case.",
      },
    ],
    related: ["sindh-ombudsman-complaint", "sindh-information-commission", "sindh-police-services", "sindh-safe-cities-authority"],
    keywords: "Sindh High Court cause list case search Karachi Sukkur Hyderabad Larkana Mirpurkhas SHC",
    sources: [
      { label: "High Court of Sindh — official website", href: "https://sindhhighcourt.gov.pk/" },
      { label: "Sindh High Court — case search", href: "https://cases.shc.gov.pk/" },
    ],
    lastUpdated: "2026-12-23",
    evidence: `${EVIDENCE}: sindhhighcourt.gov.pk`,
  },
];
