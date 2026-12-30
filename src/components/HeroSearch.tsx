/**
 * HeroSearch — homepage hero search across the WHOLE site: government
 * institutions/portals (PPSC, Fard, e-Stamp…), bill providers (DISCOs,
 * gas, water, telecom, e-Challan), portal/bill hubs, guides and tools.
 *
 * The index (src/data/siteSearch.ts) is dynamic-imported on first use,
 * so it stays out of the main chunk. Typing shows a results dropdown;
 * click / Enter navigates to that page. Arrow keys + Escape supported.
 */

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactElement,
} from "react";
import { Search, X } from "lucide-react";
import { toHref } from "../router/router";
import type { SiteSearchEntry } from "../data/siteSearch";

type IndexState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; entries: SiteSearchEntry[]; search: typeof import("../data/siteSearch").searchSite }
  | { status: "error" };

export function HeroSearch(): ReactElement {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedQuery(query), 200);
    return () => window.clearTimeout(t);
  }, [query]);
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const [index, setIndex] = useState<IndexState>({ status: "idle" });
  const inputRef = useRef<HTMLInputElement>(null);

  const loadIndex = () => {
    if (index.status !== "idle") return;
    setIndex({ status: "loading" });
    import("../data/siteSearch")
      .then((mod) =>
        setIndex({
          status: "ready",
          entries: mod.SITE_SEARCH_INDEX,
          search: mod.searchSite,
        }),
      )
      .catch(() => setIndex({ status: "error" }));
  };

  const results = useMemo(() => {
    if (index.status !== "ready") return [];
    return index.search(index.entries, debouncedQuery, 8);
  }, [index, debouncedQuery]);

  const q = query.trim();
  const showDropdown = open && q.length >= 2;

  const navigate = (entry: SiteSearchEntry) => {
    window.location.href = toHref(entry.path);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      navigate(results[Math.min(highlight, results.length - 1)]);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setHighlight((h) => Math.min(h + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="relative mx-auto mt-6 w-full max-w-[1060px]">
      <form
        onSubmit={onSubmit}
        className="flex w-full overflow-hidden rounded-[4px] bg-white shadow-[0_14px_32px_rgba(0,0,0,0.32)]"
        role="search"
      >
        <label className="sr-only" htmlFor="hero-portal-search">
          Search all portals, services, bills and guides
        </label>
        <span className="flex shrink-0 items-center pl-4 text-[#0b2d54]" aria-hidden="true">
          <Search className="h-5 w-5" />
        </span>
        <input
          ref={inputRef}
          id="hero-portal-search"
          type="search"
          value={query}
          onFocus={() => {
            loadIndex();
            setOpen(true);
          }}
          onChange={(e) => {
            loadIndex();
            setQuery(e.target.value);
            setOpen(true);
            setHighlight(0);
          }}
          onKeyDown={onKeyDown}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          placeholder="Search PPSC, LESCO, Fard, e-Challan, Punjab…"
          autoComplete="off"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls="hero-search-results"
          aria-activedescendant={
            showDropdown && results.length > 0
              ? `hero-search-result-${highlight}`
              : undefined
          }
          className="min-w-0 flex-1 px-3 py-[17px] text-[15px] text-[#0f172a] placeholder:text-[#526176] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query.length > 0 && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="flex shrink-0 items-center px-2 text-[#526176] transition hover:text-[#071c36]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        <button
          type="submit"
          className="shrink-0 bg-[#0b2d54] px-6 py-[17px] text-[15px] font-extrabold text-white transition hover:bg-[#071c36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#cca125] sm:px-8"
        >
          Search
        </button>
      </form>

      {showDropdown && (
        <div
          id="hero-search-results"
          role="listbox"
          aria-label="Search results"
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-[4px] border border-[#dbe3ee] bg-white text-left shadow-[0_18px_40px_rgba(7,28,54,0.35)]"
        >
          {index.status === "loading" ? (
            <p className="px-4 py-3 text-sm text-[#526176]" role="status">
              Loading search…
            </p>
          ) : index.status === "error" ? (
            <p className="px-4 py-3 text-sm text-red-700" role="alert">
              Search could not be loaded. Please reload the page and try again.
            </p>
          ) : debouncedQuery !== query ? (
            <p className="px-4 py-3 text-sm text-[#526176]" role="status">
              Searching…
            </p>
          ) : results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-[#526176]" role="status">
              No portal or service matches “{q}”. Try “PPSC”, “Fard”,
              “LESCO” or “e-Challan”.
            </p>
          ) : (
            <ul className="max-h-[380px] overflow-y-auto py-1">
              {results.map((r, i) => (
                <li key={r.path} id={`hero-search-result-${i}`} role="option" aria-selected={i === highlight}>
                  <a
                    href={toHref(r.path)}
                    onMouseEnter={() => setHighlight(i)}
                    className={`flex items-center gap-3 px-4 py-2.5 ${
                      i === highlight ? "bg-[#eef3fa]" : "bg-white"
                    }`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-[#071c36]">
                        {r.name}
                      </span>
                      <span className="block truncate text-xs text-[#526176]">
                        {r.dept}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-[4px] bg-[#0b2d54] px-2 py-0.5 text-[11px] font-bold text-white">
                      {r.badge}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
