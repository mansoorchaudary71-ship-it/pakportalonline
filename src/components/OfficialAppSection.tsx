/**
 * OfficialAppSection — verified official mobile app for a provider /
 * institution page. Data lives in src/data/officialApps.ts and every
 * store link there was verified against the live Play Store / App
 * Store listing (publisher checked) on the date recorded in that file.
 * Pages with no verified official app render nothing — never a guessed
 * or clone-app link.
 */

import type { ReactElement } from "react";
import { ArrowUpRight, ShieldCheck, Smartphone } from "lucide-react";
import {
  OFFICIAL_APPS_BY_INSTITUTION,
  OFFICIAL_APPS_BY_PROVIDER,
  type OfficialApp,
} from "../data/officialApps";

export function OfficialAppSection({
  providerId,
  institutionPath,
}: {
  providerId?: string;
  institutionPath?: string;
}): ReactElement | null {
  const app: OfficialApp | undefined =
    (providerId ? OFFICIAL_APPS_BY_PROVIDER[providerId] : undefined) ??
    (institutionPath
      ? OFFICIAL_APPS_BY_INSTITUTION[institutionPath]
      : undefined);
  if (!app) return null;

  return (
    <section
      aria-label={`Official ${app.serviceName} mobile app`}
      className="overflow-hidden rounded-[4px] border border-[#0B2D54]/20 bg-surface shadow-sm"
    >
      <div className="bg-[#0B2D54] px-6 py-5 sm:px-8">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#CCA125]">
          <Smartphone className="h-4 w-4" aria-hidden="true" />
          Official mobile app
        </p>
        <h2 className="mt-2 text-xl font-extrabold tracking-[-0.01em] text-white sm:text-2xl">
          {app.heading}
        </h2>
      </div>
      <div className="space-y-4 px-6 py-6 sm:px-8">
        {app.paragraphs.map((p) => (
          <p key={p.slice(0, 40)} className="text-[15px] leading-relaxed text-ink-2">
            {p}
          </p>
        ))}
        <ul className="grid gap-2 sm:grid-cols-2">
          {app.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2 rounded-[4px] border border-slate-200/80 bg-[#F4F7FB] px-4 py-3 text-sm font-medium text-ink dark:border-line dark:bg-white/5"
            >
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#CCA125]"
                aria-hidden="true"
              />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 pt-1">
          {app.androidUrl && (
            <a
              href={app.androidUrl}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[4px] bg-[#0B2D54] px-6 py-2 text-[15px] font-bold text-white hover:bg-[#071C36]"
            >
              Get it on Google Play
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {app.iosUrl && (
            <a
              href={app.iosUrl}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[4px] bg-[#CCA125] px-6 py-2 text-[15px] font-bold text-[#071C36] hover:brightness-110"
            >
              Download on the App Store
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
        {app.extraLink && (
          <p className="text-sm text-ink-2">
            Also official:{" "}
            <a
              href={app.extraLink.url}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="font-semibold text-[#0B2D54] underline dark:text-[#CCA125]"
            >
              {app.extraLink.label}
            </a>
          </p>
        )}
        <p className="text-xs leading-relaxed text-ink-3">
          Publisher on the store listing: {app.publisher}. Install only
          from the links above or by searching the exact app name and
          checking the publisher matches — look-alike apps that ask for
          your bank login, SMS code or CNIC photo are not official.
          PakPortalOnline is an independent directory and does not own
          or operate this app.
        </p>
      </div>
    </section>
  );
}
