import { describe, expect, it } from "vitest";
import { LESSON_1 } from "./lesson1";
import { lessonStats, percent, type Entry } from "./results";

const exercises = LESSON_1.exercises;

const right: Entry = { first: "correct", last: "correct", attempts: 1 };
const fixed: Entry = { first: "incorrect", last: "correct", attempts: 2, answer: "the answer" };
const wrong: Entry = { first: "incorrect", last: "incorrect", attempts: 2, answer: "the answer" };
const skipped: Entry = { first: "unchecked", last: "unchecked", attempts: 1 };

function logOf(entries: Readonly<Record<string, Entry>>): Record<string, Entry> {
  return Object.fromEntries(exercises.map((e) => [e.id, entries[e.id] ?? right]));
}

describe("percent", () => {
  it("rounds to a whole number and survives nothing to divide by", () => {
    expect(percent(9, 16)).toBe(56);
    expect(percent(14, 16)).toBe(88);
    expect(percent(0, 0)).toBe(0);
  });
});

describe("lessonStats", () => {
  // Robert's first full run on 2026-12-17 ended on "9 of 16 right the first time" and a list of
  // everything he got wrong. The same session, counted both ways.
  it("reports the first try and the result after the second try, side by side", () => {
    const missed = exercises.slice(0, 7).map((e) => e.id);
    const log = logOf(Object.fromEntries(missed.map((id, i) => [id, i < 5 ? fixed : wrong])));
    const stats = lessonStats(exercises, log);
    expect(stats).toMatchObject({
      checked: 16,
      unchecked: 0,
      firstTry: 9,
      afterReview: 14,
      corrected: 5,
    });
    expect(stats.missed).toHaveLength(7);
    expect(percent(stats.firstTry, stats.checked)).toBe(56);
    expect(percent(stats.afterReview, stats.checked)).toBe(88);
  });

  it("counts a skipped speaking exercise as neither right nor wrong", () => {
    const first = exercises[0];
    if (first === undefined) throw new Error("no exercises");
    const stats = lessonStats(exercises, logOf({ [first.id]: skipped }));
    expect(stats).toMatchObject({ checked: 15, unchecked: 1, firstTry: 15 });
  });

  it("counts every skill the same way the exercises are labelled", () => {
    const stats = lessonStats(exercises, logOf({}));
    expect(stats.skills.reduce((sum, row) => sum + row.total, 0)).toBe(exercises.length);
    for (const row of stats.skills) {
      expect(row.total).toBe(exercises.filter((e) => e.skill === row.skill).length);
    }
  });

  it("names a next priority with what was missed, and a strongest skill that is a different one", () => {
    const vocabulary = exercises.filter((e) => e.skill === "vocabulary");
    const stats = lessonStats(
      exercises,
      logOf(Object.fromEntries(vocabulary.map((e) => [e.id, wrong]))),
    );
    expect(stats.priority?.row).toMatchObject({ skill: "vocabulary", right: 0 });
    expect(stats.priority?.focuses).toEqual(vocabulary.map((e) => e.focus));
    expect(stats.strongest).not.toBeNull();
    expect(stats.strongest?.skill).not.toBe("vocabulary");
  });

  it("has no priority after a clean run, and no strongest skill when everything was missed", () => {
    expect(lessonStats(exercises, logOf({})).priority).toBeNull();
    const allWrong = lessonStats(
      exercises,
      Object.fromEntries(exercises.map((e) => [e.id, wrong])),
    );
    expect(allWrong.strongest).toBeNull();
    expect(allWrong.priority).not.toBeNull();
  });

  it("ignores exercises that were never reached", () => {
    const first = exercises[0];
    if (first === undefined) throw new Error("no exercises");
    expect(lessonStats(exercises, { [first.id]: right })).toMatchObject({
      checked: 1,
      firstTry: 1,
    });
  });
});
