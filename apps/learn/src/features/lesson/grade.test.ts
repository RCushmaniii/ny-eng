import { describe, expect, it } from "vitest";
import {
  detect,
  diagnoseBuild,
  findRisks,
  findSlips,
  findUpgrades,
  gradeFill,
  gradeBuild,
  gradeDictation,
  gradeRephrase,
  gradeResponse,
  responseVerdict,
  gradeSpoken,
  gradeWord,
  matchInOrder,
  normalize,
  seededShuffle,
} from "./grade";
import { LESSON_1 } from "./lesson1";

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
  const required = [{ any: ["currently", "right now", "at the moment"] }, { any: ["working on"] }];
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
  // second. A lower guess is the recognizer's list of what it decided against.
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
  it("permits genuine uncertainty", () =>
    expect(findSlips("I have doubts about Monday.")).toEqual([]));
  it("finds the errors Spanish speakers carry into English", () => {
    const cases: ReadonlyArray<readonly [string, string]> = [
      ["Can you explain me the plan?", "explain me"],

      ["It depends of the tests.", "depends of"],
      ["I'm agree with you.", "I'm agree"],
      ["People is waiting for it.", "People is"],
      ["In this moment we are testing.", "In this moment"],
      ["The last week we had problems.", "The last week we"],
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

// Robert's own answer on 2026-12-17, heard correctly by Chrome and then graded "not heard" on
// the one thing it plainly said. These are the cases the open-answer check must get right.
const ROBERT =
  "Unfortunately no because it's unknown if we can have it done by then. Once I have more confidence in the completion date I will inform you.";

describe("detect", () => {
  it("finds uncertainty however it is worded, and quotes the learner's own words", () => {
    const cases: ReadonlyArray<readonly [string, string]> = [
      [ROBERT, "it's unknown if"],
      ["I'd hold off on that for now.", "hold off"],
      ["I can't promise Monday.", "can't promise"],
      ["We don't know yet, honestly.", "We don't know yet"],
      ["It depends on how the tests go.", "It depends"],
      ["Not yet. Testing is still running.", "Not yet"],
      ["We'll know after the tests finish.", "We'll know"],
      ["Nobody knows until testing ends.", "Nobody knows"],
    ];
    for (const [answer, quote] of cases) {
      expect(detect(answer, { concept: "uncertain" }), answer).toBe(quote);
    }
  });

  it("does not read a plain yes, or the question itself, as a hedge", () => {
    expect(detect("Sure, go ahead and tell them Monday.", { concept: "uncertain" })).toBeNull();
    expect(
      detect("So can I tell the customer we're launching on Monday?", { concept: "uncertain" }),
    ).toBeNull();
    expect(
      detect("Yes, and I'll let you know if anything changes.", {
        concept: "uncertain",
        unless: "flat-yes",
      }),
    ).toBeNull();
  });

  it("finds a specific time, and nothing vague", () => {
    const when = { concept: "time", ignore: ["monday"] } as const;
    expect(detect("I'll know by Thursday afternoon.", when)).toBe("by Thursday afternoon");
    expect(detect("You'll have it tomorrow morning.", when)).toBe("tomorrow morning");
    expect(detect("I'll confirm at 3 p.m.", when)).toBe("at 3 p.m");
    expect(detect("Give me until the end of the day.", when)).toBe("the end of the day");
    expect(detect("We'll know in two days.", when)).toBe("in two days");
    expect(detect(ROBERT, when)).toBeNull();
    expect(detect("I'll tell you as soon as I can.", when)).toBeNull();
  });

  it("ignores a day the question already named", () => {
    const when = { concept: "time", ignore: ["monday"] } as const;
    expect(detect("I can't promise Monday.", when)).toBeNull();
    expect(detect("I can't promise Monday.", { concept: "time" })).toBe("Monday");
  });

  it("finds a reason, and a flat no", () => {
    expect(detect("It's late because the parts came in late.", { concept: "reason" })).toBe(
      "because",
    );
    expect(detect("The supplier's parts arrived late.", { concept: "reason" })).not.toBeNull();
    expect(detect("It is late.", { concept: "reason" })).toBeNull();
    expect(detect(ROBERT, { concept: "flat-no" })).toBe("Unfortunately no");
    expect(detect("No.", { concept: "flat-no" })).toBe("No");
    expect(detect("No later than Thursday.", { concept: "flat-no" })).toBeNull();
    expect(detect("I'd hold off. There's no guarantee.", { concept: "flat-no" })).toBeNull();
  });

  it("accepts extra phrases for facts that belong to one situation", () => {
    expect(detect("The vendor let us down.", { any: ["vendor", "supplier"] })).toBe("vendor");
    expect(detect("Nothing relevant here.", { any: ["vendor"] })).toBeNull();
    expect(detect("Nothing relevant here.", {})).toBeNull();
  });
});

describe("findUpgrades", () => {
  it("finds correct English a colleague would say more simply, quoting the learner", () => {
    expect(findUpgrades(ROBERT).map((item) => item.said)).toEqual([
      "I will inform you",
      "it's unknown if",
    ]);
    expect(findUpgrades("I'll send it as soon as possible.").map((item) => item.said)).toEqual([
      "as soon as possible",
    ]);
  });

  it("leaves natural phrasing alone", () => {
    expect(findUpgrades("I'll let you know by Thursday afternoon.")).toEqual([]);
    expect(findUpgrades("We don't know yet whether Monday works.")).toEqual([]);
  });
});

describe("gradeResponse", () => {
  const goals = [
    { id: "uncertain", detect: { concept: "uncertain", unless: "flat-yes" } as const },
    { id: "when", detect: { concept: "time", ignore: ["monday"] } as const },
  ];
  const avoid = [{ id: "flat-no", detect: { concept: "flat-no" } as const }];
  const grade = (text: string) => gradeResponse(text, goals, avoid, 8, ["hold off", "depends on"]);

  it("grades Robert's answer the way a coach would", () => {
    const result = grade(ROBERT);
    expect(result.goals).toEqual([
      { id: "uncertain", ok: true, quote: "it's unknown if" },
      { id: "when", ok: false },
    ]);
    expect(result.avoid).toEqual([{ id: "flat-no", quote: "Unfortunately no" }]);
    expect(result.slips).toEqual([]);
    expect(responseVerdict(result)).toBe("incomplete");
    // He can overrule a point the check did not find; the advice stays.
    expect(responseVerdict(result, new Set(["when"]))).toBe("good");
  });

  it("calls a complete, natural answer strong and notices the lesson phrases", () => {
    const result = grade(
      "I'd hold off on that. It depends on how the tests go, and I'll know by Thursday afternoon.",
    );
    expect(responseVerdict(result)).toBe("strong");
    expect(result.used).toEqual(["hold off", "depends on"]);
  });

  it("separates a complete message with an English error from an incomplete one", () => {
    const slip = grade("It depends of the tests, but I will know on Thursday afternoon.");
    expect(slip.goals.every((goal) => goal.ok)).toBe(true);
    expect(slip.slips.map((found) => found.said)).toEqual(["depends of"]);
    expect(responseVerdict(slip)).toBe("language");
    expect(responseVerdict(grade("It is not certain yet, we are still testing it all."))).toBe(
      "incomplete",
    );
  });

  it("asks for more when there is too little to judge", () => {
    const result = grade("Not yet.");
    expect(result).toMatchObject({ tooShort: true, words: 2 });
    expect(responseVerdict(result)).toBe("short");
  });
});

// Robert built this on 2026-12-17 and was told about "depends on", the part he had right.
describe("diagnoseBuild", () => {
  const answer = "Whether we launch on Monday depends on how the tests go".split(" ");
  const target = ["depends", "on"];

  it("finds the two places Robert's sentence differs, and credits what was right", () => {
    const built = "Whether launch we go on Monday depends on how the tests goes".split(" ");
    expect(diagnoseBuild(built, [answer], target)).toEqual({
      correct: false,
      closest: answer,
      targetOk: true,
      differences: [
        { yours: ["launch", "we", "go"], correct: ["we", "launch"] },
        { yours: ["goes"], correct: ["go"] },
      ],
    });
  });

  it("says when the pattern itself is the mistake", () => {
    const built = "Whether we launch on Monday depends of how the tests go".split(" ");
    expect(diagnoseBuild(built, [answer], target)).toMatchObject({
      targetOk: false,
      differences: [{ yours: ["of"], correct: ["on"] }],
    });
  });

  it("reports a missing word and an extra word", () => {
    const missing = "Whether we launch on Monday depends on how tests go".split(" ");
    expect(diagnoseBuild(missing, [answer], target).differences).toEqual([
      { yours: [], correct: ["the"] },
    ]);
    const extra = [...answer, "from"];
    expect(diagnoseBuild(extra, [answer], target).differences).toEqual([
      { yours: ["from"], correct: [] },
    ]);
  });

  it("has nothing to report for a correct sentence, in any accepted order", () => {
    const other = "How the tests go decides whether we launch on Monday".split(" ");
    expect(diagnoseBuild(other, [answer, other], target)).toMatchObject({
      correct: true,
      differences: [],
    });
  });
});

describe("gradeFill", () => {
  const gaps = [{ accept: ["with"] }, { accept: ["on", "about"] }];

  it("marks each gap on its own", () => {
    expect(gradeFill(["with", "on"], gaps)).toEqual([true, true]);
    expect(gradeFill(["with", "about"], gaps)).toEqual([true, true]);
    expect(gradeFill(["to", "on"], gaps)).toEqual([false, true]);
    expect(gradeFill(["on", "with"], gaps)).toEqual([false, false]);
    expect(gradeFill([null, "on"], gaps)).toEqual([false, true]);
  });
});

describe("findRisks: promise words in an open reply", () => {
  const ben = LESSON_1.exercises.find((e) => e.id === "l1-can-we-launch");
  if (ben?.kind !== "respond") throw new Error("Ben's question is missing");
  const risks = ben.risks ?? [];

  it("quotes the learner's own promise word about the launch date", () => {
    const cases: Array<[reply: string, said: string]> = [
      ["Yes, Monday is guaranteed.", "guaranteed"],
      ["We are definitely launching on Monday.", "definitely"],
      ["Go ahead and tell them Monday.", "Go ahead"],
      ["yes you can tell the customer monday is confirmed", "confirmed"],
      ["I promise we launch Monday.", "promise"],
    ];
    for (const [reply, said] of cases) {
      const found = findRisks(reply, risks);
      expect(
        found.map((risk) => risk.said),
        reply,
      ).toEqual([said]);
    }
  });

  it("stays silent when the word is taken back, or is about the follow-up", () => {
    const fine = [
      "I can't guarantee Monday yet. I'll call you Thursday afternoon.",
      "I wouldn't promise Monday. It depends on how the tests go.",
      "Monday isn't confirmed. I'll get back to you Thursday afternoon.",
      "Nothing is guaranteed until the results come in on Thursday afternoon.",
      "I'd hold off on that. I'll know for sure on Thursday afternoon.",
      "I'll definitely get back to you Thursday afternoon.",
      "I promise to call you Thursday afternoon, as soon as the results are in.",
      "I'll know for sure Thursday whether Monday works.",
      "We can definitely tell the customer on Thursday if Monday is realistic.",
      "Before we promise anything about Monday, let's wait for the test results.",
      ben.model,
      "",
    ];
    for (const reply of fine) expect(findRisks(reply, risks), reply).toEqual([]);
  });

  it("never reports the same reply twice for one rule", () => {
    expect(findRisks("Monday is guaranteed. It is definitely Monday.", risks)).toHaveLength(1);
  });
});
