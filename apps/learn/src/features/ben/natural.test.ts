import { test, expect } from "vitest";
import { echo, pauseFor } from "./natural";
test("a pause after a connector, filler, or short fragment leaves time for more", () => {
  for (const fragment of ["We could but", "Well, um", "I mean", "I will call you on", "Wait"]) {
    expect(pauseFor(fragment)).toBeGreaterThan(2400);
  }
  expect(pauseFor("I will call you this afternoon.")).toBeGreaterThan(1200);
});
test("playback fragments never count as learner replies", () => {
  expect(echo("can I tell the customer", "So can I tell the customer we're launching?")).toBe(true);
  expect(echo("Wait, that isn't quite right.", "I will wait for the results.")).toBe(false);
});
