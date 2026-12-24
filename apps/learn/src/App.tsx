import { LESSON_1 } from "./features/lesson/lesson1";
import { Training } from "./features/home/Training";
import { drillFor } from "./features/home/drills";
import { useEffect, useRef } from "react";
import { LiveRegionProvider } from "./components/LiveRegion";
import { NotFound } from "./components/NotFound";
import { SiteHeader } from "./components/SiteHeader";
import { HomeScreen } from "./features/home/HomeScreen";
import { LessonScreen } from "./features/lesson/LessonScreen";
import { VoiceLabScreen } from "./features/voice-lab/VoiceLabScreen";
import { matchRoute, ROUTES, useLocation } from "./router";

import { Landing, Membership } from "./features/home/Landing";
import { stopAudio } from "./features/studio/Sound";
import { lazy, Suspense } from "react";
const BenPilot =
  import.meta.env.MODE === "ben-pilot" ? lazy(() => import("./features/ben/BenPilot")) : null;
// Short, unsaved review of the changed tasks. The regular challenge keeps its workday order.
const quickPreview = ["l1-depends-on", "l1-follow-up", "l1-actually", "l1-get-back"].map(
  (id) => LESSON_1.exercises.find((item) => item.id === id)!,
);
const shipmentPreview = LESSON_1.exercises.filter((item) => item.id === "l1-wouldnt-promise");
const SITE_TITLE = "New York English Executive Learning Course";

export function App() {
  const location = useLocation();
  const route = matchRoute(location.pathname);
  const place = location.pathname + location.search;
  const previousPlace = useRef(place);

  // After in-app navigation, name the new page and move focus to its heading.
  useEffect(() => {
    const pageTitle = route === null ? "Page not found" : ROUTES[route].title;
    document.title = `${pageTitle} · ${SITE_TITLE}`;

    // Comparing with the previous address (not a first-render flag) keeps this correct
    // when React StrictMode runs effects twice in development.
    if (previousPlace.current === place) return;
    previousPlace.current = place;
    stopAudio();
    window.scrollTo(0, 0);
    // Ben's screen loads late and swaps its heading, so focus the page itself there.
    document
      .querySelector<HTMLElement>(place === "/sample?ben" ? "main" : "main h1")
      ?.focus({ preventScroll: true });
  }, [route, place]);

  return (
    <LiveRegionProvider>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <div className={route === "voiceLab" ? "lab" : "sim route-" + route}>
        <SiteHeader route={route} place={place} />
        <main id="main" className={route === "voiceLab" ? "page" : "sim-main"} tabIndex={-1}>
          {route === "home" && <Landing />}
          {route === "membership" && <Membership />}
          {route === "sample" &&
            (BenPilot && location.search === "?ben" ? (
              <Suspense fallback={<p role="status">Opening practice…</p>}>
                <BenPilot />
              </Suspense>
            ) : (
              <LessonScreen
                key={location.search}
                mode="sample"
                exercises={
                  location.search === "?shipment"
                    ? shipmentPreview
                    : location.search === "?patterns"
                      ? quickPreview
                      : undefined
                }
              />
            ))}
          {(route === "dashboard" ||
            route === "practice" ||
            route === "learn" ||
            route === "simulate") && <Training section={route} />}
          {route === "progress" && <HomeScreen />}
          {route === "drill" && (
            <LessonScreen
              key={location.search}
              mode="practice"
              exercises={drillFor(location.search).items}
            />
          )}

          {route === "lesson" && <LessonScreen key="lesson" />}
          {route === "review" && <LessonScreen key={"review" + location.search} mode="review" />}
          {route === "voiceLab" && <VoiceLabScreen />}
          {route === null && <NotFound />}
        </main>
      </div>
    </LiveRegionProvider>
  );
}
