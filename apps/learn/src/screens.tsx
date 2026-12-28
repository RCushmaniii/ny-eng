/**
 * Screens that load on demand. The landing page and the training hub stay in the first download,
 * because a visit starts there. Each loader runs once and can start before React renders.
 */
import { lazy, type ComponentType } from "react";
import { matchRoute } from "./router";

/** A failed download (offline, or a newer version was published) must not leave an empty page. */
function LoadFailed() {
  return (
    <section className="wrap">
      <h1 tabIndex={-1}>This page didn’t load</h1>
      <p role="alert">Check your connection, then reload. Your progress is saved.</p>
      <button type="button" className="main-cta" onClick={() => window.location.reload()}>
        Reload
      </button>
    </section>
  );
}
function once<T>(load: () => Promise<T>) {
  let started: Promise<T> | undefined;
  return () =>
    (started ??= load().catch((error: unknown) => {
      started = undefined;
      throw error;
    }));
}
function screen<P>(load: () => Promise<{ default: ComponentType<P> }>) {
  return lazy(() => load().catch(() => ({ default: LoadFailed as unknown as ComponentType<P> })));
}

const lesson = once(() =>
  import("./features/lesson/LessonScreen").then((m) => ({ default: m.LessonScreen })),
);
const progress = once(() =>
  import("./features/home/HomeScreen").then((m) => ({ default: m.HomeScreen })),
);
const voiceLab = once(() =>
  import("./features/voice-lab/VoiceLabScreen").then((m) => ({ default: m.VoiceLabScreen })),
);
const ben =
  import.meta.env.MODE === "ben-pilot" ? once(() => import("./features/ben/BenPilot")) : null;

export const LessonScreen = screen(lesson);
export const HomeScreen = screen(progress);
export const VoiceLabScreen = screen(voiceLab);
export const BenPilot = ben && screen(ben);

/** Start this address's download now, then fetch the likely next screens once the page is idle. */
export function warm() {
  const route = matchRoute(window.location.pathname);
  const quietly = (load: (() => Promise<unknown>) | null) => void load?.().catch(() => {});
  if (route === "sample" && ben && window.location.search === "?ben") quietly(ben);
  else if (route === "sample" || route === "drill" || route === "lesson" || route === "review")
    quietly(lesson);
  else if (route === "progress") quietly(progress);
  else if (route === "voiceLab") quietly(voiceLab);
  window.addEventListener("load", () =>
    setTimeout(() => {
      quietly(lesson);
      quietly(progress);
      quietly(ben);
    }, 2500),
  );
}
