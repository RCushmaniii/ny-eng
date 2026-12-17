import { describe, expect, it } from "vitest";
import {
  findSlips,
  gradeBuild,
  gradeDictation,
  gradeRephrase,
  gradeResponse,
  gradeSpoken,
  gradeWord,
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

describe("gradeWord", () => {
  it("passes the word when it is recognition's first guess", () => {
    expect(gradeWord("schedule", [], ["schedule", "scheduled"])).toEqual({
      pass: true,
      heard: "schedule",
    });
    expect(gradeWord("Wednesday", [], ["Wednesday"]).pass).toBe(true);
  });

  // Measured 2026-12-17 in Chrome: a voice that said "lunch" got "lunch" first and "launch"
  // second. A lower guess is the recogniser's list of what it decided against.
  it("does not accept the word from a lower guess", () => {
    expect(gradeWord("launch", [], ["lunch", "launch"])).toEqual({ pass: false, heard: "lunch" });
  });

  it("accepts the same sound split or spelled another way", () => {
    expect(gradeWord("deadline", [], ["dead line"]).pass).toBe(true);
    expect(gradeWord("colleague", ["colleagues"], ["colleagues"]).pass).toBe(true);
  });

  // Measured 2026-12-17 in Chrome: "eschedule", with the vowel Spanish speakers add before an
  // s, came back as "a schedule" and "the schedule". The extra word is the error.
  it("fails the word when anything is heard around it, and fails silence", () => {
    expect(gradeWord("schedule", [], ["a schedule", "schedule"])).toEqual({
      pass: false,
      heard: "a schedule",
    });
    expect(gradeWord("schedule", [], ["the schedule"]).pass).toBe(false);
    expect(gradeWord("schedule", [], [])).toEqual({ pass: false, heard: "" });
  });
});

describe("findSlips", () => {
  it("finds the errors Spanish speakers carry into English", () => {
    const cases: ReadonlyArray<readonly [string, string]> = [
      ["Can you explain me the plan?", "explain me"],
      ["I have a doubt about that.", "have a doubt"],
      ["It depends of the tests.", "depends of"],
      ["I'm agree with you.", "am agree"],
      ["People is waiting for it.", "people is"],
      ["In this moment we are testing.", "in this moment"],
      ["The last week we had problems.", "the last week we"],
      ["Let me make a question.", "make a question"],
      ["He said me it was ready.", "said me"],
      ["It will arrive more late.", "more late"],
      ["We will can finish tomorrow.", "will can"],
      ["We are waiting since two weeks.", "since two weeks"],
      ["Thanks for the informations.", "informations"],
      ["I will assist to the meeting.", "assist to"],
      ["We need two days for finish it.", "for finish"],
    ];
    for (const [sentence, said] of cases) {
      expect(
        findSlips(sentence).map((slip) => slip.said),
        sentence,
      ).toEqual([said]);
    }
  });

  it("leaves correct English alone", () => {
    for (const sentence of [
      "It depends on how the tests go.",
      "It depends in part on the supplier.",
      "Could you explain the plan to me?",
      "Could you explain them to me?",
      "I have a question about that.",
      "I agree with you.",
      "The last week of the month is busy.",
      "I sent it for review last week.",
      "People are waiting for it.",
      "We have been waiting since Tuesday.",
      "He told me it was ready.",
    ]) {
      expect(findSlips(sentence), sentence).toEqual([]);
    }
  });
});

describe("gradeResponse", () => {
  const include = [
    { label: "why it is late", any: ["because", "supplier"] },
    { label: "when it will be ready", any: ["tomorrow"] },
  ];

  it("passes a full answer and reports the lesson phrases used", () => {
    const grade = gradeResponse(
      "It's running behind because the supplier was late. You'll have it tomorrow morning.",
      include,
      10,
      ["running behind", "hold off"],
    );
    expect(grade).toMatchObject({ correct: true, tooShort: false, slips: [] });
    expect(grade.used).toEqual(["running behind"]);
    expect(grade.checks.map((check) => check.ok)).toEqual([true, true]);
  });

  it("fails a short answer, a missing part and a known error, and says which", () => {
    expect(gradeResponse("Yes, tomorrow.", include, 10)).toMatchObject({
      correct: false,
      tooShort: true,
      words: 2,
    });
    const noDate = gradeResponse(
      "The supplier sent the data late and we are still working on the report now.",
      include,
      10,
    );
    expect(noDate.correct).toBe(false);
    expect(noDate.checks).toEqual([
      { label: "why it is late", ok: true },
      { label: "when it will be ready", ok: false },
    ]);
    const slip = gradeResponse(
      "It is late because it depends of the supplier, but you will have it tomorrow.",
      include,
      10,
    );
    expect(slip.correct).toBe(false);
    expect(slip.slips.map((found) => found.said)).toEqual(["depends of"]);
  });

  it("matches whole words only", () => {
    expect(gradeResponse("The suppliers said tomorrowish", include, 1).checks).toEqual([
      { label: "why it is late", ok: false },
      { label: "when it will be ready", ok: false },
    ]);
  });
});
