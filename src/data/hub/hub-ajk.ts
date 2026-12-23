/**
 * Hub data — Azad Jammu & Kashmir (AJK) portal.
 *
 * Verification (23 Dec 2026, web): every official address below was
 * read on the department's own site or corroborated by indexed
 * official pages on that date — ajkpsc.gov.pk (AJK Public Service
 * Commission), ajkbise.net (AJK BISE Mirpur results/gazettes page,
 * read live), ajkpolice.gok.pk (AJK Police home + FAQ page, read
 * live) and ajk.gov.pk (Government of AJK official portal, read
 * live). No fee, helpline or app is stated unless it appeared on an
 * official page read that day; advertisement-specific amounts are
 * deliberately left to the advertisement itself.
 *
 * OMITTED per the verify-first rule: an SMS result code for BISE
 * Mirpur (circulated by third-party sites, not confirmed on the
 * board's own pages), AJKPSC fee amounts (they change by
 * advertisement), and any single transactional AJK citizen-services
 * portal (the state digital portal was still being operationalised
 * in late 2026 reporting, so services remain department-wise).
 */

import type { RouteRecord } from "../../router/routes";
import {
  buildInstitutionRecord,
  buildPortalRecord,
  getPortalMeta,
  type HubCard,
  type HubInstitution,
} from "./hubTypes";

