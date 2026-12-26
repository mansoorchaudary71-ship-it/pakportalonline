import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { installChunkReloadHandler } from "./utils/chunkReload";
import {
  preloadHubForPath,
  preloadRouteForPath,
  isHubPath,
  isLazyRoutePath,
  portalIdForPath,
  prefetchPortalIndex,
  prefetchAllPortalIndexes,
} from "./router/routes";

// Stale-chunk recovery: after a deploy, a cached tab can reference a
// hashed chunk that no longer exists. The inline boot script in
// index.html installs the same guard before the bundle loads; this is
// the app-level install for chunks loaded after boot.
installChunkReloadHandler();

const container = document.getElementById("root")!;

// Hub pages and lazy route-group pages (guides/info/pillars/pages/
// tools — route-splitting 2026-12-11) are prerendered: preload the
// owning chunk before hydration so the first client render matches the
// server HTML instead of flashing a loading state. Eager (home/DISCO)
// and unknown paths resolve immediately; a slow or failed chunk never
// blocks hydration past 4 seconds (App shows its loading state and
// recovers instead).
async function boot() {
  await Promise.race([
    Promise.all([
      preloadHubForPath(window.location.pathname),
      preloadRouteForPath(window.location.pathname),
      // Homepage chunk must be ready before hydration (prerendered
      // HTML already contains it); other routes never fetch it.
      window.location.pathname === "/"
        ? import("./components/HomeView")
        : Promise.resolve(),
    ]),
    new Promise((resolve) => window.setTimeout(resolve, 4000)),
  ]).catch(() => undefined);

  // Prerendered pages ship with #root already populated: hydrate so the
  // client takes over the server HTML instead of re-rendering it.
  // Hydration mismatches are possible (the prerender uses default saved
  // bills / tracker readings / clock time; the client reads localStorage
  // and the live clock). React 19 recovers from those by client-rendering
  // the mismatched part — onRecoverableError just logs them instead of
  // letting an error surface. If hydration itself throws, fall back to a
  // clean client render.
  if (container.hasChildNodes()) {
    try {
      hydrateRoot(container, <App />, {
        onRecoverableError: (error) => {
          console.warn("[pakportalonline] hydration recovered:", error);
        },
      });
    } catch (error) {
      console.warn("[pakportalonline] hydration failed, client-rendering:", error);
      container.innerHTML = "";
      createRoot(container).render(<App />);
    }
  } else {
    createRoot(container).render(<App />);
  }
}

void boot();

// Perf (2026-12-25): warm the destination chunk on hover/focus/touch
// start so portal/institution navigation does not wait for a cold
// chunk fetch after the click. Same-origin route links only.
{
  const warm = (event: Event) => {
    const anchor = (event.target as HTMLElement | null)?.closest?.("a[href]");
    const href = anchor?.getAttribute("href");
    if (!href || !href.startsWith("/")) return;
    const path = href.split(/[?#]/)[0];
    if (isHubPath(path)) void preloadHubForPath(path).catch(() => undefined);
    else if (isLazyRoutePath(path))
      void preloadRouteForPath(path).catch(() => undefined);
  };
  document.addEventListener("pointerover", warm, { passive: true });
  document.addEventListener("focusin", warm);
  document.addEventListener("touchstart", warm, { passive: true });
}

// Perf (2026-12-25): homepage -> portal must not wait for a cold
// fetch. Warm a portal's light index chunk when its card/link enters
// the viewport, and warm all seven indexes at idle time on the
// homepage (staggered, after the page itself has loaded).
{
  const warmVisiblePortals = () => {
    const anchors = document.querySelectorAll<HTMLAnchorElement>(
      'a[href$="-portal/"], a[href$="-portal"]',
    );
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const href = (entry.target as HTMLAnchorElement).getAttribute("href");
          const portalId = href ? portalIdForPath(href.split(/[?#]/)[0]) : undefined;
          if (portalId) void prefetchPortalIndex(portalId);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "200px" },
    );
    anchors.forEach((a) => observer.observe(a));
  };
  const scheduleIdlePrefetch = () => {
    if (window.location.pathname !== "/") return;
    warmVisiblePortals();
    const idle = window.requestIdleCallback?.bind(window);
    if (idle) idle(() => prefetchAllPortalIndexes(), { timeout: 3000 });
    else window.setTimeout(prefetchAllPortalIndexes, 2500);
  };
  if (document.readyState === "complete") scheduleIdlePrefetch();
  else window.addEventListener("load", scheduleIdlePrefetch, { once: true });
}

// Perf (2026-12-25): service worker — GitHub Pages serves assets
// with max-age=600 only, so repeat visits re-download everything.
// Cache-first for hashed assets/fonts/logos, network-first for HTML
// (no stale-page trap). Registered after load, idle.
if ("serviceWorker" in navigator) {
  window.addEventListener(
    "load",
    () => {
      const register = () =>
        void navigator.serviceWorker.register("/sw.js").catch(() => undefined);
      if (window.requestIdleCallback)
        window.requestIdleCallback(register, { timeout: 4000 });
      else window.setTimeout(register, 2000);
    },
    { once: true },
  );
}
