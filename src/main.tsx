import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { installChunkReloadHandler } from "./utils/chunkReload";
import {
  preloadHubForPath,
  preloadRouteForPath,
  isHubPath,
  isLazyRoutePath,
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