export const INSTITUTIONS: HubInstitution[] = [
  {
    slug: "ajk-psc-jobs",
    path: "/institution/ajk-psc-jobs/",
    portal: "ajk",
    name: "AJK PSC — Jobs & Apply Online",
    shortName: "AJK PSC",
    dept: "Azad Jammu & Kashmir Public Service Commission",
    category: "jobs",
    mode: "B",
    officialUrl: "https://www.ajkpsc.gov.pk",
    officialLabel: "ajkpsc.gov.pk",
    blurb:
      "Apply for AJK government posts through the AJK Public Service Commission at ajkpsc.gov.pk — advertisements, candidate portal, schedules and results.",
    title: "AJK PSC Jobs — Apply Online at ajkpsc.gov.pk",
    description:
      "AJK PSC jobs: read the advertisement, apply through the candidate portal at ajkpsc.gov.pk, and track test schedules, interviews and results.",
    h1: "AJK PSC Jobs — How to Apply Online Through the Commission",
    ctaLabel: "Visit the official AJK PSC website",
    ctaNote:
      "Leaving PakPortalOnline opens ajkpsc.gov.pk, the Azad Jammu & Kashmir Public Service Commission's own website, where advertisements, the candidate portal and schedules are published.",
    hideCtaUrl: true,
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "AJK PSC FAQs — applying, schedules and results",
    quickFacts: [
      { label: "Authority", value: "Azad Jammu & Kashmir Public Service Commission (AJKPSC)" },
      { label: "Official site", value: "ajkpsc.gov.pk" },
      { label: "Head office", value: "Muzaffarabad, Azad Jammu & Kashmir" },
      { label: "Apply route", value: "Online through the commission's candidate portal" },
      { label: "Fee", value: "Set in each advertisement — check the official notice" },
      { label: "Schedules & results", value: "Published on the commission website" },
    ],
    intro: [
      "The Azad Jammu & Kashmir Public Service Commission (AJKPSC) recruits for gazetted and other merit-based posts in AJK government departments, and its official website is ajkpsc.gov.pk. This guide explains how an advertisement cycle actually runs — reading the notice, applying through the candidate portal, paying exactly as the advertisement directs, and then following test schedules, interviews and results on the same site — so you do not lose a post to a missed date or a lookalike jobs page.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What the AJK Public Service Commission does" },
      {
        type: "paragraph",
        text: "AJKPSC is AJK's own public service commission, separate from the federal FPSC and from the provincial commissions in Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan. Departments send it requisitions for posts that must be filled on merit, and the commission advertises them, screens or examines candidates, interviews those who qualify, and recommends names to the department. That division of labour matters when you search: a post in an AJK department advertised by AJKPSC will not appear on the FPSC website, and a federal post will not be filled through Muzaffarabad. The commission's site carries the material candidates need between advertisements as well — syllabus downloads for recurring examinations, application and challan forms, frequently asked questions, and dated schedule notices for tests and interviews.",
      },
      { type: "heading", level: 2, text: "Reading the advertisement before you apply" },
      {
        type: "paragraph",
        text: "Every AJKPSC recruitment starts with a numbered advertisement, and that document — not a jobs blog summary of it — is the contract. Read the post title and grade, the department, the number of posts and any quota or district allocation, the required qualification and experience, the age limit and any relaxation, and the domicile or state-subject condition exactly as printed. Note the closing date and whether applications are online only; recent advertisements have required submission exclusively through the commission's website. If a third-party page gives a different last date, fee or qualification from the advertisement on ajkpsc.gov.pk, trust the advertisement. Keep a saved copy of the notice with your application record, because eligibility disputes are settled against the printed terms, not against what a forwarded message claimed.",
      },
      { type: "heading", level: 2, text: "Applying through the candidate portal" },
      {
        type: "paragraph",
        text: "Apply only through the candidate portal reached from ajkpsc.gov.pk. Create your account and profile first, using a mobile number and email address you actually control, because admit-card and schedule information is tied to the application record. Fill personal details exactly as they appear on your CNIC and educational certificates — a name or date-of-birth mismatch creates verification trouble later that is far harder to fix than careful typing now. Select the correct post from the current advertisement, upload the photograph and documents in the sizes and formats the portal specifies, and review every field before final submission. Save or print the submitted application and note your application or tracking number. If the portal is slow near the closing date, that is normal for every commission in the country; applying several days early is the only reliable protection.",
      },
      { type: "heading", level: 2, text: "Fee payment — follow the advertisement, nothing else" },
      {
        type: "paragraph",
        text: "The application fee and the way it must be paid are set advertisement by advertisement, and both have changed over time as the commission has moved its systems online, so this page deliberately states no amount. Pay only the figure printed in your advertisement, only through the channel it names — whether that is a bank challan downloaded from the commission's site or a digital payment reference generated in the portal — and keep the paid challan or payment receipt with your application copy. Never send a fee to a personal account, a mobile wallet number shared in a comment, or anyone promising to submit your form for you. If a payment fails or is deducted without reflecting in the portal, contact the commission through the contact details on its own website with your application number and payment proof rather than paying a second time blindly.",
      },
      { type: "heading", level: 2, text: "Tests, interviews, results and common traps" },
      {
        type: "paragraph",
        text: "After the closing date, the commission publishes test schedules, interview schedules and results as dated notices on ajkpsc.gov.pk, so check the site regularly instead of waiting for a message that may never come. Download your roll number slip or admit card when it is issued, confirm the test centre and timing, and carry the original documents the notice asks for. Syllabus downloads on the site tell you what a recurring examination covers; prepare from the syllabus for your post rather than from generic guidebooks alone. The common traps are consistent: applying on a lookalike site, missing a schedule change published only on the website, entering certificate details carelessly, and believing anyone who claims a recommendation can be arranged. AJKPSC selection is merit-based and documented at each stage — if it is not on ajkpsc.gov.pk, treat it as unverified.",
      },
    ],
    sources: [
      { label: "AJK Public Service Commission (ajkpsc.gov.pk)", href: "https://www.ajkpsc.gov.pk" },
      { label: "Government of AJK official portal", href: "https://ajk.gov.pk/" },
    ],
    stepsEn: [
      "Open ajkpsc.gov.pk and read the current numbered advertisement in full.",
      "Check the post, qualification, age, quota and closing date against your documents.",
      "Create your candidate-portal account and complete your profile.",
      "Apply for the correct post, upload the required photo and documents, and submit before the closing date.",
      "Pay the fee exactly as the advertisement directs and keep the paid challan or receipt.",
      "Follow test schedules, interviews and results as dated notices on ajkpsc.gov.pk.",
    ],
    inputs: [
      "CNIC details exactly as printed on the card",
      "Educational certificates and transcripts for the advertised qualification",
      "Domicile or state-subject certificate where the advertisement requires it",
      "A recent photograph in the size and format the portal specifies",
      "A mobile number and email address you control",
      "The paid fee challan or digital payment receipt for your application",
    ],
    warnings: [
      "Apply only through ajkpsc.gov.pk — jobs blogs and forwarded messages are not the commission.",
      "Fee amount and payment channel change by advertisement; never pay a figure quoted anywhere else.",
      "Schedules and results are published as notices on the website; check it regularly after applying.",
      "No one can arrange a recommendation — report anyone asking for money for selection.",
    ],
    faqs: [
      {
        q: "What is the official website of AJK PSC?",
        a: "ajkpsc.gov.pk. Advertisements, the candidate portal, syllabus downloads, schedules and results are published there by the Azad Jammu & Kashmir Public Service Commission itself.",
      },
      {
        q: "Can I apply for AJK PSC jobs on paper or through a jobs site?",
        a: "Recent advertisements have required applications exclusively through the commission's website. Read your advertisement's terms and apply through the candidate portal reached from ajkpsc.gov.pk, not through any third-party page.",
      },
      {
        q: "What is the AJK PSC application fee?",
        a: "It is set in each advertisement and has changed over time, so no single figure is safe to quote. Pay only the amount and channel printed in your advertisement and keep the paid challan or receipt.",
      },
      {
        q: "Where do I find test dates, interview schedules and results?",
        a: "As dated notices on ajkpsc.gov.pk. Check the website regularly after applying, and download your roll number slip or admit card when it is issued.",
      },
      {
        q: "Is AJK PSC the same as FPSC?",
        a: "No. AJKPSC recruits for AJK government departments from Muzaffarabad; FPSC is the federal commission. An AJK department post advertised by AJKPSC will not be filled through FPSC, and vice versa.",
      },
      {
        q: "How do I apply for AJK PSC jobs online, step by step?",
        a: "Read the current numbered advertisement at ajkpsc.gov.pk in full, check the post, qualification, age, quota and closing date against your documents, create your candidate-portal account, apply for the correct post with the required photo and documents, and pay the fee exactly as the advertisement directs.",
      },
      {
        q: "Why apply several days before the AJK PSC closing date?",
        a: "Commission portals slow down near closing dates, and a missed submission loses the post entirely. Applying early also leaves time to correct a photograph or document upload and to keep the submitted application and tracking number safe.",
      },
      {
        q: "Which details must match my CNIC and certificates in the application?",
        a: "Personal details exactly as printed on your CNIC and educational certificates — a name or date-of-birth mismatch creates verification trouble later that is far harder to fix than careful typing now. Keep the advertisement copy with your application record.",
      },
    ],
    related: ["ajk-bise-mirpur-result", "ajk-police", "ajk-government-portal"],
    keywords:
      "ajk psc jobs, ajkpsc apply online, ajk public service commission, ajkpsc advertisement, ajkpsc result, ajkpsc roll number slip, muzaffarabad jobs",
    evidence:
      "Web verification 2026-12-23: ajkpsc.gov.pk read (commission site, downloads, schedules, FAQs); recent advertisement reporting corroborates online-only candidate-portal applications. Fee amounts omitted as advertisement-specific.",
  },
  {
    slug: "ajk-bise-mirpur-result",
    path: "/institution/ajk-bise-mirpur-result/",
    portal: "ajk",
    name: "AJK BISE Mirpur — Result by Roll Number",
    shortName: "BISE Mirpur AJK",
    dept: "Azad Jammu & Kashmir Board of Intermediate & Secondary Education, Mirpur",
    category: "boards",
    mode: "B",
    officialUrl: "https://ajkbise.net/results.php",
    officialLabel: "ajkbise.net",
    blurb:
      "Check AJK BISE Mirpur SSC and HSSC results by roll number at ajkbise.net, and download official result gazettes from the board itself.",
    title: "AJK BISE Mirpur Result by Roll Number — ajkbise.net",
    description:
      "AJK BISE Mirpur result: check SSC-I, SSC-II, HSSC-I and HSSC-II by roll number at ajkbise.net and download the official gazette.",
    h1: "AJK BISE Mirpur Result — Check SSC & HSSC by Roll Number",
    ctaLabel: "Open the official AJK BISE Mirpur results page",
    ctaNote:
      "Leaving PakPortalOnline opens the results and gazettes page on ajkbise.net, the board's own website, where each class result opens on the board's linked result service.",
    hideCtaUrl: true,
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "AJK BISE Mirpur FAQs — results, gazettes and services",
    quickFacts: [
      { label: "Board", value: "AJK Board of Intermediate & Secondary Education, Mirpur" },
      { label: "Official site", value: "ajkbise.net" },
      { label: "Results page", value: "ajkbise.net/results.php" },
      { label: "Classes", value: "SSC-I (9th), SSC-II (10th), HSSC-I (11th), HSSC-II (12th)" },
      { label: "Board office", value: "Sector F3 Part-I, Kotli Road, Mirpur, AJK" },
      { label: "Board phone", value: "05827-960042 (as printed on the board site)" },
    ],
    intro: [
      "The Azad Jammu & Kashmir Board of Intermediate & Secondary Education, Mirpur — AJK BISE Mirpur — conducts the SSC and HSSC examinations for AJK, and publishes results on its own website, ajkbise.net. This guide shows how to open the correct class result from the board's results page, check by roll number, and use the official gazette when you need the complete record, without trusting result sites that copy the board's name.",
    ],
    sections: [
      { type: "heading", level: 2, text: "One board for AJK, based in Mirpur" },
      {
        type: "paragraph",
        text: "Unlike Punjab or Khyber Pakhtunkhwa, where several boards divide the province between them, AJK has a single board of intermediate and secondary education, headquartered in Mirpur on Kotli Road. Whether a candidate sat the examination in Muzaffarabad, Rawalakot, Bagh, Kotli, Bhimber or Mirpur itself, the result is declared by the same board and appears through the same website. That simplifies the search — there is no second AJK board to confuse it with — but it also means result-day traffic for the whole of AJK lands on one set of services at once. If the site is slow in the first hours after a declaration, wait and retry on ajkbise.net rather than entering your roll number into an unfamiliar site that promises a faster answer.",
      },
      { type: "heading", level: 2, text: "Choosing the correct class result" },
      {
        type: "paragraph",
        text: "The board's results page, ajkbise.net/results.php, separates the online result services by examination: SSC-I for 9th class, SSC-II for 10th, HSSC-I for 11th and HSSC-II for 12th, each labelled with its annual session. Open the service that matches the examination printed on your roll number slip, for both regular and private candidates where the board lists them together. Choosing the wrong class or session is the commonest reason a genuine roll number returns nothing, because the same number can exist again in another class or year. Result cards and web results are the board's individual lookup; the gazette, described below, is the complete published record for institutions and for anyone who needs to verify an entry in full.",
      },
      { type: "heading", level: 2, text: "Checking by roll number, step by step" },
      {
        type: "paragraph",
        text: "Start from ajkbise.net and open Results & gazettes, then select your examination to reach the board's linked result service for that class. Enter your roll number exactly as printed on your roll number slip and submit; your result card or web result should show your name, subjects and marks. Read the name and class on the result before celebrating or worrying — a mistyped digit can display another candidate's result. Save or print a copy for admission use, but remember the board-issued result card and certificate remain the formal documents; an online printout supports an application, it does not replace the board's record. If nothing appears, re-check the class, session and roll number once, then ask your institution, which receives results through its own board login, before assuming the result is missing.",
      },
      { type: "heading", level: 2, text: "Gazettes, date sheets and student services" },
      {
        type: "paragraph",
        text: "Below the online result services, the same page lists official result gazettes as downloadable documents ordered by publication date, including composite and updated gazettes for earlier examinations. Schools and colleges use the gazette as the authoritative complete result, and it is also the place to confirm an entry when an individual lookup and a printed card appear to disagree. The board site's student services also link date sheets, fee-challan creation and challan-status checking, and an e-Services portal, while board resources carry notifications, model papers, curriculum and a contact directory. Use those board links for admission, rechecking or document questions and read the current notification for deadlines and fees, because both change by session and are not safely quoted from memory or from a third-party summary.",
      },
      { type: "heading", level: 2, text: "Warnings: lookalike sites and unverified shortcuts" },
      {
        type: "paragraph",
        text: "Result season attracts sites that copy board names, charge for a free result, or harvest roll numbers and phone numbers. The board publishes its result itself, free, at ajkbise.net, and its class services open on board-linked result pages from there — if a page asking for your roll number is not reached from the board's own site, do not use it. An SMS result code for this board is circulated by third-party sites but was not confirmed on the board's own pages when this guide was checked, so it is deliberately not printed here; rely on the website, your institution, or the gazette. For verification, attestation or NOC questions, use the contact routes printed on the board site, including its Mirpur office number 05827-960042, rather than any number shared in a comment or forwarded message.",
      },
    ],
    sources: [
      { label: "AJK BISE Mirpur — results & gazettes", href: "https://ajkbise.net/results.php" },
      { label: "AJK BISE Mirpur home", href: "https://ajkbise.net" },
    ],
    stepsEn: [
      "Open ajkbise.net and go to Results & gazettes.",
      "Select your examination: SSC-I (9th), SSC-II (10th), HSSC-I (11th) or HSSC-II (12th).",
      "Enter your roll number exactly as printed on your roll number slip.",
      "Confirm the name, class and session on the result before saving a copy.",
      "For the complete record, download the official gazette from the same page.",
    ],
    inputs: [
      "Roll number exactly as printed on the roll number slip",
      "Your class and examination session (SSC-I, SSC-II, HSSC-I or HSSC-II)",
      "Regular or private candidate status where the service asks for it",
    ],
    warnings: [
      "Check results only through ajkbise.net — the board result is free and needs no payment.",
      "An SMS result code circulated by third-party sites was not confirmed on the board's pages, so it is not listed here.",
      "A wrong class or session selection returns nothing even for a genuine roll number.",
      "The online result supports admissions; the board-issued card and certificate are the formal record.",
    ],
    helpline: "05827-960042",
    faqs: [
      {
        q: "How do I check my AJK BISE Mirpur result?",
        a: "Open ajkbise.net, go to Results & gazettes, select your examination — SSC-I, SSC-II, HSSC-I or HSSC-II — and enter your roll number exactly as printed on your roll number slip.",
      },
      {
        q: "Is there a separate board for Muzaffarabad or Rawalakot?",
        a: "No. AJK has one board, AJK BISE Mirpur, for the whole of Azad Jammu & Kashmir, so every district's SSC and HSSC result is declared through ajkbise.net.",
      },
      {
        q: "Where can I download the official result gazette?",
        a: "On the board's results page at ajkbise.net/results.php, below the online result services, where gazettes are listed as official documents ordered by publication date.",
      },
      {
        q: "My roll number returns nothing. What should I do?",
        a: "Re-check that you selected the correct class and session and typed the roll number exactly as printed, then ask your institution, which receives results through its board login.",
      },
      {
        q: "Can I check the result by SMS?",
        a: "An SMS code is circulated by third-party sites but was not confirmed on the board's own pages when this guide was checked, so use the board website, your institution or the gazette instead.",
      },
      {
        q: "Why does AJK have only one board for SSC and HSSC results?",
        a: "Unlike Punjab or Khyber Pakhtunkhwa, where several boards divide the province, AJK has a single Board of Intermediate & Secondary Education headquartered in Mirpur. Candidates from Muzaffarabad to Bhimber all receive results through ajkbise.net.",
      },
      {
        q: "Which class result should I open on ajkbise.net?",
        a: "The service matching the examination on your roll number slip: SSC-I for 9th, SSC-II for 10th, HSSC-I for 11th and HSSC-II for 12th, in the correct annual session. A wrong class or session returns nothing even for a genuine roll number.",
      },
      {
        q: "Can the online AJK BISE result be used for admissions?",
        a: "The online result supports admissions, but the board-issued result card and certificate are the formal record. For the complete authoritative record, download the official gazette from ajkbise.net/results.php.",
      },
    ],
    related: ["ajk-psc-jobs", "ajk-police", "ajk-government-portal"],
    keywords:
      "ajk bise mirpur result, ajkbise result roll number, mirpur board result 9th 10th 11th 12th, ajk board gazette, ssc hssc result ajk",
    evidence:
      "Web verification 2026-12-23: ajkbise.net/results.php read live (class result services, gazette list, Mirpur address, phone 05827-960042, student services). SMS code omitted — not confirmed on board pages.",
  },
  {
    slug: "ajk-police",
    path: "/institution/ajk-police/",
    portal: "ajk",
    name: "AJK Police — Complaints, Helplines & Licence",
    shortName: "AJK Police",
    dept: "Azad Jammu & Kashmir Police",
    category: "complaints",
    mode: "B",
    officialUrl: "https://ajkpolice.gok.pk/",
    officialLabel: "ajkpolice.gok.pk",
    blurb:
      "AJK Police official site at ajkpolice.gok.pk — complaint by SMS 9121 or online, Tourist Helpline 1422, driving licence verification and recruitment.",
    title: "AJK Police — Complaint, Helpline 9121 & Licence Check",
    description:
      "AJK Police: register a complaint online or by SMS to 9121, Tourist Helpline 1422, verify a driving licence and read recruitment routes at ajkpolice.gok.pk.",
    h1: "AJK Police — How to Complain, Verify a Licence and Get Help",
    ctaLabel: "Visit the official AJK Police website",
    ctaNote:
      "Leaving PakPortalOnline opens ajkpolice.gok.pk, the Azad Jammu & Kashmir Police's own website, where helplines, complaint routes and licence services are published.",
    hideCtaUrl: true,
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "AJK Police FAQs — complaints, helplines and licences",
    quickFacts: [
      { label: "Force", value: "Azad Jammu & Kashmir Police, serving since 1947" },
      { label: "Official site", value: "ajkpolice.gok.pk" },
      { label: "Complaint helpline", value: "SMS 9121 (Police Helpline)" },
      { label: "Tourist Helpline", value: "1422" },
      { label: "Headquarters", value: "Central Police Office, Chatter, Muzaffarabad" },
      { label: "CPO phone", value: "+92 (582) 2930812 as printed on the site" },
    ],
    intro: [
      "The Azad Jammu & Kashmir Police is AJK's own police force, headquartered at the Central Police Office in Chatter, Muzaffarabad, and its official website is ajkpolice.gok.pk. This guide collects what a citizen actually needs from that site — how to register a complaint, which helpline fits which situation, how driving licences are verified, where character certificates come from, and how recruitment works — using only the numbers and routes the force publishes itself.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Which number for which situation" },
      {
        type: "paragraph",
        text: "AJK Police publishes distinct routes for distinct needs, and using the right one gets a faster response. To register a complaint, SMS 9121, the Police Helpline. Tourists anywhere in AJK can call the Tourist Helpline on 1422, backed by a dedicated Tourist Police posted at entry points and tourist spots. To report suspicious activity or an unidentified object, call 15 or go to the nearest police station — and do not touch the object. The Central Police Office in Muzaffarabad is listed on the site at +92 (582) 2930812, with regional DIG offices for Muzaffarabad, Poonch and Mirpur in the site's phone directory. Save the number that matches your situation before you need it, and take numbers only from ajkpolice.gok.pk, not from forwarded posts.",
      },
      { type: "heading", level: 2, text: "Registering a complaint, three ways" },
      {
        type: "paragraph",
        text: "The force's own FAQ gives three complaint routes. Online, through its complaints service at complaints.ajkpolice.gok.pk, reached from the official site. By SMS, to 9121. Or in person, at a Complaint Redressal Center in Muzaffarabad, Jehlum Valley or Rawalakot, or at your nearest police station. Whichever route you use, write the facts plainly: what happened, where and when, who was involved, and what evidence exists, and keep any complaint or diary reference you are given so the case can be followed up. A complaint about police conduct and a report of a crime are both legitimate uses of these routes; an emergency in progress is not — that is a call to 15 or the nearest station, immediately, not a form filled in afterwards.",
      },
      { type: "heading", level: 2, text: "Driving licence verification and traffic services" },
      {
        type: "paragraph",
        text: "Licence verification in AJK depends on when the licence was issued, and the police FAQ separates the two systems clearly. New DLIMS licences can be verified through the DLIMS verification service linked from the official site, while licences issued earlier are verified through the older traffic police verification page. The site's Traffic Police page also carries the downloads applicants need — the licence application form, medical form, fee challan form, licence fee details, the theory book for the driving test and a traffic signs guide — so prepare from those official documents rather than from photocopies sold outside an office. Fee amounts and fine schedules change by notification, so read the current fee details and fines list on the official site on the day you apply or pay, and pay only against a proper challan.",
      },
      { type: "heading", level: 2, text: "Character certificates and Khidmat Markaz services" },
      {
        type: "paragraph",
        text: "Police character certificates in AJK are issued through the Police Khidmat Markaz, which also handles employee and vehicle verification, according to the force's FAQ. A character certificate form is available to download from the Traffic Police page of the official site, so complete the current form and follow the Markaz's document requirements rather than an agent's version of them. Certificates are routinely asked for by employers, educational institutions and visa processes, and the issuing office will want identity documents that match your CNIC exactly. If a third party offers a character certificate without the Markaz process, or for a fee paid to a personal account, treat it as fraudulent — a certificate that was not issued through the police system will fail the first verification it faces.",
      },
      { type: "heading", level: 2, text: "Joining AJK Police — constable and officer routes" },
      {
        type: "paragraph",
        text: "Recruitment follows two distinct paths. Constables are recruited directly, and the force's FAQ describes the standing pattern: at least matriculation, age 18 to 28, and selection in three stages — documents, measurement and race; a written examination; and an interview. Officer ranks come through the Public Service Commission: ASPs are recruited through the commission, and half of ASI posts are filled through the commission with the other half by promotion from Head Constables, which connects this page to the AJK PSC guide linked below. Standing criteria are not a live advertisement, however — apply only when a current recruitment notice is published through official channels, follow its exact eligibility, dates and application method, and never pay anyone who promises a place in the force.",
      },
    ],
    sources: [
      { label: "AJK Police official website", href: "https://ajkpolice.gok.pk/" },
      { label: "AJK Police FAQs — helplines, complaints & licences", href: "https://ajkpolice.gok.pk/faq/" },
    ],
    stepsEn: [
      "For a complaint, SMS 9121, use the online complaints service from ajkpolice.gok.pk, or visit a Complaint Redressal Center or your nearest station.",
      "Tourists call 1422; suspicious activity is reported on 15 or at the nearest police station.",
      "Verify a new DLIMS licence through the DLIMS service, and an older licence through the traffic police verification page.",
      "Download licence forms, fee details and the theory book from the site's Traffic Police page.",
      "For a character certificate, complete the official form and apply through the Police Khidmat Markaz.",
    ],
    inputs: [
      "For a complaint: what happened, where, when, who was involved, and any evidence",
      "For licence verification: the licence number and holder details as printed",
      "For a character certificate: the official form and identity documents matching your CNIC",
      "For recruitment: documents proving age and qualification as the current advertisement requires",
    ],
    warnings: [
      "Take helpline numbers only from ajkpolice.gok.pk — the complaint SMS number is 9121 and the Tourist Helpline is 1422.",
      "An emergency in progress needs a call to 15 or the nearest station, not an online complaint form.",
      "Pay licence fees only against an official challan, at the amount in the current fee details on the site.",
      "Never pay anyone promising recruitment, a character certificate or a licence outside the official process.",
    ],
    helpline: "9121 (SMS)",
    faqs: [
      {
        q: "How do I register a complaint with AJK Police?",
        a: "Three ways, per the force's FAQ: online through the complaints service linked from ajkpolice.gok.pk, by SMS to 9121, or in person at a Complaint Redressal Center in Muzaffarabad, Jehlum Valley or Rawalakot, or your nearest police station.",
      },
      {
        q: "What is the AJK Police helpline number?",
        a: "SMS 9121 registers a complaint on the Police Helpline. Tourists call 1422, suspicious activity is reported on 15, and the Central Police Office in Muzaffarabad is listed at +92 (582) 2930812.",
      },
      {
        q: "How can I verify my AJK driving licence?",
        a: "New DLIMS licences verify through the DLIMS verification service linked from the official site; licences issued earlier verify through the older traffic police verification page. The FAQ on ajkpolice.gok.pk links both.",
      },
      {
        q: "Where do I get a police character certificate in AJK?",
        a: "Through the Police Khidmat Markaz, which also handles employee and vehicle verification. Download the current form from the site's Traffic Police page and follow the Markaz's document requirements.",
      },
      {
        q: "How do I join AJK Police?",
        a: "Constables are recruited directly — the FAQ describes matriculation, age 18 to 28, and document/measurement/race, written and interview stages — while ASPs and half of ASIs come through the Public Service Commission. Apply only against a current official advertisement.",
      },
      {
        q: "Why are there different AJK Police numbers for complaints, tourists and emergencies?",
        a: "Each route fits a situation: SMS 9121 registers a complaint on the Police Helpline, tourists call 1422, and suspicious activity or an emergency in progress goes to 15 or the nearest station — not an online form. Using the right number gets a faster response.",
      },
      {
        q: "Which AJK driving licences verify through DLIMS?",
        a: "New DLIMS licences verify through the DLIMS verification service linked from ajkpolice.gok.pk; licences issued earlier verify through the older traffic police verification page. Licence forms, fee details and the theory book are on the site's Traffic Police page.",
      },
      {
        q: "Can I pay someone to arrange AJK Police recruitment or a licence?",
        a: "No — never pay anyone promising recruitment, a character certificate or a licence outside the official process. Pay licence fees only against an official challan at the amount in the current fee details on ajkpolice.gok.pk.",
      },
    ],
    related: ["ajk-psc-jobs", "ajk-bise-mirpur-result", "ajk-government-portal"],
    keywords:
      "ajk police complaint 9121, ajk police helpline, tourist helpline 1422 ajk, ajk driving licence verification dlims, ajk police character certificate, ajk police jobs",
    evidence:
      "Web verification 2026-12-23: ajkpolice.gok.pk home and /faq/ read live (SMS 9121, Tourist Helpline 1422, 15, CPO Chatter Muzaffarabad, complaint routes, DLIMS/legacy licence verification, Khidmat Markaz, recruitment pattern).",
  },
  {
    slug: "ajk-government-portal",
    path: "/institution/ajk-government-portal/",
    portal: "ajk",
    name: "AJK Government Portal — Departments & Services",
    shortName: "AJK Government",
    dept: "Government of the State of Azad Jammu & Kashmir",
    category: "services",
    mode: "B",
    officialUrl: "https://ajk.gov.pk/",
    officialLabel: "ajk.gov.pk",
    blurb:
      "The Government of AJK official portal at ajk.gov.pk — departments, news and the route to each AJK service, from PSC jobs to police and board results.",
    title: "AJK Government Portal ajk.gov.pk — Departments & Services",
    description:
      "Government of Azad Jammu & Kashmir portal at ajk.gov.pk: find departments and official services, and reach AJK PSC, BISE Mirpur and AJK Police correctly.",
    h1: "AJK Government Portal — Finding Departments and Official Services",
    ctaLabel: "Visit the official AJK government portal",
    ctaNote:
      "Leaving PakPortalOnline opens ajk.gov.pk, the official portal of the Government of the State of Azad Jammu & Kashmir, where departments and government news are published.",
    hideCtaUrl: true,
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "AJK government portal FAQs — departments and services",
    quickFacts: [
      { label: "Government", value: "Government of the State of Azad Jammu & Kashmir" },
      { label: "Official portal", value: "ajk.gov.pk" },
      { label: "Seat of government", value: "Muzaffarabad" },
      { label: "Institutions", value: "President, Prime Minister, Legislative Assembly, Supreme & High Courts" },
      { label: "Services model", value: "Department-wise websites; state digital portal being rolled out" },
      { label: "Key services here", value: "AJK PSC jobs, BISE Mirpur results, AJK Police" },
    ],
    intro: [
      "Azad Jammu & Kashmir is a self-governing state with its own President, Prime Minister, Legislative Assembly and courts, and the official portal of its government is ajk.gov.pk. This guide explains what that portal does, how AJK services are organised department by department, and how to reach the three services citizens ask for most — Public Service Commission jobs, board results and the police — through their own official sites instead of lookalikes.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What ajk.gov.pk is — and is not" },
      {
        type: "paragraph",
        text: "The portal presents itself as the official portal of the Government of the State of Azad Jammu & Kashmir: an overview of AJK, latest government news and video updates, and a departments section that is the front door to the administration in Muzaffarabad. It is an information and directory portal, not a single counter where every AJK service is completed in one login. That distinction saves real frustration: a board result, a commission application and a police complaint each live on the responsible institution's own website, and the portal's job is to point you to the right department. In late 2026 the AJK government publicly directed its IT Board to expedite a unified official digital portal for online services, so expect this picture to keep changing — and check ajk.gov.pk for the current route rather than relying on an old bookmark.",
      },
      { type: "heading", level: 2, text: "How AJK government services are organised" },
      {
        type: "paragraph",
        text: "AJK runs its own departments and institutions rather than provincial offices of a larger province, so the service map follows AJK's own structure: a Public Service Commission for merit recruitment, a single Board of Intermediate & Secondary Education at Mirpur for SSC and HSSC examinations, its own police force, and departments for areas such as health, education, finance, revenue, electricity, tourism and local government. When you need a service, identify the owning department or institution first, then use its official site — the pattern this hub follows for AJK PSC, BISE Mirpur and AJK Police below. If you cannot tell which department owns your problem, start from the departments section of ajk.gov.pk and the government news there, and only then follow the link outward, checking that the address you land on is the department's own.",
      },
      { type: "heading", level: 2, text: "The three services citizens ask for most" },
      {
        type: "paragraph",
        text: "Most AJK service searches end at one of three institutions, each covered by its own guide on this portal. Government jobs advertised on merit go through the Azad Jammu & Kashmir Public Service Commission at ajkpsc.gov.pk, where numbered advertisements, the candidate portal, schedules and results are published. Matric and intermediate results for the whole of AJK are declared by AJK BISE Mirpur at ajkbise.net, checked by roll number from its results page, with official gazettes for the complete record. Police complaints, helplines and licence verification sit with AJK Police at ajkpolice.gok.pk — complaint by SMS to 9121 or online, Tourist Helpline 1422. Using those exact addresses, reached from the guides below, is the simplest protection against the lookalike sites that copy AJK institution names every result and recruitment season.",
      },
      { type: "heading", level: 2, text: "Checking an AJK link is genuine" },
      {
        type: "paragraph",
        text: "Official AJK addresses follow recognisable patterns — ajk.gov.pk for the government portal and its department subdomains, ajkpsc.gov.pk for the commission, ajkpolice.gok.pk for the police, and ajkbise.net for the board — so read the address bar before entering a CNIC, a roll number or a payment. Be equally careful with content: if any page, official-looking or not, shows unrelated commercial advertising or asks for payment to a personal account, stop and re-enter through the known official address typed yourself. Government fees in AJK are paid against official challans or the payment channel named in the relevant notice, never to an individual's wallet. And because department sites are reorganised from time to time, prefer the department link reached from ajk.gov.pk today over a deep link forwarded months ago.",
      },
      { type: "heading", level: 2, text: "When the service is not online" },
      {
        type: "paragraph",
        text: "Not every AJK service has an online route yet, and an honest guide should say so plainly. Where no official online check or application exists, the correct route is the department or district office that owns the record, with your CNIC and supporting documents, and a written receipt or diary number for anything you submit. The state's digital-portal rollout is intended to bring more services online, but until a service is actually published on an official AJK address, treat any website claiming to complete it for a fee as unverified. PakPortalOnline's AJK guides follow the same rule: they explain the verified route, link the official site, and state clearly where the online route ends and the office visit begins.",
      },
    ],
    sources: [
      { label: "Government of AJK — official portal", href: "https://ajk.gov.pk/" },
      { label: "AJK Public Service Commission", href: "https://www.ajkpsc.gov.pk" },
      { label: "AJK Police", href: "https://ajkpolice.gok.pk/" },
    ],
    stepsEn: [
      "Open ajk.gov.pk and use the departments section to identify the department that owns your service.",
      "Follow the link to that department's own official website and check the address bar.",
      "For jobs, use ajkpsc.gov.pk; for board results, ajkbise.net; for police matters, ajkpolice.gok.pk.",
      "Complete the service on the institution's site, paying only against an official challan or named channel.",
      "Where no online route exists, visit the owning department or district office with your CNIC and documents.",
    ],
    inputs: [
      "The department or institution that owns your service",
      "CNIC and supporting documents for the specific service",
      "For jobs: the advertisement number; for results: your roll number; for police: the facts of the complaint",
    ],
    warnings: [
      "ajk.gov.pk is an information and directory portal — services are completed on each institution's own site.",
      "Type official addresses yourself; do not follow forwarded links asking for CNIC or payment details.",
      "Ignore unrelated commercial links or personal-account payment requests on any page claiming to be official.",
      "Until a service appears on an official AJK address, treat paid third-party completion offers as unverified.",
    ],
    faqs: [
      {
        q: "What is the official website of the AJK government?",
        a: "ajk.gov.pk, the official portal of the Government of the State of Azad Jammu & Kashmir, carrying the AJK overview, government news and the departments section.",
      },
      {
        q: "Can I complete all AJK services on ajk.gov.pk with one login?",
        a: "No. The portal is an information and directory front door; services are completed department-wise on each institution's own site, while a unified state digital portal is being rolled out.",
      },
      {
        q: "Where do AJK government jobs, board results and police complaints live?",
        a: "Jobs through AJK PSC at ajkpsc.gov.pk, SSC and HSSC results through AJK BISE Mirpur at ajkbise.net, and police complaints and helplines through AJK Police at ajkpolice.gok.pk.",
      },
      {
        q: "How do I know an AJK government link is genuine?",
        a: "Check the address pattern — ajk.gov.pk and its subdomains, ajkpsc.gov.pk, ajkpolice.gok.pk, ajkbise.net — and re-enter by typing the address yourself if anything asks for payment to a personal account.",
      },
      {
        q: "What if my AJK service has no online route?",
        a: "Use the department or district office that owns the record, carry your CNIC and documents, and keep a receipt or diary number. Treat any paid website claiming to complete it online as unverified.",
      },
      {
        q: "Why can I not finish every AJK service inside ajk.gov.pk?",
        a: "The portal is an information and directory front door — AJK overview, government news and the departments section — while services are completed department-wise on each institution's own site. A unified state digital portal is being rolled out, but it is not yet the single counter.",
      },
      {
        q: "Which official address patterns should AJK citizens trust?",
        a: "ajk.gov.pk and its department subdomains, ajkpsc.gov.pk for the Public Service Commission, ajkpolice.gok.pk for the police, and ajkbise.net for the board. Type the address yourself before entering a CNIC, roll number or payment.",
      },
      {
        q: "Can a paid website complete an AJK service that has no online route?",
        a: "Treat that offer as unverified. Where no official online check or application exists, the correct route is the department or district office that owns the record, with your CNIC and documents and a written receipt or diary number.",
      },
    ],
    related: ["ajk-psc-jobs", "ajk-bise-mirpur-result", "ajk-police"],
    keywords:
      "ajk government portal, ajk.gov.pk, government of azad jammu kashmir departments, ajk online services, muzaffarabad government",
    evidence:
      "Web verification 2026-12-23: ajk.gov.pk read live (official portal, self-governing institutions, news, departments). Unified digital portal still being operationalised per Sep 2026 Dawn reporting — services stated as department-wise.",
  },
];

