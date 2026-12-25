/**
 * Inline Email / WhatsApp / Call icons for contact buttons and links.
 * Decorative only (aria-hidden) — accessible names + tooltips carry
 * the meaning. Colour follows the surrounding text via currentColor.
 */

type IconProps = { className?: string };

export function WhatsAppIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Speech bubble with tail */}
      <path d="M21 11.5a8.5 8.5 0 0 1-12.36 7.56L3 21l1.99-5.45A8.5 8.5 0 1 1 21 11.5Z" />
      {/* Phone handset inside the bubble */}
      <g transform="translate(7.1 7.1) scale(0.41)" fill="currentColor" stroke="none">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
      </g>
    </svg>
  );
}

export function EmailIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

export function CallIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.4 21 3 13.6 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
    </svg>
  );
}

const BASE =
  "contact-icon-btn inline-flex h-12 w-12 items-center justify-center rounded-full shadow-sm ring-1 ring-slate-900/10 transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]";

function kindClass(kind: "email" | "whatsapp" | "call", onDark: boolean): string {
  if (kind === "email") return "bg-[#2563eb] text-white hover:bg-[#1d4ed8]";
  if (kind === "whatsapp") return "bg-[#25d366] text-white hover:bg-[#1eb85a]";
  return onDark
    ? "bg-white text-[#0d0c22] hover:bg-[#f3f3f4]"
    : "bg-[#0d0c22] text-white hover:bg-[#2a2947]";
}

/** Single circular icon button for a contact href (mailto / wa.me / tel). */
export function ContactIconButton({
  href,
  label,
  dark = false,
}: {
  href: string;
  label: string;
  caption?: boolean;
  dark?: boolean;
}) {
  const kind = href.startsWith("mailto:")
    ? "email"
    : href.includes("wa.me")
      ? "whatsapp"
      : "call";
  return (
    <a
      href={href}
      {...(kind === "whatsapp"
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      aria-label={label}
      title={label}
      className={`${BASE} contact-icon-${kind} ${kindClass(kind, dark)}`}
    >
      {kind === "whatsapp" ? (
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
      ) : kind === "email" ? (
        <EmailIcon className="h-6 w-6 shrink-0" />
      ) : (
        <CallIcon className="h-6 w-6 shrink-0" />
      )}
    </a>
  );
}

/**
 * Uniform icon-only contact buttons: Email, WhatsApp, Call.
 * Same size/shape/colours everywhere (contact page, footer).
 * Accessible names + tooltips carry the meaning the text used to.
 */
export function ContactIconButtons({
  email,
  tel,
  wa,
  phoneDisplay,
  className = "",
  onDark = false,
}: {
  email: string;
  tel: string;
  wa: string;
  phoneDisplay: string;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <a href={`mailto:${email}`} aria-label={`Email ${email}`} title={`Email ${email}`} className={`${BASE} contact-icon-email ${kindClass("email", onDark)}`}>
        <EmailIcon className="h-6 w-6 shrink-0" />
      </a>
      <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${phoneDisplay}`} title={`WhatsApp ${phoneDisplay}`} className={`${BASE} contact-icon-whatsapp ${kindClass("whatsapp", onDark)}`}>
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
      </a>
      <a href={tel} aria-label={`Call ${phoneDisplay}`} title={`Call ${phoneDisplay}`} className={`${BASE} contact-icon-call ${kindClass("call", onDark)}`}>
        <CallIcon className="h-6 w-6 shrink-0" />
      </a>
    </span>
  );
}
