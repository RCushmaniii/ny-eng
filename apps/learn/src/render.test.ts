/**
 * Smoke test: each screen renders to HTML without throwing, with one <h1>
 * and the labels the preview promises. This runs in Node with
 * react-dom/server. It does not exercise clicks, focus or the microphone;
 * those need a real browser.
 */

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LiveRegionProvider } from "./components/LiveRegion";
import { NotFound } from "./components/NotFound";
import { SiteHeader } from "./components/SiteHeader";
import { HomeScreen } from "./features/home/HomeScreen";
import { LessonScreen } from "./features/lesson/LessonScreen";
import { LESSON_1 } from "./features/lesson/lesson1";
import { VoiceLabScreen } from "./features/voice-lab/VoiceLabScreen";

function count(html: string, pattern: RegExp): number {
  return (html.match(pattern) ?? []).length;
}

describe("training screen", () => {
  // Rendered in Node there is no stored history, which is exactly a learner's first visit.
  const html = renderToStaticMarkup(createElement(HomeScreen));

  it("opens on the challenge to start, with one heading", () => {
    expect(count(html, /<h1[\s>]/g)).toBe(1);
    expect(html).toContain("Your progress");
    expect(html).toContain(LESSON_1.title);
    expect(html).toContain("Start challenge");
    expect(html).toContain('href="/lesson"');
  });

  it("invents no progress for a learner who has none", () => {
    expect(html).toMatch(/<span class="numeral">0<\/span><span[^>]*>of 3 this week/);
    expect(html).toContain("Your first challenge puts today on the board.");
    expect(html).toContain("This is your personal list.");
    expect(html).not.toContain("Practice my mistakes");
    expect(html).not.toContain("Reset my progress");
    expect(html).not.toContain("Last time");
    expect(html).not.toMatch(/undefined|NaN/);
  });

  it("says where progress is kept, and is honest that one challenge exists", () => {
    expect(html).toContain("Saved only in this browser.");
    expect(html).toContain("One challenge is available in this pilot.");
  });
});

describe("challenge opening screen", () => {
  const html = renderToStaticMarkup(
    createElement(LiveRegionProvider, null, createElement(LessonScreen)),
  );

  it("opens on the situation and the people, not on administration", () => {
    expect(count(html, /<h1[\s>]/g)).toBe(1);
    expect(html).toContain(LESSON_1.title);
    expect(html).toContain("Who you’ll hear");
    for (const member of Object.values(LESSON_1.cast)) {
      expect(html).toContain(member.name);
      expect(html).toContain(member.role);
    }
    expect(html).toContain("Start challenge");
    expect(html).not.toContain("Restart");
    expect(html).not.toMatch(/undefined|NaN/);
  });

  it("shows an empty review as an explanation, not an error", () => {
    const review = renderToStaticMarkup(
      createElement(LiveRegionProvider, null, createElement(LessonScreen, { mode: "review" })),
    );
    expect(count(review, /<h1[\s>]/g)).toBe(1);
    expect(review).toContain("Nothing to practice yet");
    expect(review).toContain("Missed activities appear here");
    expect(review).toContain('href="/dashboard"');
  });
});

describe("M19 voice test screen", () => {
  const html = renderToStaticMarkup(createElement(VoiceLabScreen));

  it("renders one heading, the notice and the fictional case", () => {
    expect(count(html, /<h1[\s>]/g)).toBe(1);
    expect(html).toContain("M19 voice test");
    expect(html).toContain("never uploaded");
    expect(html).toContain("test doubles: no speech recognition and no AI are running");
    expect(html).toContain("+12%");
    expect(html).toContain("+19%");
    expect(html).toContain("What would you do first, and what do you need from me?");
  });

  it("starts with the microphone off and nothing measured", () => {
    expect(html).toContain("Microphone: off");
    expect(html).toContain("Start recording");
    expect(html).toContain("Continue with text instead");
    expect(html).toContain("not measured");
    expect(html).not.toContain("<audio");
  });

  it("shows the attempt state in words and says the lab awards nothing", () => {
    expect(html).toMatch(/Current state: <strong>Created<\/strong>/);
    for (const label of [
      "Recording",
      "Awaiting transcript confirmation",
      "Awaiting feedback",
      "Ready to complete",
    ]) {
      expect(html).toContain(label);
    }
    expect(html).toContain("This lab awards no XP and no course credit.");
  });

  it("keeps the timer readout out of the live region", () => {
    expect(html).toMatch(/role="timer" aria-live="off"/);
  });
});

describe("chrome", () => {
  // Robert opened the old recording rig from the navigation and met a simulated transcript.
  // Nothing in the header may lead there again.
  it("offers every main page in the menu, with settings and storage details", () => {
    const html = renderToStaticMarkup(createElement(SiteHeader));
    for (const path of ["/dashboard", "/learn", "/practice", "/simulate", "/progress", "/lesson"])
      expect(html).toContain(`href="${path}"`);
    expect(html).toContain('aria-label="Close menu"');
    expect(html).toContain("Larger text");
    // The private call is offered only in its own build.
    expect(html).not.toContain("/sample?ben");
    expect(html).not.toContain("/lab/m19");
    expect(html).toContain("Progress is saved only in this browser. Clearing site data erases it.");
    // The first build said "nothing is saved". Results are now kept in this browser.
    expect(html).not.toContain("nothing is saved");
  });

  it("links the not-found view back to the training screen", () => {
    const html = renderToStaticMarkup(createElement(NotFound));
    expect(count(html, /<h1[\s>]/g)).toBe(1);
    expect(html).toContain('href="/dashboard"');
    expect(html).not.toContain("/lab/m19");
  });
});
