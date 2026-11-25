import { useEffect, useState } from "react";
import { routes } from "@/data/siteConfig";

const ROUTE_EVENT = "mg:routechange";

export type AppRoute = (typeof routes)[keyof typeof routes];

const KNOWN_ROUTES = Object.values(routes) as AppRoute[];

/** Normalise the browser URL to one of the built routes; anything else falls back to Home. */
export function getCurrentRoute(): AppRoute {
  if (typeof window === "undefined") return routes.home;
  const path = window.location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const hashPath = window.location.hash.toLowerCase().replace(/^#/, "");
  return KNOWN_ROUTES.find((r) => r !== routes.home && (r === path || r === hashPath)) ?? routes.home;
}

/** Navigate to an internal route without a full page reload. */
export function navigate(to: AppRoute) {
  if (typeof window === "undefined") return;
  const current = getCurrentRoute();
  if (current === to && window.location.pathname === to && !window.location.hash) {
    window.scrollTo({ top: 0 });
    return;
  }
  window.history.pushState(null, "", to);
  window.scrollTo({ top: 0, behavior: "instant" });
  window.dispatchEvent(new Event(ROUTE_EVENT));
  requestAnimationFrame(() => {
    window.dispatchEvent(new Event("resize"));
  });
}

/** Reactive hook returning the active route ("/", "/vision", "/residential", "/community", "/retail" or "/contact"). */
export function useRoute(): AppRoute {
  const [route, setRoute] = useState<AppRoute>(getCurrentRoute);

  useEffect(() => {
    const sync = () => {
      setRoute(getCurrentRoute());
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event("resize"));
      });
    };
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    window.addEventListener(ROUTE_EVENT, sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener(ROUTE_EVENT, sync);
    };
  }, []);

  return route;
}
