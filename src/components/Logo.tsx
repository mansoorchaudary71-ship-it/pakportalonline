/**
 * PakPortalOnline logo — unified Pakistan digital portal + utility gateway.
 *
 * Icon mark: a navy (#071C36) rounded tile holding a gold (#CCA125)
 * portal arch. The white inner doorway carries a small navy utility
 * bolt, and two white nodes on the base line read as connected services
 * feeding through one gateway. Flat shapes only, so the mark stays crisp
 * from the header down to favicon size (public/favicon.svg is the same
 * artwork).
 *
 * Wordmark: "PakPortalOnline" in Plus Jakarta Sans ExtraBold — Pak and
 * Online in slate ink, Portal in gold (#CCA125). Light mode only; the slate
 * tile and ink wordmark are designed for the light canvas.
 */

const ARIA_LABEL =
  "PakPortalOnline - Pakistan utility and public-services portal directory";

export function IconMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label={ARIA_LABEL}
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Navy tile */}
      <rect x="3" y="3" width="42" height="42" rx="11" fill="#071C36" />
      {/* Gold portal arch */}
      <path
        d="M14.5 38 V23.5 a9.5 9.5 0 0 1 19 0 V38 Z"
        fill="#CCA125"
      />
      {/* White inner doorway */}
      <path d="M19.5 38 V25 a4.5 4.5 0 0 1 9 0 V38 Z" fill="#FFFFFF" />
      {/* Utility bolt inside the doorway */}
      <path
        d="M25.6 23.8 L21.9 29.6 H24 L23.1 34.2 L27.1 28.6 H25 Z"
        fill="#0B2D54"
      />
      {/* Connected-service nodes on the base line */}
      <path d="M10 38 H38" stroke="#CCA125" strokeWidth="2" />
      <circle cx="10" cy="38" r="2.2" fill="#FFFFFF" />
      <circle cx="38" cy="38" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function LogoLockup({
  iconClassName = "h-12 w-12",
  wordmarkClassName = "text-[20px] sm:text-[24px]",
}: {
  /** Size classes for the icon mark (e.g. "h-10 w-10 sm:h-12 sm:w-12"). */
  iconClassName?: string;
  /** Size classes for the wordmark (e.g. "text-[19px] md:text-[24px]"). */
  wordmarkClassName?: string;
}) {
  return (
    <span className="flex items-center gap-[11px]">
      <IconMark className={`${iconClassName} shrink-0`} />
      <span className="text-left leading-none">
        <span className={`font-heading block ${wordmarkClassName} font-extrabold tracking-[-0.02em] whitespace-nowrap`}>
          <span className="text-[#0B2D54]">Pak</span>
          <span className="logo-portal-gold text-[#CCA125]">Portal</span>
          <span className="text-[#0B2D54]">Online</span>
        </span>
      </span>
    </span>
  );
}
