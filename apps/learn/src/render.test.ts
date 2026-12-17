/**
 * Smoke test: each screen renders to HTML without throwing, with one <h1>
 * and the labels the preview promises. This runs in Node with
 * react-dom/server. It does not exercise clicks, focus or the microphone;
 * those need a real browser.
 */

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { NotFound } from "./components/NotFound";
import { SiteHeader } from "./components/SiteHeader";
import { TodayScreen } from "./features/today/TodayScreen";
import { VoiceLabScreen } from "./features/voice-lab/VoiceLabScreen";

function count(html: string, pattern: RegExp): number {
  return (html.match(pattern) ?? []).length;
}

describe("Today screen", () => {
  it("renders the new learner with three separate measures and the M01 action", () => {
    const html = renderToStaticMarkup(createElement(TodayScreen, { search: "" }));
    expect(count(html, /<h1[\s>]/g)).toBe(1);
    expect(html).toContain("How consistently am I showing up?");
    expect(html).toContain("How far am I through this path?");
    expect(html).toContain("What can I do independently?");
    expect(html).toContain("M01 · Cut a rambling shift report to one key point");
    expect(html).toContain("Start M01 sample");
    expect(html).toContain("0 of 3 practice days this week");
    expect(html).toMatch(/<progress[^>]*max="4"[^>]*value="0"/);
    expect(html).toContain("Collecting evidence");
    expect(html).not.toContain("Due for review");
    expect(html).not.toMatch(/undefined|NaN/);
  });

  it("renders the returning learner with a resume action and a due review", () => {
    const html = renderToStaticMarkup(createElement(TodayScreen, { search: "?learner=returning" }));
    expect(count(html, /<h1[\s>]/g)).toBe(1);
    expect(html).toContain("Resume M02 · Explain what changed, who owns it and when you");
    expect(html).toContain("Saved at step 2 of 3");
    expect(html).toContain("2 of 3 practice days this week");
    expect(html).toMatch(/<span class="numeral">25<\/span> XP/);
    expect(html).toMatch(/<progress[^>]*max="4"[^>]*value="1"/);
    expect(html).toContain("Collecting evidence (2 of 3)");
    expect(html).toContain("Due for review");
    expect(html).toContain("Who will you contact about the invoice?");
    expect(html).not.toMatch(/undefined|NaN/);
  });

  it("marks the selected fixture with aria-pressed", () => {
    const html = renderToStaticMarkup(createElement(TodayScreen, { search: "?learner=returning" }));
    expect(html).toMatch(/aria-pressed="false"[^>]*>New learner/);
    expect(html).toMatch(/aria-pressed="true"[^>]*>Returning learner/);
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
  it("links only to the lesson, and shows the preview strip", () => {
    const html = renderToStaticMarkup(createElement(SiteHeader));
    expect(count(html, /<a /g)).toBe(1);
    expect(html).toContain('href="/"');
    expect(html).not.toContain("/lab/m19");
    expect(html).not.toContain("/today");
    expect(html).toContain("Development preview · nothing is saved · no account");
  });

  it("links the not-found view back to the lesson", () => {
    const html = renderToStaticMarkup(createElement(NotFound));
    expect(count(html, /<h1[\s>]/g)).toBe(1);
    expect(html).toContain('href="/"');
    expect(html).not.toContain("/lab/m19");
  });
});
