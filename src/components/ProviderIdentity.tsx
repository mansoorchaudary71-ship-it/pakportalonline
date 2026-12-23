import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  ProviderInfo,
  getProviderIdentity,
  providerInitials,
} from "../utils/providers";
import { publicAsset } from "../router/router";
import { DISCO_LANDMARKS } from "./DiscoLandmarks";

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
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-line ${className}`}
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
      className={`inline-flex shrink-0 items-center justify-center rounded-full text-white font-semibold shadow-sm ${className}`}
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

/** No.1 Federal Navy Solid DISCO card (user-picked 2026-12-23). */
function DiscoFederalNavyCard({
  provider,
  onOpen,
}: CompanyIdentityCardProps) {
  const identity = getProviderIdentity(provider);
  const [failed, setFailed] = useState(false);
  const showLogo = Boolean(identity.logoImage) && !failed;
  const caption =
    provider.id === "tesco" ? "Tribal Districts" : identity.scopeLabel;

  return (
    <button
      type="button"
      onClick={() => onOpen(provider.id)}
      aria-label={`Check ${provider.name} bill${caption ? ` — ${caption}` : ""}`}
      className="group disco-card relative flex min-h-[138px] w-full items-center gap-[18px] overflow-hidden rounded-[4px] p-5 text-left text-white shadow-[0_10px_24px_rgba(7,28,54,0.22)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCA125] focus-visible:ring-offset-2"
      // Inline so the site-wide .disco-card white-card rule in
      // index.css cannot override the navy/gold No.1 design.
      style={{
        background: "#0B2D54",
        border: "1px solid #0B2D54",
        borderLeft: "8px solid #CCA125",
        borderRadius: 4,
      }}
    >
      <span className="grid h-[76px] w-[76px] shrink-0 place-items-center overflow-hidden rounded-[4px] border border-[#d6e0ee] bg-white p-1.5">
        {showLogo ? (
          <img
            src={publicAsset(identity.logoImage)}
            alt={`${provider.name} logo`}
            width={64}
            height={64}
            onError={() => setFailed(true)}
            loading="lazy"
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <span
            aria-hidden="true"
            className="text-[15px] font-black text-[#0B2D54]"
          >
            {providerInitials(provider)}
          </span>
        )}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-[30px] font-extrabold leading-tight tracking-[0.01em]">
          {provider.name}
        </span>
        {caption && (
          <span className="mt-1 block truncate text-[15px] text-white/85">
            {caption}
          </span>
        )}
        <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-[4px] bg-[#CCA125] px-[18px] py-2.5 text-[15px] font-extrabold text-[#071C36]">
          Check bill
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </span>
    </button>
  );
}

/**
 * Company card for the home category grid.
 * Electricity (DISCO) cards: No.1 "Federal Navy Solid" — user-picked
 * 2026-12-23 from the DISCO card ideas board: solid navy #0B2D54,
 * 8px gold #CCA125 left bar, rectangular 4px corners, white square
 * logo tile, name + city, gold Check bill button. No rainbow
 * gradients, no landmark silhouettes or labels.
 * Non-electricity providers (gas/water/e-challan tabs below the
 * grid) keep the earlier dusk landmark strip unchanged.
 */
export function CompanyIdentityCard({
  provider,
  onOpen,
}: CompanyIdentityCardProps) {
  const identity = getProviderIdentity(provider);
  if (provider.category === "electricity") {
    return (
      <DiscoFederalNavyCard provider={provider} onOpen={onOpen} />
    );
  }
  const landmark = DISCO_LANDMARKS[provider.id];
  const caption =
    provider.id === "tesco" ? "Tribal Districts" : identity.scopeLabel;
  const gradient =
    landmark?.gradient ??
    `linear-gradient(100deg, ${identity.brandColor}, ${withAlpha(identity.brandColor, "b3")} 55%, #e8a33d)`;

  return (
    <button
      type="button"
      onClick={() => onOpen(provider.id)}
      aria-label={`Check ${provider.name} bill${caption ? ` — ${caption}` : ""}`}
      className="group disco-card relative flex h-[122px] w-full items-center overflow-hidden rounded-[20px] px-4 sm:px-5 text-left text-white shadow-[0_14px_30px_rgba(16,45,28,0.18)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oneui focus-visible:ring-offset-2"
      style={{ background: gradient }}
    >
      {/* Left scrim so name/city stay legible over the landmark */}
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(6,30,18,0.55), rgba(6,30,18,0.08) 55%, transparent)",
        }}
      />
      {/* Dusk sun */}
      <span
        aria-hidden="true"
        className="absolute right-[54px] top-[14px] h-[34px] w-[34px] rounded-full"
        style={{
          background: "radial-gradient(circle,#ffe9a8,#f6b73c)",
          boxShadow: "0 0 34px 12px rgba(246,183,60,0.45)",
        }}
      />
      {landmark ? (
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 h-[122px] w-[196px] sm:w-[220px]"
          dangerouslySetInnerHTML={{ __html: landmark.svg }}
        />
      ) : (
        /* Generic dusk skyline for non-electricity providers */
        <svg
          aria-hidden="true"
          viewBox="0 0 320 122"
          className="absolute bottom-0 right-0 h-[122px] w-[196px] sm:w-[220px]"
        >
          <g fill="#0e2418" opacity="0.85">
            <path d="M120 122V78h26v44zM152 122V58h30v64zM188 122V84h24v38zM218 122V46h32v76zM256 122V70h28v52zM288 122V90h32v32z" />
            <path d="M164 58l3-14 3 14zM231 46l3-16 3 16z" />
          </g>
          <g fill="#ffe9a8">
            <rect x="160" y="70" width="5" height="7" />
            <rect x="170" y="84" width="5" height="7" />
            <rect x="228" y="60" width="5" height="7" />
            <rect x="238" y="76" width="5" height="7" />
            <rect x="266" y="84" width="5" height="7" />
          </g>
        </svg>
      )}
      <ProviderLogo
        provider={provider}
        size={54}
        alt={`${provider.name} logo`}
        elevated
        className="relative z-[2] ring-[3px] ring-[rgba(245,197,66,0.9)]"
      />
      <span className="relative z-[2] ml-3.5 min-w-0">
        <span className="block truncate font-display text-[20px] font-extrabold leading-tight tracking-[0.01em] [text-shadow:0_2px_8px_rgba(0,0,0,0.35)]">
          {provider.name}
        </span>
        {caption && (
          <span className="mt-0.5 block truncate text-[13px] opacity-95">
            {caption}
          </span>
        )}
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[12.5px] font-extrabold text-[#0b3d20] shadow-[0_8px_18px_rgba(0,0,0,0.22)]">
          Check bill
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </span>
      {landmark && (
        <span
          aria-hidden="true"
          className="absolute bottom-[7px] right-2.5 z-[3] max-w-[46%] truncate rounded-full bg-[rgba(8,28,16,0.55)] px-2 py-[3px] text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#ffe9a8]"
        >
          {landmark.caption}
        </span>
      )}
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
      className="overflow-hidden rounded-3xl border border-line shadow-oneui no-print"
      style={{
        background: `linear-gradient(135deg, ${withAlpha(identity.brandColor, "1f")}, ${withAlpha(identity.brandColor, "08")})`,
      }}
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
              className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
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
