import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  ProviderInfo,
  getProviderIdentity,
  providerInitials,
} from "../utils/providers";
import { publicAsset } from "../router/router";

/** Append a two-digit hex alpha to a 6-digit hex color (e.g. '#0373FC' + '14'). */
function withAlpha(hex: string, alpha: string): string {
  return hex.length === 7 ? `${hex}${alpha}` : hex;
}

interface ProviderLogoProps {
  provider: ProviderInfo;
  /** Diameter in px. */
  size?: number;
  /** Alt text when the logo is the main visual; empty (decorative) by default. */
  alt?: string;
  className?: string;
  /**
   * Lift the badge off its background with the soft studio drop shadow
   * (used by the company cards; other usages keep the flat shadow-sm).
   */
  elevated?: boolean;
}

/** Soft studio drop shadow for an elevated logo badge. */
const BADGE_ELEVATION_SHADOW =
  "0 6px 16px rgba(15, 23, 42, 0.08), 0 2px 4px rgba(15, 23, 42, 0.04)";

/**
 * Round company logo. Falls back to a two-letter monogram on the brand
 * color when no logo image is seeded or the image fails to load.
 */
export function ProviderLogo({
  provider,
  size = 40,
  alt,
  className = "",
  elevated = false,
}: ProviderLogoProps) {
  const identity = getProviderIdentity(provider);
  const [failed, setFailed] = useState(false);
  const showLogo = Boolean(identity.logoImage) && !failed;
  // Descriptive alt by default ("LESCO logo"); pass alt="" only to
  // deliberately hide a logo from assistive technology.
  const logoAlt = alt ?? `${provider.name} logo`;
  // The <img> renders at 72% of the badge — give it matching
  // width/height attributes so the layout reserves the right space.
  const imgSize = Math.round(size * 0.72);

  if (showLogo) {
    return (
      <span
        aria-hidden={alt === "" ? true : undefined}
        style={{
          width: size,
          height: size,
          ...(elevated ? { boxShadow: BADGE_ELEVATION_SHADOW } : {}),
        }}
        className={`inline-flex shrink-0 items-center justify-center rounded-md bg-white border border-[#E2E8F0] ${className}`}
      >
        <img
          src={publicAsset(identity.logoImage)}
          alt={logoAlt}
          width={imgSize}
          height={imgSize}
          onError={() => setFailed(true)}
          loading="lazy"
          className="h-[72%] w-[72%] object-contain"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        backgroundColor: identity.brandColor,
        ...(elevated ? { boxShadow: BADGE_ELEVATION_SHADOW } : {}),
      }}
      className={`inline-flex shrink-0 items-center justify-center rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-bold ${className}`}
    >
      <span style={{ fontSize: Math.max(10, Math.round(size * 0.32)) }}>
        {providerInitials(provider)}
      </span>
    </span>
  );
}

interface CompanyIdentityCardProps {
  provider: ProviderInfo;
  onOpen: (providerId: string) => void;
}

/**
 * Company card for the home category grid — H1 refined landmark
 * strip (user-approved 2026-12-16): dusk gradient, the provider
 * city's real landmark silhouette on the right, real logo
 * medallion + name + city + Check bill pill on the left. Slim
 * 122px strip; grid is 1 per row mobile, 2 tablet, 3 desktop.
 * Non-electricity providers (no landmark) get the same strip in
 * their brand gradient so every category tab stays uniform.
 */
export function CompanyIdentityCard({
  provider,
  onOpen,
}: CompanyIdentityCardProps) {
  const identity = getProviderIdentity(provider);
  const caption =
    provider.id === "tesco" ? "Tribal Districts, Khyber Pakhtunkhwa" : identity.scopeLabel ?? provider.region;
  const monogram = provider.name.replace(/[^A-Za-z]/g, "").slice(0, 6).toUpperCase() || providerInitials(provider);
  return (
    <button
      type="button"
      onClick={() => onOpen(provider.id)}
      aria-label={`Check ${provider.name} bill${caption ? ` — ${caption}` : ""}`}
      className="group flex w-full items-center gap-3.5 rounded-lg border border-[#E2E8F0] bg-white p-4 text-left transition-colors hover:border-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 sm:p-5"
    >
      <span aria-hidden="true" className="inline-flex h-12 min-w-12 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 text-[11px] font-extrabold tracking-wide text-[#0F172A]">
        {monogram}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[17px] font-bold leading-tight text-[#0F172A]">{provider.name}</span>
        {caption && <span className="mt-0.5 block truncate text-[13px] text-[#475569]">{caption}</span>}
      </span>
      <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#059669]">
        Check bill
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </button>
  );
}

/**
 * Company page hero: brand-tinted gradient banner with a large centered
 * logo + H1. A missing logo falls back to the initials monogram.
 */
export function ProviderHeroBanner({ provider }: { provider: ProviderInfo }) {
  const identity = getProviderIdentity(provider);

  return (
    <section
      className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white no-print"
    >
      <div className="flex flex-col items-center gap-4 p-6 sm:p-8 text-center">
        <ProviderLogo
          provider={provider}
          size={88}
          alt={`${provider.name} logo`}
        />
        <div className="space-y-2">
          {identity.scopeLabel && (
            <span
              className="inline-flex rounded-md px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor: withAlpha(identity.brandColor, "14"),
                color: identity.brandColor,
              }}
            >
              {identity.scopeLabel}
            </span>
          )}
          {/* h2, not h1: DiscoPage already renders the page title as the
              single h1; this banner is a section heading. */}
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink">
            {provider.name} Online Bill
          </h2>
          <p className="text-sm text-ink-2 max-w-2xl mx-auto">
            Check your latest {provider.fullName} bill in seconds. Enter your{" "}
            {provider.idLabel.toLowerCase()} below to view the amount due, due
            date, and printable duplicate bill.
          </p>
        </div>
      </div>
    </section>
  );
}