/**
 * Already-live bill page shown as a utilities card on the AJK portal
 * (its page is not rebuilt here). Mode "B": the bill is checked on
 * the official PITC AJK page, not fetched inside PakPortalOnline.
 */
const LIVE_CARDS: HubCard[] = [
  {
    name: "AJK Electricity Bill — Duplicate Bill Check",
    shortName: "AJK Electricity",
    dept: "Azad Jammu & Kashmir Electricity Department (AJKED)",
    category: "utilities",
    mode: "B",
    path: "/ajk-electricity-bill/",
    blurb:
      "Check your AJK electricity bill with the 18-digit reference number or 10-digit Customer ID on the official PITC AJK page.",
    keywords:
      "ajk electricity bill, ajked bill check, azad kashmir bijli bill, ajk duplicate bill, pitc ajk bill",
  },
];

export function buildHubRecords(): RouteRecord[] {
  const portal = getPortalMeta("ajk");
  const all: HubCard[] = [...INSTITUTIONS, ...LIVE_CARDS];
  const cardsByPath = new Map(all.map((c) => [c.path, c]));
  return [
    buildPortalRecord(portal, all),
    ...INSTITUTIONS.map((inst) =>
      buildInstitutionRecord(inst, portal, cardsByPath),
    ),
  ];
}
