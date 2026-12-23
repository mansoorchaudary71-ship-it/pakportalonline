/**
 * SiteFooter — dark navy footer, light noticeable words, gold accents.
 *
 * No company-name columns: the DISCO / WASA / gas / telecom provider
 * links live on the home page and in the header nav, not here. The
 * footer is one slim row — brand, tools, guides, company — plus a
 * single-line independence note. Every link is real.
 */

import { LogoLockup } from "./Logo";
import { ContactIconButtons } from "./ContactIcons";
import { toHref } from "../router/router";

type ActiveTab = "home" | "check" | "status" | "help";

const TOOL_LINKS = [
  { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
  { label: "Meter Reading Tracker", href: "/tools/meter-reading-tracker/" },
  { label: "Net Metering Calculator", href: "/tools/net-metering-calculator/" },
  { label: "Peak Hours", href: "/tools/peak-hours/" },
];

const BILL_LINKS = [
  { label: "Electricity Bills", href: "/electricity-bills/" },
  { label: "K-Electric Bill", href: "/k-electric-bill/" },
  { label: "Gas Bills — SNGPL & SSGC", href: "/gas-bills/" },
  { label: "Water Bills — WASA & KWSC", href: "/water-bills/" },
  { label: "Internet Bills", href: "/internet-bills/" },
  { label: "Mobile Bills", href: "/mobile-bills/" },
  { label: "Vehicle & e-Challan", href: "/vehicle-challan/" },
];

const GUIDE_LINKS = [
  { label: "All Guides", href: "/guides/" },
  { label: "Find Your Reference Number", href: "/guides/find-reference-number-consumer-id/" },
  { label: "Protected vs Unprotected Slabs", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
  { label: "Helplines & Complaints", href: "/guides/utility-helplines-complaint-numbers/" },
  { label: "Help Center", href: "/help-center/" },
];

const PORTAL_LINKS = [
  { label: "Pakistan Portal", href: "/pak-portal/" },
  { label: "Punjab Portal", href: "/punjab-portal/" },
  { label: "Sindh Portal", href: "/sindh-portal/" },
  { label: "Khyber Pakhtunkhwa Portal", href: "/kpk-portal/" },
  { label: "Balochistan Portal", href: "/balochistan-portal/" },
  { label: "Azad Kashmir Portal", href: "/ajk-portal/" },
  { label: "Gilgit-Baltistan Portal", href: "/gb-portal/" },
];

const LEGAL_LINKS = [
  { label: "About PakPortalOnline", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms/" },
  { label: "Disclaimer", href: "/disclaimer/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
  { label: "Methodology", href: "/methodology/" },
  { label: "Changelog", href: "/changelog/" },
];

function FooterColumn({
  title,
  children,
  className = "",
  twoColOnMobile = false,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  /** On phones, lay this column's links out in two columns to save height. */
  twoColOnMobile?: boolean;
}) {
  return (
    <div className={`space-y-2.5 ${className}`}>
      <h3 className="font-display text-sm font-extrabold uppercase tracking-[0.08em] text-white">{title}</h3>
      <div
        className={
          twoColOnMobile
            ? "grid grid-cols-2 gap-x-4 gap-y-1.5 md:flex md:flex-col md:items-start"
            : "flex flex-col items-start gap-1.5"
        }
      >
        {children}
      </div>
    </div>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={toHref(href)}
      className="text-sm font-semibold text-[#EEF3FA] transition-colors hover:text-[#CCA125]"
    >
      {label}
    </a>
  );
}

export function SiteFooter({
  onNavigateTab,
}: {
  onNavigateTab: (tab: ActiveTab) => void;
}) {
  return (
    <>
      {/* Navy-to-gold hairline above the dark footer. */}
      <div aria-hidden="true" className="banner-gradient mt-16 h-1 w-full no-print" />
      <footer className="no-print border-t border-white/10 bg-[#071C36] py-8 text-sm text-[#EEF3FA]">
        <div className="mx-auto max-w-[1060px] px-[18px]">
          <div className="mb-8 rounded-[4px] border border-white/15 bg-white/[0.06] px-[18px] py-4 font-medium leading-relaxed text-[#EEF3FA]">
            PakPortalOnline.com is an independent citizen utility and
            public-services directory. We are not affiliated with,
            endorsed by, or operated by the Government of Pakistan or any
            provincial department.
          </div>
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            {/* Brand + contact */}
            <div className="max-w-sm space-y-2.5">
              <LogoLockup iconClassName="h-10 w-10" variant="dark" />
              <p className="font-medium leading-relaxed text-[#DCE6F2]">
                Check duplicate bills for every Pakistani utility — free, no
                sign-up, from the official portal.
              </p>
              <div className="pt-1">
                <ContactIconButtons
                  email="support@pakportalonline.com"
                  tel="tel:+923409290101"
                  wa="https://wa.me/923409290101"
                  phoneDisplay="03409290101"
                />
              </div>
              <p className="font-medium text-[#DCE6F2]">
                Electricity complaints:{" "}
                <a href="tel:118" className="footer-gold-link font-bold text-[#CCA125]">
                  118
                </a>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-6 md:flex md:flex-wrap md:gap-x-10 md:gap-y-6">
              <FooterColumn title="Bills">
                {BILL_LINKS.map((link) => (
                  <FooterLink key={link.href} href={link.href} label={link.label} />
                ))}
              </FooterColumn>

              <FooterColumn title="Tools">
                {TOOL_LINKS.map((link) => (
                  <FooterLink key={link.href} href={link.href} label={link.label} />
                ))}
              </FooterColumn>

              <FooterColumn title="Guides">
                {GUIDE_LINKS.map((link) => (
                  <FooterLink key={link.href} href={link.href} label={link.label} />
                ))}
              </FooterColumn>

              <FooterColumn title="Government Portals">
                {PORTAL_LINKS.map((link) => (
                  <FooterLink key={link.href} href={link.href} label={link.label} />
                ))}
              </FooterColumn>

              <FooterColumn
                title="Company"
                className="col-span-2"
                twoColOnMobile
              >
                {LEGAL_LINKS.map((link) => (
                  <FooterLink key={link.href} href={link.href} label={link.label} />
                ))}
                <button
                  type="button"
                  onClick={() => onNavigateTab("status")}
                  className="text-sm font-semibold text-[#EEF3FA] transition-colors hover:text-[#CCA125]"
                >
                  Saved Bills
                </button>
                <a
                  href="https://bill.pitc.com.pk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#EEF3FA] transition-colors hover:text-[#CCA125]"
                >
                  Official PITC Portal
                </a>
              </FooterColumn>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-1 border-t border-white/15 pt-5 text-[13px] font-medium text-[#CBD8EA] sm:flex-row">
            <p>
              &copy; 2026 PakPortalOnline — made for everyone waiting on a
              paper bill.
            </p>
            <p>Independent citizen utility directory.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
