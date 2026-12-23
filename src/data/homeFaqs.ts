/**
 * Home-page FAQs — the 3 questions shown in the home page's FAQs section
 * (HomeView) and in the Help Center tab (GuidesView).
 *
 * Lives in its own data module (not inside GuidesView.tsx) so the Help
 * Center tab component can be lazy-loaded: HomeView needs these FAQs on
 * the home page's initial render, but the GuidesView component itself only
 * renders when the visitor opens the Help tab.
 *
 * Answers stay verbatim — HomeView and GuidesView both render them as-is.
 */
export const FAQS = [
  {
    q: "How do I find my 14-digit WAPDA / DISCO reference number?",
    a: "Look at the top-left summary box on any previous IESCO, LESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO, or TESCO bill. Enter all 14 digits without spaces or the trailing R/U letter.",
  },
  {
    q: "Are duplicate bills printed from PakPortalOnline accepted at banks and JazzCash/Easypaisa?",
    a: "Usually, yes — a duplicate bill is accepted if it shows your reference number. Every duplicate bill sheet displays your Reference Number, Consumer ID, Payable Within Due Date, and After Due Date totals, and can be downloaded as a PDF via the Download PDF button. Confirm with your bank first if you are unsure.",
  },
  {
    q: "How do I get free SMS alerts before my due date?",
    a: "PakPortalOnline does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in Saved Bills on this site.",
  },
  {
    q: "What can I check on PakPortalOnline besides electricity bills?",
    a: "Alongside the in-page electricity bill checker for the 11 PITC distribution companies, the site guides you to the official portals for gas, water, telecom and e-Challan bills, and to federal and provincial government services — NADRA, passport, FBR, PPSC and hundreds more — grouped under the Pakistan, Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, AJK and Gilgit-Baltistan portals. Use the search box at the top of the home page to find any of them by name.",
  },
  {
    q: "Which electricity companies can I check in-page, and which open on the official site?",
    a: "The 11 PITC companies — IESCO, LESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO and TESCO — are fetched inside PakPortalOnline from the official PITC system after you enter the 14-digit reference number and the CAPTCHA. K-Electric and the gas, water and telecom providers do not offer that in-page fetch, so their cards hand you over to the provider's own official portal instead; PakPortalOnline never invents a bill it cannot fetch.",
  },
  {
    q: "Where do I find gas, water, e-Challan and telecom companies on the home page?",
    a: "The main home-page grid shows the electricity distribution companies only. Gas, Water & Sanitation, e-Challan & Vehicle and Telecommunications companies sit in their own tabs directly below that grid — tap a tab, or use the SNGPL, PTCL, WASA and e-Challan chips under the search box, and the matching tab opens for you.",
  },
  {
    q: "Can I save my reference number so I do not type it every month?",
    a: "Yes. Type your reference number into the electricity bill checker and a save option appears inside the same card: give it a label such as Home, Shop or Office and tap Save. Saved numbers stay in your own browser on this device and appear as chips in the checker next time, so one tap fills the number again.",
  },
  {
    q: "Why does the bill checker ask for a CAPTCHA?",
    a: "The CAPTCHA comes from the official PITC bill system that supplies the bill, not from PakPortalOnline. Reading it yourself proves a person is asking for the bill, which is how PITC protects consumer records from automated scraping. PakPortalOnline never solves or bypasses that check for you.",
  },
  {
    q: "Is PakPortalOnline a government website, and is it free to use?",
    a: "No — PakPortalOnline is an independent guide, not a government department, and it does not hold your record. Checking a bill and reading every guide is free and needs no sign-up; when a service belongs to a department, the guide hands you over to that department's own official website, where you enter your details yourself.",
  },
];
