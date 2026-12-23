/**
 * SiteHeader — Ronin-style floating/sticky header.
 *
 * Frosted glass (Ronin-style transparency): the bar is a very
 * see-through white (~60%) with a strong backdrop blur, and the nav
 * dropdowns, search modal and mobile drawer use the same frosted
 * glass-panel treatment, so the page behind shows through softly
 * blurred. 64px desktop / 56px mobile. Logo left, desktop nav
 * center (dropdowns for Electricity DISCOs, WASA cities, Cellular
 * and Government Portals — all built from the existing registry and routes,
 * no new data), search trigger right, and a
 * hamburger slide-over drawer under 768px. Light mode only — the
 * emerald/slate PakPortalOnline system on a white glass bar.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import {
  FETCH_PROVIDERS,
  PROVIDERS,
  getProviderIdentity,
  type ProviderInfo,
} from "../utils/providers";
import type { TrackedBill } from "../utils/billStorage";
import { IconMark, LogoLockup } from "./Logo";
import { toHref } from "../router/router";
import { ProviderLogo } from "./ProviderIdentity";

type ActiveTab = "home" | "check" | "status" | "help";

const PORTAL_TABS = [
  { label: "Pakistan", href: "/pak-portal/", match: "/pak-portal" },
  { label: "Punjab", href: "/punjab-portal/", match: "/punjab-portal" },
  { label: "Sindh", href: "/sindh-portal/", match: "/sindh-portal" },
  { label: "KPK", href: "/kpk-portal/", match: "/kpk-portal" },
  { label: "Balochistan", href: "/balochistan-portal/", match: "/balochistan-portal" },
  { label: "AJK", href: "/ajk-portal/", match: "/ajk-portal" },
  { label: "Gilgit-Baltistan", href: "/gb-portal/", match: "/gb-portal" },
];

const WATER_PROVIDERS = PROVIDERS.filter((p) => p.category === "water");
const CELLULAR_PROVIDERS = PROVIDERS.filter((p) => p.category === "cellular");
const VEHICLE_CHALLAN_PROVIDERS = PROVIDERS.filter(
  (p) => p.category === "vehicle" || p.category === "challan",
);

function DropdownItem({ provider }: { provider: ProviderInfo }) {
  const identity = getProviderIdentity(provider);
  return (
    <a
      href={toHref(provider.route)}
      className="flex items-center gap-2.5 rounded-[4px] px-2.5 py-2 text-left transition-colors hover:bg-[#e8eef6] focus-visible:bg-[#e8eef6]"
    >
      <ProviderLogo provider={provider} size={28} />
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium text-ink">
          {provider.name}
        </span>
        {identity.scopeLabel && (
          <span className="block truncate text-xs text-ink-3">
            {identity.scopeLabel}
          </span>
        )}
      </span>
    </a>
  );
}

function NavDropdown({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = () => { if (timer.current) clearTimeout(timer.current); setOpen(true); };
  const hideSoon = () => { timer.current = setTimeout(() => setOpen(false), 250); };
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open ]);
  return (
    <div
      ref={rootRef}
      className="group relative"
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onFocus={show}
      onBlur={(e) => { if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false); }}
    >
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); }
          if (e.key === "ArrowDown") {
            e.preventDefault(); setOpen(true);
            requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>("[data-dropdown-panel] a")?.focus());
          }
        }}
        className={`inline-flex min-h-[42px] items-center gap-1 whitespace-nowrap rounded-[4px] px-3 py-1.5 text-[14.5px] font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125] ${open ? "bg-white/15" : "hover:bg-white/10"}`}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div data-dropdown-panel className={`absolute left-1/2 top-full z-50 ${wide ? "w-[340px]" : "w-72"} -translate-x-1/2 pt-2 transition-all duration-150 ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="max-h-[70vh] overflow-y-auto rounded-[4px] border border-[#dbe3ee] bg-white p-2 shadow-[0_24px_48px_-20px_rgba(7,28,54,0.45)]">
          {children}
        </div>
      </div>
    </div>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={toHref(href)}
      className="inline-flex min-h-[42px] items-center whitespace-nowrap rounded-[4px] px-3 py-1.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125]"
    >
      {label}
    </a>
  );
}

export function SiteHeader({
  isHome = false,
  onNavigateTab,
  onOpenProvider,
}: {
  isHome?: boolean;
  trackedBills: TrackedBill[];
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenProvider: (providerId: string, referenceNumber?: string) => void;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [currentPath, setCurrentPath] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setCurrentPath(window.location.pathname); }, []);
  const searchInputRef = useRef<HTMLInputElement | null>(null);


  // Lock body scroll while the search modal or drawer is open; ESC closes.
  useEffect(() => {
    const open = searchOpen || drawerOpen;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen, drawerOpen]);
  useEffect(() => {
    if (!searchOpen && !drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen, drawerOpen]);
  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROVIDERS.slice(0, 8);
    return PROVIDERS.filter((p) => {
      const hay = [
        p.name,
        p.fullName,
        p.region,
        getProviderIdentity(p).scopeLabel ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }).slice(0, 8);
  }, [query]);

  const closeAll = () => {
    setSearchOpen(false);
    setDrawerOpen(false);
  };

  const searchResults = (
    <div className="max-h-[50vh] overflow-y-auto">
      {results.length === 0 ? (
        <p className="px-3 py-6 text-center text-sm text-ink-3">
          No utility matches “{query}”.
        </p>
      ) : (
        results.map((p) => {
          const identity = getProviderIdentity(p);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                closeAll();
                onOpenProvider(p.id);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[rgba(11,45,84,0.10)] focus-visible:bg-[rgba(11,45,84,0.10)] dark:hover:bg-[#CCA125]/25 dark:focus-visible:bg-[#CCA125]/25"
            >
              <ProviderLogo provider={p} size={32} />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-ink">
                  {p.name}
                </span>
                <span className="block truncate text-xs text-ink-3">
                  {identity.scopeLabel} · {p.fullName}
                </span>
              </span>
            </button>
          );
        })
      )}
    </div>
  );

  return (
    <>
      <header
        className={`no-print z-40 text-white transition-[background-color] duration-200 ${
          isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
        } ${isHome && !scrolled ? "bg-transparent" : "bg-[#071c36]/[.97] shadow-[0_10px_30px_rgba(7,28,54,0.35)] backdrop-blur"}`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 md:h-[76px]">
          {/* Left: brand — Search Portal logo (concept 15) */}
          <button
            type="button"
            onClick={() => onNavigateTab("home")}
            className="flex shrink-0 items-center gap-[13px] rounded-[4px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125]"
            aria-label="PakPortalOnline — home"
          >
            <IconMark className="h-11 w-11 flex-none" variant="dark" />
            <span className="leading-[1.08]">
              <span className="font-heading block whitespace-nowrap text-[19px] font-extrabold tracking-[-0.02em] text-white sm:text-[21px]">
                Pak<span className="text-[#cca125]">Portal</span>Online
              </span>
              <span className="mt-[2px] block text-[11px] font-medium tracking-[0.03em] text-white/85">
                Independent citizen directory
              </span>
            </span>
          </button>

          {/* Center/right: desktop nav — Portals, Bills, Guides, Contact */}
          <nav
            aria-label="Primary navigation"
            className="ml-auto hidden items-center gap-1 lg:flex"
          >
            <NavDropdown label="Portals" wide>
              <div className="flex flex-wrap gap-1.5 p-1.5" role="tablist" aria-label="Government portals">
                {PORTAL_TABS.map((tab) => {
                  const selected = currentPath.startsWith(tab.match);
                  return (
                    <a
                      key={tab.href}
                      href={toHref(tab.href)}
                      role="tab"
                      aria-selected={selected}
                      aria-current={selected ? "page" : undefined}
                      className={
                        selected
                          ? "rounded-[4px] bg-[#0b2d54] px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#071c36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125]"
                          : "rounded-[4px] bg-[#e8eef6] px-3.5 py-2 text-[13px] font-semibold text-[#0b2d54] transition hover:bg-[#d7e2f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125]"
                      }
                    >
                      {tab.label}
                    </a>
                  );
                })}
              </div>
              <p className="px-3 pb-2 pt-1 text-xs font-medium text-ink-2">
                Federal and provincial government services, schemes and results.
              </p>
            </NavDropdown>
            <NavDropdown label="Bills">
              {FETCH_PROVIDERS.map((p) => (
                <DropdownItem key={p.id} provider={p} />
              ))}
              {PROVIDERS.filter((p) => ["ke", "sngpl", "ssgc"].includes(p.id)).map((p) => (
                <DropdownItem key={p.id} provider={p} />
              ))}
              {[
                { label: "Gas bills — SNGPL & SSGC", href: "/gas-bills/" },
                { label: "Water bills — WASA & KWSC", href: "/water-bills/" },
                { label: "Internet bills — PTCL & fibre", href: "/internet-bills/" },
                { label: "Mobile bills — Jazz, Zong, Telenor, Ufone", href: "/mobile-bills/" },
                { label: "Vehicle & e-Challan checks", href: "/vehicle-challan/" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={toHref(link.href)}
                  className="mt-1 block rounded-[4px] bg-[#e8eef6] px-3 py-2.5 text-sm font-bold text-[#0b2d54] transition-colors hover:bg-[#d7e2f0]"
                >
                  {link.label}
                </a>
              ))}
            </NavDropdown>
            <NavLink href="/guides/" label="Guides" />
            <a
              href={toHref("/contact/")}
              className="ml-2 inline-flex min-h-[42px] items-center rounded-[4px] bg-[#cca125] px-5 text-[15px] font-extrabold text-[#071c36] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Contact
            </a>
          </nav>

          {/* Right: search, hamburger */}
          <div className="flex shrink-0 items-center gap-1 max-[379px]:gap-0.5 sm:gap-1.5 md:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search provider or city"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[4px] border border-white/35 bg-[rgba(7,28,54,0.35)] px-2.5 text-sm text-white backdrop-blur transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-white/35 bg-[rgba(7,28,54,0.35)] px-2 text-white backdrop-blur transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cca125] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Search modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Search utilities"
        >
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="absolute inset-0 bg-slate-900/40"
          />
          <div className="glass-panel relative w-full max-w-[520px] overflow-hidden rounded-3xl">
            {/* Search row — same search-bar pill as the home checker. */}
            <div className="search-bar mx-3 mt-3 flex items-center gap-2.5 rounded-full px-4 py-2">
              <Search className="h-5 w-5 shrink-0 text-[#0b2d54]" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search provider or city..."
                aria-label="Search provider or city"
                className="min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-ink-3"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full p-1 text-ink-3 transition-colors hover:bg-[rgba(11,45,84,0.10)] focus-visible:bg-[rgba(11,45,84,0.10)] dark:hover:bg-[#CCA125]/25 dark:focus-visible:bg-[#CCA125]/25 hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-2">{searchResults}</div>
          </div>
        </div>
      )}

      {/* Mobile drawer — inert while closed so keyboard/screen-reader
          users cannot reach the hidden Close menu / Check your bill /
          Search buttons (Lighthouse: aria-hidden must not contain
          focusable descendants). */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${drawerOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
      >
        <div
          className={`absolute inset-0 bg-slate-900/40 transition-opacity duration-200 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setDrawerOpen(false)}
        />
        <div
          className={`glass-panel absolute right-0 top-0 flex h-full w-[300px] max-w-[85vw] flex-col transition-transform duration-200 ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <LogoLockup iconClassName="h-9 w-9" />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="rounded-full p-2 text-ink-2 transition-colors hover:bg-[rgba(11,45,84,0.10)] focus-visible:bg-[rgba(11,45,84,0.10)] dark:hover:bg-[#CCA125]/25 dark:focus-visible:bg-[#CCA125]/25"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <button
              type="button"
              onClick={() => {
                closeAll();
                onNavigateTab("home");
              }}
              className="btn-gradient mt-1 flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-white transition-all active:scale-[0.97]"
            >
              Check your bill
            </button>
            <button
              type="button"
              onClick={() => {
                closeAll();
                setSearchOpen(true);
              }}
              className="mt-3 flex w-full items-center gap-2 rounded-full border border-white/60 bg-white/60 dark:border-white/10 dark:bg-white/5 px-3.5 py-2.5 text-sm text-ink-3"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Search provider or city...
            </button>
            <nav aria-label="Mobile navigation" className="mt-5 space-y-5">
              <div>
                <p className="px-1 pb-1.5 font-display text-xs font-bold uppercase tracking-wide text-ink-3">
                  Electricity
                </p>
                {FETCH_PROVIDERS.map((p) => (
                  <a
                    key={p.id}
                    href={toHref(p.route)}
                    onClick={() => setDrawerOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-[rgba(11,45,84,0.10)] focus-visible:bg-[rgba(11,45,84,0.10)] dark:hover:bg-[#CCA125]/25 dark:focus-visible:bg-[#CCA125]/25 hover:text-ink"
                  >
                    {p.name} Bill
                  </a>
                ))}
              </div>
              <div>
                <p className="px-1 pb-1.5 font-display text-xs font-bold uppercase tracking-wide text-ink-3">
                  Water &amp; WASA
                </p>
                {WATER_PROVIDERS.map((p) => (
                  <a
                    key={p.id}
                    href={toHref(p.route)}
                    onClick={() => setDrawerOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-[rgba(11,45,84,0.10)] focus-visible:bg-[rgba(11,45,84,0.10)] dark:hover:bg-[#CCA125]/25 dark:focus-visible:bg-[#CCA125]/25 hover:text-ink"
                  >
                    {p.name} Bill
                  </a>
                ))}
              </div>
              <div>
                <p className="px-1 pb-1.5 font-display text-xs font-bold uppercase tracking-wide text-ink-3">
                  Cellular
                </p>
                {CELLULAR_PROVIDERS.map((p) => (
                  <a
                    key={p.id}
                    href={toHref(p.route)}
                    onClick={() => setDrawerOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-[rgba(11,45,84,0.10)] focus-visible:bg-[rgba(11,45,84,0.10)] dark:hover:bg-[#CCA125]/25 dark:focus-visible:bg-[#CCA125]/25 hover:text-ink"
                  >
                    {p.name} Bill
                  </a>
                ))}
              </div>
              <div>
                <p className="px-1 pb-1.5 font-display text-xs font-bold uppercase tracking-wide text-ink-3">
                  Vehicle &amp; Challan
                </p>
                {VEHICLE_CHALLAN_PROVIDERS.map((p) => (
                  <a
                    key={p.id}
                    href={toHref(p.route)}
                    onClick={() => setDrawerOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-[rgba(11,45,84,0.10)] focus-visible:bg-[rgba(11,45,84,0.10)] dark:hover:bg-[#CCA125]/25 dark:focus-visible:bg-[#CCA125]/25 hover:text-ink"
                  >
                    {p.name}
                  </a>
                ))}
              </div>
              <div>
                <p className="px-1 pb-1.5 font-display text-xs font-bold uppercase tracking-wide text-ink-3">
                  Government Portals
                </p>
                <div className="flex flex-wrap gap-1.5 px-1 pb-2">
                  {PORTAL_TABS.map((tab) => {
                    const selected = currentPath.startsWith(tab.match);
                    return (
                      <a key={tab.href} href={toHref(tab.href)} onClick={() => setDrawerOpen(false)} aria-current={selected ? "page" : undefined}
                        className={selected ? "rounded-full bg-[#0B2D54] px-3.5 py-2 text-[13px] font-semibold text-white opacity-100" : "rounded-full bg-[rgba(11,45,84,0.08)] px-3.5 py-2 text-[13px] font-semibold text-[#0B2D54] opacity-100 transition hover:bg-[rgba(204,161,37,0.28)] hover:text-[#0f172a] dark:bg-white/15 dark:text-[#CCA125] dark:hover:bg-[#CCA125]/40 dark:hover:text-white"}>
                        {tab.label}
                      </a>
                    );
                  })}
                </div>
              </div>
              <div>
                <p className="px-1 pb-1.5 font-display text-xs font-bold uppercase tracking-wide text-ink-3">
                  More
                </p>
                {[
                  { label: "Electricity Bills", href: "/electricity-bills/" },
                  { label: "K-Electric Bill", href: "/k-electric-bill/" },
                  { label: "Gas Bills — SNGPL & SSGC", href: "/gas-bills/" },
                  { label: "Water Bills — WASA & KWSC", href: "/water-bills/" },
                  { label: "Internet Bills", href: "/internet-bills/" },
                  { label: "Mobile Bills", href: "/mobile-bills/" },
                  { label: "Vehicle & e-Challan", href: "/vehicle-challan/" },
                  { label: "Guides", href: "/guides/" },
                  { label: "Help Center", href: "/help-center/" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={toHref(link.href)}
                    onClick={() => setDrawerOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:bg-[rgba(11,45,84,0.10)] focus-visible:bg-[rgba(11,45,84,0.10)] dark:hover:bg-[#CCA125]/25 dark:focus-visible:bg-[#CCA125]/25 hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}
