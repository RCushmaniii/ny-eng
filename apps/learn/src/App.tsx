import { LESSON_1 } from "./features/lesson/lesson1";
import { Training } from "./features/home/Training";
import { drillFor } from "./features/home/drills";
import { useEffect, useRef } from "react";
import { LiveRegionProvider } from "./components/LiveRegion";
import { NotFound } from "./components/NotFound";
import { SiteHeader } from "./components/SiteHeader";
import { BenPilot, HomeScreen, LessonScreen, VoiceLabScreen } from "./screens";
import { matchRoute, ROUTES, useLocation } from "./router";

import { Landing, Membership } from "./features/home/Landing";
import { stopAudio } from "./features/studio/Sound";
import { lazy, Suspense } from "react";
// Short, unsaved review of the changed tasks. The regular challenge keeps its workday order.
const quickPreview = ["l1-depends-on", "l1-follow-up", "l1-actually", "l1-get-back"].map(
  (id) => LESSON_1.exercises.find((item) => item.id === id)!,
);
const shipmentPreview = LESSON_1.exercises.filter((item) => item.id === "l1-wouldnt-promise");
/** Runs once the new screen is on the page, also when its code had to be downloaded first. */
function Arrive({ onArrive }: { onArrive: () => void }) {
  useEffect(onArrive);
  return null;
}
const Pressure =
  import.meta.env.MODE === "ben-pilot"
    ? lazy(() => import("./features/pressure/ExecutiveEnglish"))
    : null;
const SITE_TITLE = "New York English Executive Learning Course";

export function App() {
  const location = useLocation();
  const route = matchRoute(location.pathname);
  const place = location.pathname + location.search;
  const previousPlace = useRef(place);
  const focusedPlace = useRef(place);

  // After in-app navigation, name the new page. Arrive moves focus to its heading.
  useEffect(() => {
    const pageTitle =
      place === "/sample?ben"
        ? "Conversation with Ben"
        : route === null
          ? "Page not found"
          : ROUTES[route].title;
    document.title = `${pageTitle} · ${SITE_TITLE}`;

    // Comparing with the previous address (not a first-render flag) keeps this correct
    // when React StrictMode runs effects twice in development.
    if (previousPlace.current === place) return;
    previousPlace.current = place;
    stopAudio();
    window.scrollTo(0, 0);
  }, [route, place]);
  function arrive() {
    if (focusedPlace.current === place) return;
    focusedPlace.current = place;
    // Ben's screen swaps its heading once he connects, so focus the page itself there.
    document
      .querySelector<HTMLElement>(place === "/sample?ben" ? "main" : "main h1")
      ?.focus({ preventScroll: true });
  }

  if (Pressure && place === "/sample?pressure")
    return (
      <Suspense fallback={<p role="status">Opening Executive English…</p>}>
        <Pressure />
      </Suspense>
    );
  return (
    <LiveRegionProvider>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <div className={route === "voiceLab" ? "lab" : "sim route-" + route}>
        <SiteHeader route={route} place={place} />
        <main id="main" className={route === "voiceLab" ? "page" : "sim-main"} tabIndex={-1}>
          <Suspense
            key={place}
            fallback={
              <p className="wrap" role="status">
                Opening practice…
              </p>
            }
          >
            <Arrive onArrive={arrive} />
            {route === "home" && <Landing />}
            {route === "membership" && <Membership />}
            {route === "sample" &&
              (BenPilot && location.search === "?ben" ? (
                <BenPilot />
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
          </Suspense>
        </main>
      </div>
    </LiveRegionProvider>
  );
}
