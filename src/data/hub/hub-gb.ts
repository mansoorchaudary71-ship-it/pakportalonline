/**
 * Hub data — Gilgit-Baltistan (GB) portal.
 *
 * Verification (23 Dec 2026, web): gilgitbaltistan.gov.pk (Government
 * of Gilgit-Baltistan), gbp.gov.pk (Gilgit-Baltistan Police home +
 * police-stations list) and examinations.kiu.edu.pk (Karakoram
 * International University External Examination portal) were read
 * live that day. Two naming traps are handled honestly:
 *
 *  1. GB PSC — a Gilgit-Baltistan Public Service Commission is
 *     envisaged in GB's governance framework and named in the GB
 *     government portal's FAQ, but no operating commission website
 *     could be verified, and BS-16-and-above recruitment including
 *     the GB Combined Competitive Examination has in practice been
 *     conducted by FPSC on GB's requisitions (Dawn, Feb 2024). The
 *     page is therefore guide-only with NO officialUrl — candidate
 *     domains circulating on third-party sites were not confirmed
 *     and are not linked.
 *  2. "BISE Karakoram" — there is no standalone board by that name.
 *     The exact institution is the Karakoram International
 *     University Examination Board (External Examination KIU),
 *     which conducts SSC/HSSC for its affiliated institutions;
 *     many GB institutions instead sit FBISE examinations.
 *
 * No fee, helpline or app is stated unless it appeared on an
 * official page read that day.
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
    slug: "gb-public-service-commission",
    path: "/institution/gb-public-service-commission/",
    portal: "gb",
    name: "GB PSC — Gilgit-Baltistan Jobs Guide (FPSC Route)",
    shortName: "GB PSC Guide",
    dept: "Gilgit-Baltistan government recruitment (FPSC-conducted)",
    category: "jobs",
    mode: "B",
    isGuideOnly: true,
    ctaInternal: {
      label: "Read the Gilgit-Baltistan government portal guide",
      href: "/institution/gilgit-baltistan-government-portal/",
    },
    blurb:
      "Honest guide to GB PSC jobs: no verified commission website exists — BS-16+ and GBCCE recruitment runs through FPSC and department advertisements.",
    title: "GB PSC Jobs Guide — FPSC Route for Gilgit-Baltistan",
    description:
      "GB PSC explained honestly: no verified GBPSC website — Gilgit-Baltistan BS-16+ posts and the GB Combined Competitive Examination are recruited through FPSC.",
    h1: "GB PSC Jobs — The Honest Route to Gilgit-Baltistan Government Posts",
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "GB PSC FAQs — commission status and the FPSC route",
    quickFacts: [
      { label: "Commission status", value: "Envisaged in GB's framework; no verified operating website" },
      { label: "Official GBPSC site", value: "None verified on 23 Dec 2026 — do not trust lookalikes" },
      { label: "BS-16 & above recruitment", value: "Conducted by FPSC on GB government requisitions" },
      { label: "Competitive exam", value: "GB Combined Competitive Examination (GBCCE), via FPSC" },
      { label: "Other posts", value: "Advertised by the recruiting GB department itself" },
      { label: "GB government portal", value: "gilgitbaltistan.gov.pk" },
    ],
    intro: [
      "Candidates searching for GB PSC jobs deserve a straight answer first: unlike Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan and AJK, Gilgit-Baltistan does not have a public service commission with a verified operating website where you apply. This guide explains what exists on paper, how Gilgit-Baltistan government recruitment actually happens through FPSC and department advertisements, and how to avoid the lookalike GBPSC sites that fill the gap.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What exists on paper — and what could not be verified" },
      {
        type: "paragraph",
        text: "A Gilgit-Baltistan Public Service Commission is part of GB's governance design: the empowerment and self-governance framework envisaged a commission for the region, GB's legislative assembly passed public service commission legislation, and the Government of Gilgit-Baltistan portal's own FAQ still tells job seekers they may visit the GBPSC website or the advertising department. But when this guide was checked on 23 December 2026, no operating commission website could be verified — candidate domains named on third-party job and preparation sites could not be confirmed as official, and no current commission advertisement, chairman's office or application portal was found on an official GB address. Rather than link an unverified domain and send your CNIC and fee into the unknown, this page links none, and explains the routes that demonstrably work.",
      },
      { type: "heading", level: 2, text: "How BS-16 and above recruitment actually happens: FPSC" },
      {
        type: "paragraph",
        text: "In practice, recruitment to Gilgit-Baltistan government posts in BS-16 and above has been conducted by the Federal Public Service Commission on requisitions submitted by the GB government. Reporting in Dawn in February 2024 described the GB Chief Minister asking FPSC to expedite filling over a thousand vacant BS-16-and-above posts already requisitioned to it, and recounted the history: FPSC recruitment for GB paused after the 2009 self-governance order for want of legal cover, then resumed in 2016 after amendments. The two FPSC routes are general recruitment to departmental posts — lecturers, medical officers, engineers and similar — advertised in FPSC's consolidated advertisements, and the Gilgit-Baltistan Combined Competitive Examination for administrative posts. For both, the advertisement, application, screening or written examination and result run through FPSC's own official channels, so that is where a GB candidate watches.",
      },
      { type: "heading", level: 2, text: "The GB Combined Competitive Examination (GBCCE)" },
      {
        type: "paragraph",
        text: "The GBCCE is Gilgit-Baltistan's equivalent of a provincial PMS examination, leading to administrative posts such as Assistant Commissioner, Section Officer and Tehsildar in the GB government — but it is conducted by FPSC under special arrangements, not by a separate GB commission, precisely because an independent commission has not been operational. It runs infrequently, when the GB government requisitions posts, rather than on a fixed annual calendar, and its rules, subjects, marks distribution and eligibility are set by the rules and advertisement for that cycle; reported rule changes make old pattern summaries unreliable. The safe method is unglamorous: watch FPSC's official advertisements for a GBCCE notice, read its eligibility, domicile and age conditions in full, and prepare to the syllabus that notice prescribes. Preparation sites can help you study, but only the FPSC advertisement tells you whether an examination exists at all.",
      },
      { type: "heading", level: 2, text: "Departmental and lower-grade posts" },
      {
        type: "paragraph",
        text: "Below the FPSC-conducted grades, and for many contract or project positions, the recruiting GB department advertises the post itself — on its own official website, the GB government portal at gilgitbaltistan.gov.pk, and in newspapers. Police constable recruitment, for example, is announced through Gilgit-Baltistan Police channels, covered in the GB Police guide below. The GB portal's FAQ states the same division plainly: apply through the commission route where it applies, or through the respective department where the vacancy is advertised. Whichever route a post uses, the advertisement is the contract — qualification, domicile or district quota, age, fee and application method are whatever that notice prints, and a summary on a jobs site that differs from the notice is simply wrong.",
      },
      { type: "heading", level: 2, text: "Avoiding GBPSC lookalikes and fee scams" },
      {
        type: "paragraph",
        text: "An unverified commission is a scammer's ideal subject, because candidates cannot easily check what the real thing looks like. Treat any site claiming to be the official GBPSC application portal with suspicion unless the GB government portal or FPSC links to it, and never pay an application fee to a personal account, a mobile wallet number from a comment, or anyone offering to submit your form or secure your selection. Genuine FPSC applications and fees run through FPSC's published channels; genuine departmental applications follow the department's printed instructions. If a GB commission website is officially launched and linked from gilgitbaltistan.gov.pk, this guide will be updated to link it — until then, the honest answer remains that FPSC and the departments are the route, and this page will not pretend otherwise.",
      },
    ],
    sources: [
      { label: "Government of Gilgit-Baltistan portal", href: "https://gilgitbaltistan.gov.pk/" },
      {
        label: "Dawn — FPSC asked to expedite process to fill vacant posts in GB (Feb 2024)",
        href: "https://www.dawn.com/news/1816869",
      },
    ],
    stepsEn: [
      "For BS-16 and above GB posts, watch FPSC's official consolidated advertisements for GB cases.",
      "For the GBCCE, wait for an FPSC advertisement and read its rules, eligibility and syllabus in full.",
      "For departmental and lower-grade posts, follow the recruiting department's advertisement on its official site or gilgitbaltistan.gov.pk.",
      "Apply and pay only through the channel the advertisement itself names.",
      "Ignore any GBPSC portal or fee request not linked from an official GB or FPSC address.",
    ],
    inputs: [
      "CNIC and domicile details as the advertisement requires",
      "Educational certificates for the advertised qualification",
      "The advertisement number and post name for the case you apply against",
      "Fee payment only through the channel printed in the advertisement",
    ],
    warnings: [
      "No GBPSC website was verified on 23 Dec 2026 — this page deliberately links none.",
      "Candidate GBPSC domains on third-party sites are unconfirmed; do not enter CNIC or fee details there.",
      "GBCCE pattern summaries age quickly; only the current FPSC advertisement and rules are authoritative.",
      "Never pay anyone promising selection, a form submission or an interview call.",
    ],
    faqs: [
      {
        q: "Does Gilgit-Baltistan have a Public Service Commission?",
        a: "A commission is envisaged in GB's governance framework and named in the GB portal's FAQ, but no operating commission website could be verified when this guide was checked on 23 December 2026, so this page links none.",
      },
      {
        q: "Who conducts recruitment for GB government posts in BS-16 and above?",
        a: "FPSC, on requisitions submitted by the GB government — both general recruitment to departmental posts and the GB Combined Competitive Examination. Watch FPSC's official advertisements for GB cases.",
      },
      {
        q: "What is the GBCCE and who conducts it?",
        a: "The Gilgit-Baltistan Combined Competitive Examination, leading to administrative posts such as Assistant Commissioner, Section Officer and Tehsildar. It is conducted by FPSC under special arrangements and runs when posts are requisitioned, not on a fixed annual calendar.",
      },
      {
        q: "Where are lower-grade and departmental GB jobs advertised?",
        a: "By the recruiting department itself, on its official website, the GB government portal at gilgitbaltistan.gov.pk, and in newspapers. Follow that advertisement's eligibility, fee and application method exactly.",
      },
      {
        q: "A website says it is the official GBPSC portal. Should I apply there?",
        a: "Not unless the GB government portal or FPSC links to it. Unverified GBPSC domains circulate on third-party sites; never enter CNIC details or pay a fee on one.",
      },
      {
        q: "How do I apply for a BS-16 or above GB government post?",
        a: "Watch FPSC's official consolidated advertisements for GB cases, since FPSC conducts BS-16-and-above recruitment on GB government requisitions. Apply and pay only through the channel the advertisement itself names, with CNIC, domicile and educational certificates as it requires.",
      },
      {
        q: "Can I trust a GBPSC application portal found on a jobs site?",
        a: "No — no operating GBPSC website was verified on 23 December 2026, and candidate domains on third-party sites are unconfirmed. Do not enter CNIC or fee details there unless the GB government portal or FPSC links to it.",
      },
      {
        q: "Why does the GBCCE not run every year?",
        a: "The GB Combined Competitive Examination runs infrequently, when the GB government requisitions posts, rather than on a fixed annual calendar. It is conducted by FPSC under special arrangements, so only the current FPSC advertisement and rules are authoritative.",
      },
    ],
    related: [
      "kiu-examination-board-result",
      "gilgit-baltistan-police",
      "gilgit-baltistan-government-portal",
    ],
    keywords:
      "gb psc jobs, gbpsc, gilgit baltistan public service commission, gbcce, gb combined competitive examination fpsc, gilgit baltistan government jobs",
    evidence:
      "Web verification 2026-12-23: gilgitbaltistan.gov.pk read live (FAQ names GBPSC/department route, no commission link verified); Dawn Feb 2024 documents FPSC-conducted BS-16+ and GBCCE recruitment. Guide-only, officialUrl omitted.",
  },
  {
    slug: "kiu-examination-board-result",
    path: "/institution/kiu-examination-board-result/",
    portal: "gb",
    name: "KIU Examination Board — SSC & HSSC Result",
    shortName: "KIU Board GB",
    dept: "Karakoram International University Examination Board, Gilgit",
    category: "boards",
    mode: "B",
    officialUrl: "https://examinations.kiu.edu.pk/results",
    officialLabel: "examinations.kiu.edu.pk",
    blurb:
      "Check KIU Examination Board SSC and HSSC results by roll number at examinations.kiu.edu.pk — Gilgit-Baltistan's own board examinations, explained.",
    title: "KIU Board Result by Roll Number — Gilgit-Baltistan",
    description:
      "KIU Examination Board result: check SSC and HSSC by roll number at examinations.kiu.edu.pk, and confirm KIU versus FBISE on your admit card first.",
    h1: "KIU Examination Board Result — SSC & HSSC by Roll Number",
    ctaLabel: "Open the official KIU examinations result page",
    ctaNote:
      "Leaving PakPortalOnline opens the result search on examinations.kiu.edu.pk, the Karakoram International University external examination portal.",
    hideCtaUrl: true,
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "KIU board FAQs — results, admit cards and FBISE",
    quickFacts: [
      { label: "Exact name", value: "Karakoram International University Examination Board (External Examination KIU)" },
      { label: "Official portal", value: "examinations.kiu.edu.pk" },
      { label: "Result search", value: "Exam year, exam, session and roll number — or institution" },
      { label: "Classes", value: "SSC-I, SSC-II, HSSC-I, HSSC-II for affiliated institutions" },
      { label: "Not this board", value: "Many GB institutions sit FBISE examinations instead" },
      { label: "First check", value: "The board named on your admit card / roll number slip" },
    ],
    intro: [
      "Students searching for a BISE Karakoram result are looking for a board that does not exist under that name. Gilgit-Baltistan's own matric and intermediate examinations are conducted by the Karakoram International University Examination Board — the External Examination wing of KIU in Gilgit — through its portal at examinations.kiu.edu.pk. This guide explains how to check an SSC or HSSC result by roll number there, and how to tell whether your examination was KIU's or the Federal Board's in the first place.",
    ],
    sections: [
      { type: "heading", level: 2, text: "The exact institution: KIU Examination Board" },
      {
        type: "paragraph",
        text: "Karakoram International University, Gilgit, runs external examinations through its Examination Branch, headed by the Controller of Examinations, expressly to serve students in the far-flung areas and difficult terrain of Gilgit-Baltistan. For schools and colleges affiliated with it, that branch acts as the board: it registers candidates, issues admit cards, sets date sheets, conducts SSC and HSSC examinations in annual and second-annual sessions, and declares results. The portal describes itself as the official examination portal for External Examination Karakoram International University, and its examination forms carry the declaration candidates sign under the rules of the Karakoram International University Gilgit-Baltistan Examination Board. That full name — not BISE Karakoram, not GB Board — is what appears on official documents, and it is the name to trust.",
      },
      { type: "heading", level: 2, text: "First question: KIU or FBISE?" },
      {
        type: "paragraph",
        text: "Gilgit-Baltistan has no single board covering every institution. Many GB schools and colleges are affiliated with the Federal Board of Intermediate and Secondary Education, FBISE, while others are affiliated with the KIU Examination Board, and a candidate's result exists only with the board that examined them. Your admit card or roll number slip settles it: if it names Karakoram International University or its Examination Board, follow this guide; if it names FBISE, your result is on the Federal Board's system and will never appear on the KIU portal, however correctly you type the roll number. Checking the wrong board is the commonest reason GB students conclude a result is missing. If you no longer have the slip, ask your school or college which board it is affiliated with before searching anywhere.",
      },
      { type: "heading", level: 2, text: "Checking your result by roll number" },
      {
        type: "paragraph",
        text: "Open the result search at examinations.kiu.edu.pk/results. The form asks for the exam year, the exam, the exam session and your student roll number — printed in the board's digit format — or, alternatively, a search by institution. Select the year you sat the examination, the exact examination from your admit card, such as SSC Part-I, SSC Part-II, HSSC Part-I or HSSC Part-II, and the correct session, annual or second annual, then enter the roll number exactly as printed, including any leading zero. Confirm the name and examination on the result that appears before reading the marks, because a mistyped digit can show another candidate. Save or print a copy for admission use, remembering that the result card issued through your institution remains the formal record.",
      },
      { type: "heading", level: 2, text: "Forms, admit cards and the student corner" },
      {
        type: "paragraph",
        text: "The same portal carries the services around the examination, not only the result. Examination forms for SSC and HSSC are submitted through it, with board guidelines printed on the form itself — for fresh SSC candidates, for example, an attested 8th-pass certificate or non-schooling affidavit, a practical certificate where a practical subject is chosen, and strict subject-selection limits. The student side of the portal is also where admit cards, date sheets, syllabuses and fee challans are reached, so a candidate who registers correctly there has one official place for the whole cycle. Fees, form deadlines and rechecking procedures are set by notification for each session; read the current notice on the portal and pay only through the challan route it specifies, never a figure quoted by a third-party site.",
      },
      { type: "heading", level: 2, text: "When the result does not appear" },
      {
        type: "paragraph",
        text: "Work through the four selections before assuming anything is wrong: exam year, examination, session and roll number, in that order, against your admit card. A second-annual candidate searching the annual session, or an HSSC Part-I candidate selecting Part-II, will find nothing for a genuine roll number. Next, re-confirm the board itself — KIU versus FBISE — with your institution, which also receives its candidates' results and can raise a genuine discrepancy with the Examination Branch far faster than an individual enquiry. Contact numbers for the examination office circulate in several versions on third-party sites, so take the current number only from the KIU portal or your institution rather than from a result blog. And never pay a site that offers to reveal a KIU result: the board publishes it free on its own portal.",
      },
    ],
    sources: [
      { label: "KIU External Examination — result search", href: "https://examinations.kiu.edu.pk/results" },
      {
        label: "KIU Examination Branch — Controller's message",
        href: "https://examinations.kiu.edu.pk/message/controller",
      },
    ],
    stepsEn: [
      "Confirm from your admit card that your board is the KIU Examination Board, not FBISE.",
      "Open examinations.kiu.edu.pk/results.",
      "Select the exam year, the examination (SSC-I, SSC-II, HSSC-I or HSSC-II) and the session.",
      "Enter your roll number exactly as printed, including any leading zero.",
      "Confirm the name and examination on the result, then save or print a copy.",
    ],
    inputs: [
      "Roll number exactly as printed on the admit card",
      "Exam year and session (annual or second annual)",
      "Examination: SSC Part-I/II or HSSC Part-I/II",
      "Alternatively, your institution for an institution search",
    ],
    warnings: [
      "There is no standalone BISE Karakoram — the board is the Karakoram International University Examination Board.",
      "Many GB institutions sit FBISE exams; a Federal Board result will never appear on the KIU portal.",
      "Wrong year, examination or session selections return nothing for a genuine roll number.",
      "The board result is free on examinations.kiu.edu.pk — never pay a result site for it.",
    ],
    faqs: [
      {
        q: "Is there a BISE Karakoram board in Gilgit-Baltistan?",
        a: "No board exists under that name. GB's own SSC and HSSC examinations are conducted by the Karakoram International University Examination Board, the External Examination wing of KIU, Gilgit, at examinations.kiu.edu.pk.",
      },
      {
        q: "How do I check my KIU board result?",
        a: "Open examinations.kiu.edu.pk/results, select the exam year, examination and session from your admit card, and enter your roll number exactly as printed, including any leading zero. An institution search is also offered.",
      },
      {
        q: "My school is in GB but my result is not on the KIU portal. Why?",
        a: "Your institution may be affiliated with FBISE, the Federal Board, rather than KIU. The board named on your admit card decides where the result exists; ask your school or college if you are unsure.",
      },
      {
        q: "Which classes does the KIU Examination Board examine?",
        a: "SSC Part-I and Part-II (9th and 10th) and HSSC Part-I and Part-II (11th and 12th) for its affiliated institutions, in annual and second-annual sessions.",
      },
      {
        q: "Where do I get examination forms and admit cards?",
        a: "Through the same official portal, examinations.kiu.edu.pk, which carries examination forms with board guidelines, admit cards, date sheets, syllabuses and fee challans. Follow the current session's notification for fees and deadlines.",
      },
      {
        q: "What selections does the KIU result search ask for?",
        a: "Exam year, examination (SSC-I, SSC-II, HSSC-I or HSSC-II), session, and your roll number exactly as printed, including any leading zero — or alternatively a search by institution, at examinations.kiu.edu.pk/results.",
      },
      {
        q: "Can I check a KIU result if my institution is affiliated with FBISE?",
        a: "No — a Federal Board result will never appear on the KIU portal, because GB institutions divide between FBISE and the KIU Examination Board. The board named on your admit card decides where the result exists.",
      },
      {
        q: "Why does a genuine KIU roll number sometimes return nothing?",
        a: "Wrong selections return nothing: a second-annual candidate searching the annual session, or an HSSC Part-I candidate selecting Part-II, finds no record. Work through year, examination, session and roll number against your admit card, in that order.",
      },
    ],
    related: [
      "gb-public-service-commission",
      "gilgit-baltistan-police",
      "gilgit-baltistan-government-portal",
    ],
    keywords:
      "kiu board result, karakoram international university examination board, kiu result roll number, gilgit baltistan matric inter result, examinations.kiu.edu.pk",
    evidence:
      "Web verification 2026-12-23: examinations.kiu.edu.pk read live (official external examination portal, Controller message, result search fields exam year/exam/session/roll number or institution, SSC form guidelines). Exact name confirmed; no BISE Karakoram.",
  },
  {
    slug: "gilgit-baltistan-police",
    path: "/institution/gilgit-baltistan-police/",
    portal: "gb",
    name: "Gilgit-Baltistan Police — Stations, Jobs & Help",
    shortName: "GB Police",
    dept: "Gilgit-Baltistan Police",
    category: "complaints",
    mode: "B",
    officialUrl: "https://gbp.gov.pk/",
    officialLabel: "gbp.gov.pk",
    blurb:
      "Gilgit-Baltistan Police official site at gbp.gov.pk — police station list by district, recruitment notices and public feedback route.",
    title: "Gilgit-Baltistan Police — Stations & Jobs at gbp.gov.pk",
    description:
      "Gilgit-Baltistan Police: find your police station by district, follow constable and corporal recruitment notices, and give feedback at gbp.gov.pk.",
    h1: "Gilgit-Baltistan Police — Finding Your Station and Official Notices",
    ctaLabel: "Visit the official GB Police website",
    ctaNote:
      "Leaving PakPortalOnline opens gbp.gov.pk, the Gilgit-Baltistan Police's own website, where the station list, recruitment notices and feedback route are published.",
    hideCtaUrl: true,
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "GB Police FAQs — stations, recruitment and feedback",
    quickFacts: [
      { label: "Force", value: "Gilgit-Baltistan Police (formerly Northern Areas Police)" },
      { label: "Official site", value: "gbp.gov.pk" },
      { label: "Station list", value: "Published by district on the official site" },
      { label: "Women police stations", value: "Listed for Chilas, Astore, Gilgit, Gahkuch, Hunza, Skardu and Khaplu" },
      { label: "Recruitment", value: "Notices and shortlists published on the site's jobs pages" },
      { label: "Helpline", value: "No helpline verified on official pages read — use your station" },
    ],
    intro: [
      "The Gilgit-Baltistan Police is the law-enforcement force for Gilgit-Baltistan, and its official website is gbp.gov.pk, launched to keep the public informed of policing priorities and activities and to receive public feedback. This guide explains what a citizen can reliably get from that site — the district-wise police station list, recruitment notices and shortlists, and the feedback route — and states plainly where the official pages read for this guide did not publish a number, rather than inventing one.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What the official website is for" },
      {
        type: "paragraph",
        text: "The force's own welcome message states the website's purpose: keeping the public informed of policing aspects, priorities and activities in a timely manner, with public feedback through the site given full attention. Its stated vision is a society free of crime and injustice, and its mission is to protect lives, property and honour without discrimination through modern, proactive policing and community participation. In practical terms, the site is the force's noticeboard and directory rather than an online police station: it publishes who the force is, where its stations are, and what it is recruiting, while reports, complaints and emergencies still run through stations and officers on the ground across GB's scattered valleys, where distances make knowing your correct station essential.",
      },
      { type: "heading", level: 2, text: "Finding your police station by district" },
      {
        type: "paragraph",
        text: "The most useful page for most citizens is the station list, organised by district with each station's location. It covers Diamer stations along the Karakoram Highway and in Chilas, Darel and Tangir; Astore; Gilgit city and its surrounding stations including Airport, Basin, Jutial, Danyore, KIU, Nomal and Haramosh; Ghizer stations from Singal and Gahkuch to Yasin, Phandar and Immit; Nagar; Hunza from Aliabad to Sost dry port; Skardu and its surrounding stations; Shigar; Kharmang; and Ghanche through to Khaplu. Women police stations are listed for Chilas, Astore, Gilgit, Gahkuch, Hunza, Skardu and Khaplu. Before travelling — distances in GB are long and weather closes roads — identify the station covering the place where the incident happened, because jurisdiction follows the location of the offence, not the complainant's home district.",
      },
      { type: "heading", level: 2, text: "Reporting, complaints and feedback" },
      {
        type: "paragraph",
        text: "For a crime, an accident or an emergency, the reliable route remains the nearest police station or officer, in person or through locally known contact channels; the official pages read for this guide did not publish a verified force-wide helpline number, so none is printed here, and any number should be taken from gbp.gov.pk or your district police office rather than a forwarded post. For feedback about policing — appreciation, a suggestion, or a concern about conduct — the website itself invites public feedback and promises it full attention, and a written submission with dates, places and officer or station details is far more actionable than an anonymous message. Whatever you submit, keep copies and any reference given, and write facts plainly: what happened, where, when, and who was involved.",
      },
      { type: "heading", level: 2, text: "Recruitment: constable and corporal notices" },
      {
        type: "paragraph",
        text: "GB Police recruitment is announced through official notices, and the website's jobs pages publish the stages candidates must follow, including shortlisted-candidate lists for constable and corporal posts and eligible-candidate lists by division and batch. That publication pattern is the candidate's protection: if your name is not on the official shortlist for your division and batch, no intermediary can add it, and if it is, no one needs paying to keep it there. Eligibility, physical standards, documents, application method and dates are set by each recruitment advertisement, and the application channel named in that advertisement — whether a departmental portal or submission through district lines — is the only correct one. Read the current notice on gbp.gov.pk in full, apply exactly as it directs, and treat any fee demand outside its printed instructions as fraud.",
      },
      { type: "heading", level: 2, text: "Travellers on the Karakoram Highway" },
      {
        type: "paragraph",
        text: "GB's geography makes police information a travel essential. Stations along the Karakoram Highway — through Diamer, Gilgit, Nagar and Hunza to Sost — are listed with their locations precisely because travellers, transporters and tourists may need the nearest station far from any city. Before a long journey, note the stations on your route from the official list, keep vehicle and identity documents in order, and check road and weather conditions through official channels, since landslides and snowfall routinely change what is passable. If an incident occurs on the road, report it at the nearest station to where it happened and obtain the report reference before continuing; a report filed later in a different district is harder for everyone, including you, to pursue.",
      },
    ],
    sources: [
      { label: "Gilgit-Baltistan Police official website", href: "https://gbp.gov.pk/" },
      { label: "GB Police — all police stations", href: "https://gbp.gov.pk/police-stations/" },
      { label: "GB Police — about us", href: "https://gbp.gov.pk/about-us/" },
    ],
    stepsEn: [
      "Open gbp.gov.pk and open the police stations list.",
      "Find the district and station covering the place where the incident happened.",
      "Report in person at that station, or through locally known district police contact channels.",
      "For feedback about policing, use the feedback route on the official website with full facts.",
      "For recruitment, follow the current notice and shortlists on the site's jobs pages exactly.",
    ],
    inputs: [
      "For a report: what happened, where, when, who was involved, and any evidence",
      "Identity documents matching your CNIC",
      "For recruitment: documents and eligibility proof exactly as the current advertisement requires",
    ],
    warnings: [
      "No force-wide helpline was verified on the official pages read, so none is listed — take numbers only from gbp.gov.pk or your district police office.",
      "Jurisdiction follows where the incident happened; identify that station before travelling.",
      "Recruitment shortlists are published officially by division and batch — no one can add a name for payment.",
      "Apply for police posts only through the channel the current advertisement names.",
    ],
    faqs: [
      {
        q: "What is the official website of Gilgit-Baltistan Police?",
        a: "gbp.gov.pk. The force launched it to keep the public informed of policing priorities and activities and to receive public feedback, and it carries the station list and recruitment notices.",
      },
      {
        q: "How do I find my police station in Gilgit-Baltistan?",
        a: "Open the police stations list on gbp.gov.pk, which is organised by district with each station's location, covering Diamer, Astore, Gilgit, Ghizer, Nagar, Hunza, Skardu, Shigar, Kharmang and Ghanche, including women police stations.",
      },
      {
        q: "What is the GB Police helpline number?",
        a: "No force-wide helpline was verified on the official pages read for this guide, so none is printed here. Report at the nearest station to the incident and take any number only from gbp.gov.pk or your district police office.",
      },
      {
        q: "Where are GB Police constable and corporal shortlists published?",
        a: "On the jobs pages of gbp.gov.pk, which publish shortlisted and eligible candidate lists by division and batch. If your name is not on the official list, no intermediary can add it.",
      },
      {
        q: "How do I give feedback or complain about policing in GB?",
        a: "Through the feedback route on gbp.gov.pk, which the force says is given full attention. Write the facts plainly with dates, places and station details, and keep copies of anything you submit.",
      },
      {
        q: "Can I report a crime to GB Police through the website?",
        a: "The website's public route is feedback about policing, given full attention by the force. For a crime, accident or emergency, the reliable route is the nearest police station to where the incident happened, in person or through locally known district police channels.",
      },
      {
        q: "Why is no GB Police helpline number listed here?",
        a: "No force-wide helpline was verified on the official pages read for this guide, so none is printed rather than guessed. Take any number only from gbp.gov.pk or your district police office, not a forwarded post.",
      },
      {
        q: "Which districts have women police stations in Gilgit-Baltistan?",
        a: "The official station list on gbp.gov.pk lists women police stations for Chilas, Astore, Gilgit, Gahkuch, Hunza, Skardu and Khaplu, within its district-wise station list with locations.",
      },
    ],
    related: [
      "gb-public-service-commission",
      "kiu-examination-board-result",
      "gilgit-baltistan-government-portal",
    ],
    keywords:
      "gilgit baltistan police, gb police stations list, gbp.gov.pk, gb police constable jobs shortlist, women police station gilgit skardu",
    evidence:
      "Web verification 2026-12-23: gbp.gov.pk home, /police-stations/ and jobs listings read (district station list incl. women stations, constable/corporal shortlists, feedback purpose). No helpline verified on official pages — omitted.",
  },
  {
    slug: "gilgit-baltistan-government-portal",
    path: "/institution/gilgit-baltistan-government-portal/",
    portal: "gb",
    name: "GB Government Portal — Departments & Services",
    shortName: "GB Government",
    dept: "Government of Gilgit-Baltistan",
    category: "services",
    mode: "B",
    officialUrl: "https://gilgitbaltistan.gov.pk/",
    officialLabel: "gilgitbaltistan.gov.pk",
    blurb:
      "Government of Gilgit-Baltistan portal at gilgitbaltistan.gov.pk — core departments, notifications and the route to each GB service.",
    title: "GB Government Portal — gilgitbaltistan.gov.pk Guide",
    description:
      "Government of Gilgit-Baltistan portal guide: core departments, jobs route, notifications and how GB services are organised at gilgitbaltistan.gov.pk.",
    h1: "Gilgit-Baltistan Government Portal — Departments and Official Services",
    ctaLabel: "Visit the official GB government portal",
    ctaNote:
      "Leaving PakPortalOnline opens gilgitbaltistan.gov.pk, the Government of Gilgit-Baltistan's own portal, where core departments and notifications are published.",
    hideCtaUrl: true,
    lastUpdated: "2026-12-23",
    dateLabel: "Last updated",
    faqHeading: "GB government portal FAQs — departments and services",
    quickFacts: [
      { label: "Government", value: "Government of Gilgit-Baltistan" },
      { label: "Official portal", value: "gilgitbaltistan.gov.pk" },
      { label: "Headquarters", value: "Gilgit" },
      { label: "Core departments linked", value: "Rescue 1122, Excise & Taxation, Anti-Corruption, School Education, IT, Water & Power, Mines & Minerals" },
      { label: "Jobs route", value: "FPSC for BS-16+; recruiting department for other posts" },
      { label: "Services model", value: "Department-wise websites linked from the portal" },
    ],
    intro: [
      "The Government of Gilgit-Baltistan's official portal is gilgitbaltistan.gov.pk, the front door to the administration headquartered in Gilgit. This guide explains what the portal actually offers — its core department links, notifications and jobs guidance — how GB services are organised department by department, and how to reach the institutions citizens ask for most without falling for lookalike sites.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What the portal offers" },
      {
        type: "paragraph",
        text: "The portal introduces Gilgit-Baltistan, lists its core departments with links outward to their own sites, and carries events, downloads and notifications, project information and a frequently-asked-questions section. The department links on the homepage include Rescue 1122, Excise & Taxation, the Anti-Corruption Establishment, School Education, Information Technology, Water and Power — whose link leads to its billing service — and Mines and Minerals, alongside departments such as Higher and Technical Education, Works and Services & General Administration. Read it as a directory and noticeboard: the portal's job is to send you to the department that owns your service, where the actual application, bill, notice or record lives. A service completed on a department site reached from here is official; the same claim on an unlinked site is not.",
      },
      { type: "heading", level: 2, text: "How GB services are organised" },
      {
        type: "paragraph",
        text: "Gilgit-Baltistan is administered as a territory with its own government, assembly and departments, but several institutions citizens assume exist work differently here, and this hub states each case plainly. There is no verified public service commission website: BS-16-and-above recruitment, including the GB Combined Competitive Examination, runs through FPSC on GB requisitions, while other posts are advertised by the recruiting department — the portal's own FAQ gives that same division. There is no standalone BISE: matric and intermediate examinations are conducted by the Karakoram International University Examination Board for its affiliated institutions, while many others sit FBISE examinations. And policing is the Gilgit-Baltistan Police's own force at gbp.gov.pk. Knowing these three facts prevents most wasted searches and most scams aimed at GB citizens.",
      },
      { type: "heading", level: 2, text: "Jobs, certificates and schemes — the portal's own guidance" },
      {
        type: "paragraph",
        text: "The portal's FAQ answers the questions citizens ask most, in general terms this guide follows. For a government job, apply through the commission route where it applies or the department advertising the vacancy, following that advertisement's instructions. Registration for government schemes and programmes varies by scheme, with information and registration on the relevant department's official website. Procedures for certificates and documents such as birth, domicile and character certificates differ by document type and generally require an application form with supporting documents through the issuing office. The honest summary is that GB has no single citizen login completing every service: each scheme, certificate and vacancy has an owning department, and the portal plus the department site together tell you the current route, documents and fee.",
      },
      { type: "heading", level: 2, text: "Checking a GB link is genuine" },
      {
        type: "paragraph",
        text: "Official GB addresses follow recognisable patterns — gilgitbaltistan.gov.pk for the government portal, department sites under .gov.pk and .gog.pk domains such as gbp.gov.pk for the police and gbit.gov.pk for information technology, and examinations.kiu.edu.pk for the university examination board. Read the address bar before entering a CNIC, roll number or payment, and prefer a department link reached from the portal today over a deep link forwarded months ago, because department sites are reorganised and old addresses lapse. Fees are paid only against the challan or payment channel the relevant department notice names, never to a personal account or wallet number. If a page claiming GB government authority is not reachable from the portal and asks for money or identity details, stop and re-enter through gilgitbaltistan.gov.pk typed yourself.",
      },
      { type: "heading", level: 2, text: "When the service is not online" },
      {
        type: "paragraph",
        text: "GB's terrain shapes its administration: districts are separated by mountain passes and long road journeys, and many records and certificates still run through district and department offices in person. Where no official online route exists, the correct approach is the owning department or district office, with your CNIC and supporting documents, obtaining a receipt or diary number for anything submitted and confirming requirements before travelling, because a missing document can cost a full day's journey. PakPortalOnline's GB guides follow the same discipline as this page: they explain the verified route, link the official site, and say clearly where the online route ends. A website claiming to complete a GB government service that no department site offers, for a fee, should be treated as unverified until the department itself publishes it.",
      },
    ],
    sources: [
      { label: "Government of Gilgit-Baltistan — official portal", href: "https://gilgitbaltistan.gov.pk/" },
      { label: "GB government departments page", href: "https://gilgitbaltistan.gov.pk/pages/departments" },
    ],
    stepsEn: [
      "Open gilgitbaltistan.gov.pk and identify the core department that owns your service.",
      "Follow its link to the department's own official website and check the address bar.",
      "For jobs, use the FPSC route for BS-16+ posts and the recruiting department for other posts.",
      "For board results, use examinations.kiu.edu.pk if KIU examined you, or FBISE if it did.",
      "Where no online route exists, visit the owning department or district office with CNIC and documents.",
    ],
    inputs: [
      "The department that owns your service, scheme or certificate",
      "CNIC and supporting documents for the specific service",
      "For jobs: the advertisement; for results: your roll number and board; for bills: your consumer details",
    ],
    warnings: [
      "The portal is a directory — services are completed on each department's own site, not in one GB login.",
      "No GBPSC website is verified; BS-16+ recruitment runs through FPSC, other posts through departments.",
      "There is no standalone GB BISE — KIU Examination Board and FBISE divide GB institutions between them.",
      "Pay fees only against the challan or channel a department notice names, never a personal account.",
    ],
    faqs: [
      {
        q: "What is the official website of the Gilgit-Baltistan government?",
        a: "gilgitbaltistan.gov.pk, carrying the core department links, notifications, projects and citizen FAQs for the Government of Gilgit-Baltistan headquartered in Gilgit.",
      },
      {
        q: "Can I complete all GB services on the portal with one login?",
        a: "No. The portal is a directory and noticeboard; each service, scheme, certificate and vacancy belongs to a department and is completed on that department's site or at its office.",
      },
      {
        q: "Where do GB government jobs come from if there is no GBPSC website?",
        a: "BS-16-and-above posts, including the GB Combined Competitive Examination, are recruited through FPSC on GB requisitions; other posts are advertised by the recruiting department itself.",
      },
      {
        q: "Which board declares matric and intermediate results in GB?",
        a: "The Karakoram International University Examination Board for its affiliated institutions, and FBISE for many others. The board named on the admit card decides where a result exists.",
      },
      {
        q: "How do I know a GB government link is genuine?",
        a: "Check the address pattern — gilgitbaltistan.gov.pk, department .gov.pk or .gog.pk sites, examinations.kiu.edu.pk — and re-enter through the portal if anything asks for payment to a personal account.",
      },
      {
        q: "Why are GB services completed on department sites instead of the portal?",
        a: "gilgitbaltistan.gov.pk is a directory and noticeboard linking core departments outward to their own sites. Each service, scheme, certificate and vacancy belongs to a department and is completed there or at its office — there is no single GB login.",
      },
      {
        q: "Which departments does the GB portal link from its homepage?",
        a: "Core department links include Rescue 1122, Excise & Taxation, the Anti-Corruption Establishment, School Education, Information Technology, Water and Power (leading to its billing service), and Mines and Minerals, alongside notifications, downloads and citizen FAQs.",
      },
      {
        q: "Can I assume every GB institution I expect actually exists online?",
        a: "No — there is no verified GBPSC website and no standalone GB BISE. BS-16-and-above recruitment runs through FPSC, and matric/intermediate results divide between the KIU Examination Board and FBISE, so check the route before paying anyone.",
      },
    ],
    related: [
      "gb-public-service-commission",
      "kiu-examination-board-result",
      "gilgit-baltistan-police",
    ],
    keywords:
      "gilgit baltistan government portal, gilgitbaltistan.gov.pk, gb government departments, gb online services, gilgit government jobs",
    evidence:
      "Web verification 2026-12-23: gilgitbaltistan.gov.pk read live (core departments incl. Rescue 1122, Excise, ACE, School Education, IT, Water & Power billing; FAQ on jobs, schemes, certificates, online services).",
  },
];

export function buildHubRecords(): RouteRecord[] {
  const portal = getPortalMeta("gb");
  const all: HubCard[] = [...INSTITUTIONS];
  const cardsByPath = new Map(all.map((c) => [c.path, c]));
  return [
    buildPortalRecord(portal, all),
    ...INSTITUTIONS.map((inst) =>
      buildInstitutionRecord(inst, portal, cardsByPath),
    ),
  ];
}
