import { useEffect, useRef } from "react";
import { LiveRegionProvider } from "./components/LiveRegion";
import { NotFound } from "./components/NotFound";
import { SiteHeader } from "./components/SiteHeader";
import { LessonScreen } from "./features/lesson/LessonScreen";
import { TodayScreen } from "./features/today/TodayScreen";
import { VoiceLabScreen } from "./features/voice-lab/VoiceLabScreen";
import { matchRoute, ROUTES, useLocation } from "./router";

const SITE_TITLE = "Executive English · Preview";

export function App() {
  const location = useLocation();
  const route = matchRoute(location.pathname);
  const previousRoute = useRef(route);

  // After in-app navigation, name the new page and move focus to its heading.
  useEffect(() => {
    const pageTitle = route === null ? "Page not found" : ROUTES[route].title;
    document.title = `${pageTitle} · ${SITE_TITLE}`;

    // Comparing with the previous route (not a first-render flag) keeps this correct
    // when React StrictMode runs effects twice in development.
    if (previousRoute.current === route) return;
    previousRoute.current = route;
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>("main h1")?.focus();
  }, [route]);

  return (
    <LiveRegionProvider>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader current={route} />
      <main id="main" className="page" tabIndex={-1}>
        {route === "today" && <TodayScreen search={location.search} />}
        {route === "lesson" && <LessonScreen />}
        {route === "voiceLab" && <VoiceLabScreen />}
        {route === null && <NotFound />}
      </main>
    </LiveRegionProvider>
  );
}
