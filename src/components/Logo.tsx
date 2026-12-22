/**
 * PakPortalOnline logo — Search Portal (concept 15, picked 2026-12-22).
 *
 * Icon mark: a magnifier ring around a gold portal arch with a gold
 * handle — search and reach any official portal. Geometry is the exact
 * artwork from the approved concept board (viewBox 80x80): ring centre
 * (35,35) r25 stroke 8, handle from (53,53) to (71,71) stroke 10, arch
 * M25 50V33a10 10 0 0 1 20 0v17 with a knocked-out inner doorway.
 * The doorway is a true hole (fill-rule evenodd), so the mark sits
 * cleanly on light and dark surfaces alike. public/favicon.svg is the
 * same artwork.
 *
 * Variants: "light" = navy ring for light surfaces (mobile drawer);
 * "dark" = white ring for dark surfaces (header, footer). The arch and
 * handle stay gold (#CCA125) in both, matching the concept board.
 *
 * Wordmark: "PakPortalOnline" in Plus Jakarta Sans ExtraBold — Portal
 * in gold (#CCA125), Pak/Online in navy on light, white on dark.
 */

const ARIA_LABEL =
  "PakPortalOnline - Pakistan utility and public-services portal directory";

export type LogoVariant = "light" | "dark";

export function IconMark({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  const ring = variant === "dark" ? "#FFFFFF" : "#0B2D54";
  return (
    <svg
      viewBox="0 0 80 80"
      role="img"
      aria-label={ARIA_LABEL}
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Magnifier ring */}
      <circle cx="35" cy="35" r="25" fill="none" stroke={ring} strokeWidth="8" />
      {/* Gold handle */}
      <line x1="53" y1="53" x2="71" y2="71" stroke="#CCA125" strokeWidth="10" strokeLinecap="round" />
      {/* Gold portal arch with knocked-out inner doorway */}
      <path
        d="M25 50V33a10 10 0 0 1 20 0v17Z M32 50V38a3.5 3.5 0 0 1 7 0v12Z"
        fill="#CCA125"
        fillRule="evenodd"
      />
    </svg>
  );
}

export function LogoLockup({
  iconClassName = "h-12 w-12",
  wordmarkClassName = "text-[20px] sm:text-[24px]",
  variant = "light",
}: {
  /** Size classes for the icon mark (e.g. "h-10 w-10 sm:h-12 sm:w-12"). */
  iconClassName?: string;
  /** Size classes for the wordmark (e.g. "text-[19px] md:text-[24px]"). */
  wordmarkClassName?: string;
  /** "dark" for dark surfaces (white ring + white wordmark). */
  variant?: LogoVariant;
}) {
  const main = variant === "dark" ? "text-white" : "text-[#0B2D54]";
  return (
    <span className="flex items-center gap-[11px]">
      <IconMark className={`${iconClassName} shrink-0`} variant={variant} />
      <span className="text-left leading-none">
        <span className={`font-heading block ${wordmarkClassName} font-extrabold tracking-[-0.02em] whitespace-nowrap`}>
          <span className={main}>Pak</span>
          <span className="logo-portal-gold text-[#CCA125]">Portal</span>
          <span className={main}>Online</span>
        </span>
      </span>
    </span>
  );
}
