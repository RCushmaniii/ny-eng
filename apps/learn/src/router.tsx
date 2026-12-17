/**
 * Minimal path router: History API plus `popstate`, with a typed route table.
 * No dependency, no nested routes, no loaders. Three screens do not need more.
 */

import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

export const ROUTES = {
  today: { path: "/", title: "Today" },
  lesson: { path: "/lesson", title: "Lesson 1" },
  voiceLab: { path: "/lab/m19", title: "M19 voice test" },
} as const;

export type RouteId = keyof typeof ROUTES;

export interface AppLocation {
  pathname: string;
  search: string;
}

/** Removes trailing slashes, so "/lab/m19/" and "/lab/m19" are the same route. */
export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

/** The route for a pathname, or null when nothing matches. */
export function matchRoute(pathname: string): RouteId | null {
  const normalized = normalizePath(pathname);
  for (const id of Object.keys(ROUTES) as RouteId[]) {
    if (ROUTES[id].path === normalized) return id;
  }
  return null;
}

const NAVIGATE_EVENT = "ee:navigate";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("popstate", onChange);
  window.addEventListener(NAVIGATE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(NAVIGATE_EVENT, onChange);
  };
}

function currentHref(): string {
  return `${window.location.pathname}${window.location.search}`;
}

export function navigate(to: string, options: { replace?: boolean } = {}): void {
  if (to === currentHref()) return;
  if (options.replace === true) window.history.replaceState(null, "", to);
  else window.history.pushState(null, "", to);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
}

export function useLocation(): AppLocation {
  const href = useSyncExternalStore(subscribe, currentHref);
  const queryStart = href.indexOf("?");
  return queryStart === -1
    ? { pathname: href, search: "" }
    : { pathname: href.slice(0, queryStart), search: href.slice(queryStart) };
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
}

/** A real `<a href>` that navigates in place for plain left clicks. */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a {...rest} href={to} onClick={handleClick}>
      {children}
    </a>
  );
}
