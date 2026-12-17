import { describe, expect, it } from "vitest";
import {
  gradeBuild,
  gradeDictation,
  gradeRephrase,
  gradeSpoken,
  matchInOrder,
  normalize,
  seededShuffle,
} from "./grade";

describe("normalize", () => {
  it("treats contractions and their full forms as the same words", () => {
    expect(normalize("We should’ve flagged it sooner.")).toBe("we should have flagged it sooner");
    expect(normalize("I'll get back to you once I've heard")).toBe(
      "i will get back to you once i have heard",
    );
    expect(normalize("Legal hasn't signed off; let's wait.")).toBe(
      "legal has not signed off let us wait",
    );
  });

  it("does not turn “should of” into “should have”", () => {
    expect(normalize("We should of flagged it")).not.toBe(normalize("We should have flagged it"));
  });

  it("reads the digits speech recognition writes", () => {
    expect(normalize("Running 2 days behind")).toBe("running two days behind");
  });
});

describe("matchInOrder", () => {
  it("survives an extra and a missing word", () => {
    expect(
      matchInOrder(["we", "shipped", "the", "order"], ["well", "we", "ship", "the", "order"]),
    ).toEqual([true, false, true, true]);
  });
});

describe("gradeSpoken", () => {
  const text = "We shipped the order and updated the client.";
  const watch = ["shipped", "updated"];

  it("passes when recognition returns the sentence", () => {
    const grade = gradeSpoken(text, ["we shipped the order and updated the client"], watch);
    expect(grade.pass).toBe(true);
    expect(grade.words.every((mark) => mark.ok)).toBe(true);
  });

  it("fails when a watched ending is not heard, even if most words are right", () => {
    const grade = gradeSpoken(text, ["we ship the order and updated the client"], watch);
    expect(grade.pass).toBe(false);
    expect(grade.missedWatch).toEqual(["shipped"]);
    expect(grade.words.find((mark) => mark.word === "shipped")?.ok).toBe(false);
  });

  it("lets a lower guess supply ordinary words, but never a watched ending", () => {
    const ordinary = gradeSpoken(
      text,
      ["we shipped the order an updated the client", "we shipped the order and updated the client"],
      watch,
    );
    expect(ordinary.pass).toBe(true);

    // What Chrome returned on 2026-12-16 for a voice that said "ship": "shipped" as guess two.
    const ending = gradeSpoken(
      text,
      ["we ship the order and updated the client", "we shipped the order and updated the client"],
      watch,
    );
    expect(ending.pass).toBe(false);
    expect(ending.missedWatch).toEqual(["shipped"]);
    expect(ending.words.find((mark) => mark.word === "shipped")?.ok).toBe(false);
  });

  it("marks a contraction as one printed word", () => {
    const grade = gradeSpoken("I’ll confirm the date.", ["I will confirm the date"], []);
    expect(grade.words.map((mark) => mark.word)).toEqual(["I’ll", "confirm", "the", "date."]);
    expect(grade.pass).toBe(true);
  });

  it("fails silence and unrelated speech", () => {
    expect(gradeSpoken(text, [], watch).pass).toBe(false);
    expect(gradeSpoken(text, ["good morning everyone"], watch).pass).toBe(false);
  });
});

describe("gradeDictation", () => {
  const audio = "We should’ve flagged it sooner.";
  const accept = ["We should have flagged it sooner."];
  const strict = ["should", "have", "flagged"];

  it("accepts either written form", () => {
    expect(gradeDictation(audio, accept, "we should've flagged it sooner", strict).correct).toBe(
      true,
    );
    expect(gradeDictation(audio, accept, "We should have flagged it sooner.", strict).correct).toBe(
      true,
    );
  });

  it("rejects “should of”, the error the exercise is about", () => {
    expect(gradeDictation(audio, accept, "We should of flagged it sooner", strict).correct).toBe(
      false,
    );
  });

  it("forgives one typo outside the tested words, and says so", () => {
    const grade = gradeDictation(audio, accept, "We should've flagged it soonr", strict);
    expect(grade).toMatchObject({ correct: true, typo: true });
  });

  it("does not forgive a typo on a tested word", () => {
    expect(gradeDictation(audio, accept, "We should've flaged it sooner", strict).correct).toBe(
      false,
    );
  });

  it("marks the words that were missed", () => {
    const grade = gradeDictation(audio, accept, "We should flag it sooner", strict);
    expect(grade.correct).toBe(false);
    expect(grade.words.filter((mark) => !mark.ok).map((mark) => mark.word)).toEqual([
      "should’ve",
      "flagged",
    ]);
  });
});

describe("gradeRephrase", () => {
  const required = [["currently", "right now", "at the moment"], ["working on"]];
  const banned = ["actually", "working in"];

  it("accepts any natural version with the needed parts", () => {
    expect(
      gradeRephrase("We're currently working on the new version.", required, banned).correct,
    ).toBe(true);
    expect(
      gradeRephrase("Right now we are working on the new version", required, banned).correct,
    ).toBe(true);
  });

  it("rejects an answer that keeps the false friend", () => {
    const grade = gradeRephrase("Actually we are working on the new version", required, banned);
    expect(grade.correct).toBe(false);
    expect(grade.usedBanned).toEqual(["actually"]);
  });

  it("rejects an answer that fixes one error and keeps the other", () => {
    const grade = gradeRephrase("We are currently working in the new version", required, banned);
    expect(grade.correct).toBe(false);
    expect(grade.missing).toEqual([1]);
  });

  it("matches whole words only", () => {
    expect(
      gradeRephrase("We are factually working on it right now", required, banned).usedBanned,
    ).toEqual([]);
  });
});

describe("gradeBuild and seededShuffle", () => {
  it("accepts any listed order and nothing else", () => {
    const answers = [
      ["I’ll", "follow", "up", "with", "the", "supplier"],
      ["With", "the", "supplier", "I’ll", "follow", "up"],
    ];
    expect(gradeBuild(["I’ll", "follow", "up", "with", "the", "supplier"], answers)).toBe(true);
    expect(gradeBuild(["I’ll", "follow", "up", "to", "the", "supplier"], answers)).toBe(false);
  });

  it("shuffles the same way every time, and keeps every tile", () => {
    const items = ["a", "b", "c", "d", "e", "f", "g"];
    const once = seededShuffle(items, "seed");
    expect(seededShuffle(items, "seed")).toEqual(once);
    expect([...once].sort()).toEqual(items);
    expect(once).not.toEqual(items);
  });
});
