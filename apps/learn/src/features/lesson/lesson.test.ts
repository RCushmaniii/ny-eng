import { describe, expect, it } from "vitest";
import {
  diagnoseBuild,
  findSlips,
  gradeBuild,
  gradeDictation,
  gradeMessage,
  gradeFill,
  gradeRephrase,
  gradeResponse,
  gradeSpoken,
  gradeWord,
  responseVerdict,
  seededShuffle,
  tokens,
} from "./grade";
import { LESSON_1 } from "./lesson1";
import type { Exercise } from "./types";

const exercises = LESSON_1.exercises;
const of = <K extends Exercise["kind"]>(kind: K) =>
  exercises.filter((e): e is Extract<Exercise, { kind: K }> => e.kind === kind);

/** Pairs of neighbouring words, the smallest unit a learner could match by ear. */
function pairs(text: string): Set<string> {
  const words = tokens(text);
  return new Set(words.slice(1).map((word, i) => `${words[i]} ${word}`));
}

/** Words that carry no meaning on their own and may repeat freely. */
const FUNCTION_WORDS = new Set(
  "a an the it is was be been to of on in at by for and but so or not no i you we they he she that this will would can could have has had do does did with from as its me my your our until still".split(
    " ",
  ),
);

/** Content words longer than three letters, reduced to a crude stem. */
function contentStems(text: string): Set<string> {
  return new Set(
    tokens(text)
      .filter((word) => word.length > 3 && !FUNCTION_WORDS.has(word))
      .map((word) => word.replace(/(ing|ed|es|s)$/, "")),
  );
}

describe("lesson 1 content", () => {
  it("balances dates and distinguishes a reservation from a confirmed delivery", () => {
    const shipment = of("listen-choose").find((e) => e.id === "l1-wouldnt-promise")!;
    const choices = shipment.options.map((o) => o.text);
    const counts = choices.map((text) => tokens(text).length);
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(2);
    for (const day of ["Monday", "Wednesday"]) {
      const pair = choices.filter((text) => text.includes(day));
      expect(pair).toHaveLength(2);
      expect(pair.some((text) => text.includes("delivery"))).toBe(true);
      expect(pair.some((text) => text.includes("truck reservation"))).toBe(true);
    }
    expect(shipment.options.find((o) => o.correct)?.text).toMatch(/Monday truck reservation/);
  });

  it("has unique ids and a mix of listening and speaking", () => {
    expect(new Set(exercises.map((e) => e.id)).size).toBe(exercises.length);
    expect(exercises.filter((e) => e.skill === "listening").length).toBeGreaterThanOrEqual(5);
    expect(of("say").length + of("say-better").length).toBeGreaterThanOrEqual(4);
    expect(exercises).toHaveLength(16);
    const formats = exercises.map((e) => {
      if (e.kind === "fill") return e.gaps.length === 1 ? "single choice" : "paired gaps";
      if (e.kind === "listen-type" && e.excerpt) return "phrase dictation";
      if (e.kind === "say-better" && e.repair) return "repair in place";
      return e.kind;
    });
    expect(new Set(formats).size).toBeGreaterThanOrEqual(8);
  });

  // Robert, 2026-12-17: speaking starts with a sentence the learner is given, as in Duolingo;
  // then some single words; then some questions answered without a script.
  it("opens with a given sentence, and has words and impromptu questions after it", () => {
    expect(exercises[0]?.kind).toBe("say");
    const firstOf = (kind: Exercise["kind"]) => exercises.findIndex((e) => e.kind === kind);
    expect(firstOf("say-words")).toBeGreaterThan(firstOf("say"));
    expect(firstOf("respond")).toBeGreaterThan(firstOf("say-words"));
    expect(of("say-words").length).toBeGreaterThanOrEqual(1);
    expect(of("respond").length).toBeGreaterThanOrEqual(2);
  });

  it("drills single words, each with a tip, and accepts each as said", () => {
    for (const exercise of of("say-words")) {
      expect(exercise.words.length, exercise.id).toBeGreaterThanOrEqual(4);
      const words = exercise.words.map((item) => item.word.toLowerCase());
      expect(new Set(words).size, exercise.id).toBe(words.length);
      for (const item of exercise.words) {
        expect(tokens(item.word), item.word).toHaveLength(1);
        expect(item.tip.length, item.word).toBeGreaterThan(20);
        expect(gradeWord(item.word, item.accept ?? [], [item.word]).pass, item.word).toBe(true);
        expect(gradeWord(item.word, item.accept ?? [], ["something else"]).pass, item.word).toBe(
          false,
        );
      }
    }
  });

  // Robert, 2026-12-17: "he said answer the question and then there's no question there".
  it("asks every impromptu question in so many words, and says what to include", () => {
    for (const exercise of of("respond")) {
      expect(exercise.question.trim(), exercise.id).toMatch(/\?$/);
      expect(LESSON_1.cast[exercise.speaker], exercise.id).toBeDefined();
      expect(exercise.situation.length, exercise.id).toBeGreaterThan(40);
      expect(exercise.goals.length, exercise.id).toBeGreaterThanOrEqual(2);
      expect(new Set(exercise.goals.map((goal) => goal.id)).size).toBe(exercise.goals.length);
      expect(exercise.question, exercise.id).not.toMatch(/\d/);
    }
  });

  const judge = (exercise: Extract<Exercise, { kind: "respond" }>, text: string) => {
    const grade = gradeResponse(
      text,
      exercise.goals,
      exercise.avoid,
      exercise.minWords,
      exercise.bonus,
    );
    return { grade, verdict: responseVerdict(grade) };
  };

  it("calls its own model answers strong, and fails a bare yes or the question read back", () => {
    for (const exercise of of("respond")) {
      const model = judge(exercise, exercise.model);
      expect(model.verdict, exercise.id).toBe("strong");
      expect(model.grade.used.length, exercise.id).toBeGreaterThanOrEqual(1);
      for (const weak of ["Yes, sure.", exercise.question, "Yes, sure, no problem, go ahead."]) {
        expect(["strong", "good"], `${exercise.id}: ${weak}`).not.toContain(
          judge(exercise, weak).verdict,
        );
      }
      expect(findSlips(exercise.situation), exercise.id).toEqual([]);
    }
  });

  // Review of 2026-12-17. Robert answered the launch question with a clear statement of
  // uncertainty and was told "not heard", then "You did not say no" after he had said no.
  it("grades Robert's real answer to the launch question the way a coach would", () => {
    const exercise = of("respond").find((item) => item.id === "l1-can-we-launch");
    if (exercise === undefined) throw new Error("the launch question is gone");
    const { grade, verdict } = judge(
      exercise,
      "Unfortunately no because it's unknown if we can have it done by then. Once I have more confidence in the completion date I will inform you.",
    );
    expect(grade.goals.find((goal) => goal.id === "uncertain")?.ok).toBe(true);
    expect(grade.goals.find((goal) => goal.id === "when")?.ok).toBe(false);
    expect(grade.avoid.map((item) => item.id)).toEqual(["flat-no"]);
    expect(verdict).toBe("incomplete");
  });

  // A note is written before anyone answers. It can explain the language. It cannot know what
  // this learner said, so it must never claim to.
  it("never lets a prepared note say what the learner did", () => {
    const claims = /\byou (did|did not|said|used|avoided|gave|made|kept|were|have|got)\b/i;
    for (const exercise of exercises) {
      const prepared =
        "note" in exercise ? exercise.note : "why" in exercise ? exercise.why : undefined;
      if (prepared !== undefined) expect(prepared, exercise.id).not.toMatch(claims);
    }
  });

  // The situation gives the facts. It must not hand over the phrases the lesson teaches.
  it("does not put the lesson's phrases into the situation the learner reads", () => {
    for (const exercise of of("respond")) {
      const given = ` ${tokens(`${exercise.situation} ${exercise.question}`).join(" ")} `;
      for (const phrase of exercise.bonus) {
        expect(given, `${exercise.id} gives away “${phrase}”`).not.toContain(
          ` ${tokens(phrase).join(" ")} `,
        );
      }
    }
  });

  it("gives every listening question four options and exactly one right answer", () => {
    for (const exercise of of("listen-choose")) {
      expect(exercise.options, exercise.id).toHaveLength(4);
      expect(
        exercise.options.filter((o) => o.correct),
        exercise.id,
      ).toHaveLength(1);
      expect(new Set(exercise.options.map((o) => o.text)).size, exercise.id).toBe(4);
    }
  });

  // Robert, 2026-12-16: if the audio says "customer complaints doubled", the answer must not be
  // "customer complaints". The right option has to be a paraphrase.
  it("avoids long outliers and extra sentences that signal the right answer", () => {
    for (const exercise of of("listen-choose")) {
      const lengths = exercise.options.map((o) => tokens(o.text).length);
      expect(Math.max(...lengths) - Math.min(...lengths), exercise.id).toBeLessThanOrEqual(3);
      expect(
        exercise.options.every((o) => !/[.!?]\s/.test(o.text)),
        exercise.id,
      ).toBe(true);
    }
  });

  it("never lets the right answer repeat the wording of the audio", () => {
    for (const exercise of of("listen-choose")) {
      const right = exercise.options.find((o) => o.correct);
      const spoken = pairs(exercise.audio);
      const repeated = [...pairs(right?.text ?? "")].filter((pair) => spoken.has(pair));
      expect(repeated, `${exercise.id} repeats “${repeated.join(", ")}”`).toEqual([]);
    }
  });

  it("takes at most half of the right answer's content words from the audio", () => {
    for (const exercise of of("listen-choose")) {
      const right = exercise.options.find((o) => o.correct);
      const heard = contentStems(exercise.audio);
      const mine = [...contentStems(right?.text ?? "")];
      const shared = mine.filter((stem) => heard.has(stem));
      expect(shared.length, `${exercise.id} shares ${shared.join(", ")}`).toBeLessThanOrEqual(
        mine.length / 2,
      );
    }
  });

  it("does not put the right answer in the same position every time", () => {
    const positions = of("listen-choose").map((e) => e.options.findIndex((o) => o.correct));
    expect(new Set(positions).size).toBeGreaterThanOrEqual(3);
  });

  it("accepts its own dictation answers and rejects one with a tested word missing", () => {
    for (const exercise of of("listen-type")) {
      for (const sentence of [exercise.audio, ...exercise.accept]) {
        expect(
          gradeDictation(exercise.audio, exercise.accept, sentence, exercise.strict),
          exercise.id,
        ).toMatchObject({ correct: true, typo: false });
      }
      const withoutFirstStrict = tokens(exercise.audio)
        .filter((word) => word !== exercise.strict[0])
        .join(" ");
      expect(
        gradeDictation(exercise.audio, exercise.accept, withoutFirstStrict, exercise.strict)
          .correct,
        exercise.id,
      ).toBe(false);
    }
  });

  it("passes its own spoken sentences, and watches only words that are in them", () => {
    for (const exercise of of("say")) {
      expect(gradeSpoken(exercise.text, [exercise.text], exercise.watch).pass, exercise.id).toBe(
        true,
      );
      const words = tokens(exercise.text);
      for (const watched of exercise.watch) expect(words, exercise.id).toContain(watched);
      // Speech recognition writes numbers as digits; keep them out of spoken targets.
      expect(exercise.text, exercise.id).not.toMatch(/\d/);
    }
  });

  it("accepts the model rephrase and rejects the flawed original", () => {
    for (const exercise of of("say-better")) {
      expect(
        gradeRephrase(exercise.model, exercise.required, exercise.banned).correct,
        exercise.id,
      ).toBe(true);
      expect(
        gradeRephrase(exercise.flawed, exercise.required, exercise.banned).correct,
        exercise.id,
      ).toBe(false);
    }
  });

  it("practices depend on with one decision and keeps the longer spoken example", () => {
    const item = of("fill").find((e) => e.id === "l1-depends-on")!;
    expect(item.parts).toEqual(["Monday’s launch depends", "the test results."]);
    expect(item.gaps).toHaveLength(1);
    expect(item.choices.filter((word) => gradeFill([word], item.gaps)[0])).toEqual(["on"]);
    expect(item.spokenExample).toContain("depends on how the tests go");
  });

  it("checks the excerpt or the complete dictation, including expanded contractions", () => {
    const item = of("listen-type").find((e) => e.excerpt)!;
    expect(item.audio).toContain(item.excerpt);
    for (const text of ["ONCE I've heard.", "once I have heard", item.audio, ...item.accept]) {
      expect(gradeMessage(item, text).correct, text).toBe(true);
    }
    for (const text of ["when I heard", "once I hear", "once I've herd", "once I haven't heard"]) {
      expect(gradeMessage(item, text).correct, text).toBe(false);
    }
  });

  it("does not award a read-aloud match when an added negative reverses the meaning", () => {
    const first = of("say")[0]!;
    expect(
      gradeSpoken(first.text, ["We never checked everything and updated the client."], first.watch)
        .pass,
    ).toBe(false);
  });

  it("accepts natural rewrite alternatives and detects incomplete updates", () => {
    const [update, request] = of("say-better");
    expect(gradeRephrase("currently working on", update!.required, update!.banned).correct).toBe(
      false,
    );
    for (const text of [
      "Could you talk me through the new process?",
      "Can you explain the new process to me?",
      "I have a question. Could you walk me through the new process?",
    ]) {
      expect(gradeRephrase(text, request!.required, request!.banned).correct, text).toBe(true);
    }
    expect(
      gradeRephrase("Could you explain me the new process?", request!.required, request!.banned)
        .correct,
    ).toBe(false);
  });

  it.each([
    [8, "We are not currently working on the new version.", false],
    [8, "We are currently not working on the new version.", false],
    [8, "We’re working on the new version now.", true],
    [8, "We are now working on the new version.", true],
    [8, "We’re not only working on the new version now, we’re testing it too.", true],
    [8, "We’re working on it now, not next week.", true],
    [14, "Could you explain the process step by step?", true],
    [14, "Please walk me through the new process.", true],
    [14, "Could you walk me through", false],
    [14, "Could you talk me through it?", true],
  ] as const)("checks the meaning in activity %i — %s", (position, reply, expected) => {
    const task = exercises[position - 1];
    if (task?.kind !== "say-better") throw Error("Expected rewrite");
    expect(gradeRephrase(reply, task.required, task.banned).correct).toBe(expected);
  });

  it("finds the target inside a phrase tile", () => {
    const chunks = ["Monday’s launch", "depends on", "the test results"];
    expect(diagnoseBuild(chunks, [chunks], ["depends", "on"])).toMatchObject({
      correct: true,
      targetOk: true,
    });
  });

  it("offers one valid path through each guided rewrite", () => {
    const guided = of("say-better").filter((e) => e.repair);
    expect(guided).toHaveLength(1);
    for (const item of guided) {
      let answers = [item.flawed];
      for (const step of item.repair!) {
        expect(step.choices.length).toBeLessThanOrEqual(6);
        answers = answers.flatMap((answer) =>
          step.choices.map((word) =>
            answer.replace(step.original, (part) => part.replace(part.trim(), word)),
          ),
        );
      }
      expect(
        answers.filter((answer) => gradeRephrase(answer, item.required, item.banned).correct),
      ).toEqual(["Currently, we are working on the new version."]);
    }
  });

  it("caps routine construction at six distinct, meaningful chunks", () => {
    for (const exercise of of("build")) {
      const tiles = [...exercise.answer, ...exercise.distractors.map((d) => d.word)];
      expect(tiles.length, exercise.id).toBeLessThanOrEqual(6);
      expect(new Set(tiles.map((t) => t.toLowerCase())).size).toEqual(tiles.length);
      expect(exercise.answer.some((chunk) => tokens(chunk).length > 1)).toBe(true);
    }
  });

  it("builds every sentence from its tiles, and no trap tile is part of the answer", () => {
    for (const exercise of of("build")) {
      const answers = [exercise.answer, ...exercise.alsoAccept];
      for (const answer of answers) expect(gradeBuild(answer, answers), exercise.id).toBe(true);
      const traps = exercise.distractors.map((trap) => trap.word);
      for (const trap of exercise.distractors) {
        expect(exercise.answer, exercise.id).not.toContain(trap.word);
        expect(trap.why.length, `${exercise.id} ${trap.word}`).toBeGreaterThan(15);
      }
      // The pattern the exercise practices is in the right answer, with its words together.
      expect(
        diagnoseBuild(exercise.answer, answers, exercise.target.words).targetOk,
        exercise.id,
      ).toBe(true);
      const inOrder = [...exercise.answer, ...traps];
      expect(
        seededShuffle(inOrder, exercise.id).join(" "),
        `${exercise.id} tiles arrive already in order`,
      ).not.toBe(inOrder.join(" "));
    }
  });

  it("gives every gap an accepted word among the choices, and at least two traps", () => {
    expect(of("fill").length).toBeGreaterThanOrEqual(1);
    for (const exercise of of("fill")) {
      expect(exercise.parts.length, exercise.id).toBe(exercise.gaps.length + 1);
      expect(new Set(exercise.choices).size, exercise.id).toBe(exercise.choices.length);
      const accepted = new Set(exercise.gaps.flatMap((gap) => gap.accept));
      for (const gap of exercise.gaps) {
        expect(exercise.choices, exercise.id).toContain(gap.accept[0]);
        expect(gap.why.length, exercise.id).toBeGreaterThan(10);
      }
      expect(
        exercise.choices.filter((word) => !accepted.has(word)).length,
        exercise.id,
      ).toBeGreaterThanOrEqual(2);
      const right = exercise.gaps.map((gap) => gap.accept[0] ?? null);
      expect(gradeFill(right, exercise.gaps).every(Boolean), exercise.id).toBe(true);
    }
  });

  // Review of 2026-12-17: sixteen unconnected exercises read as a worksheet. One situation, one
  // working day, people the learner gets to know.
  it("is one situation: a setting, a cast, and a place in the day for every exercise", () => {
    expect(LESSON_1.scenario.setting.length).toBeGreaterThan(80);
    expect(LESSON_1.scenario.challenge.trim()).toMatch(/\?$/);
    expect(LESSON_1.goals.length).toBeGreaterThanOrEqual(3);
    expect(Object.keys(LESSON_1.cast).length).toBeGreaterThanOrEqual(3);
    for (const exercise of exercises) {
      expect(exercise.scene?.length ?? 0, exercise.id).toBeGreaterThan(10);
      if ("speaker" in exercise) {
        expect(
          LESSON_1.cast[exercise.speaker],
          `${exercise.id}: ${exercise.speaker}`,
        ).toBeDefined();
      }
    }
    const tones = Object.values(LESSON_1.cast).map((member) => member.tone);
    expect(new Set(tones).size).toBe(tones.length);
  });

  it("ends with three lines to use at work, each one a phrase the lesson taught", () => {
    expect(LESSON_1.takeaways).toHaveLength(3);
    const taught = ["hold off", "depends on", "get back to you"];
    LESSON_1.takeaways.forEach((line, index) => {
      expect(tokens(line).join(" "), line).toContain(taught[index] ?? "missing");
      // Speech recognition and the device voice both stumble on digits.
      expect(line).not.toMatch(/\d/);
    });
  });

  // Robert teaches American English. The review found "recognised" and "Practise again".
  it("is written in American English", () => {
    const british =
      /\b(recognis|practis|cancell|normalis|organis|summaris|apologis|realis(?:e|ing|ation)|colour|behaviour|favour|centre\b|programme|learnt|whilst|licence)/i;
    expect("realised").toMatch(british);
    expect("realistically").not.toMatch(british);
    expect(JSON.stringify(LESSON_1)).not.toMatch(british);
  });

  it("keeps finance and arithmetic out of the lesson", () => {
    const everything = JSON.stringify(LESSON_1).toLowerCase();
    for (const term of ["percent", "margin", "revenue", "profit", "budget", "forecast", "%"]) {
      expect(everything, term).not.toContain(term);
    }
  });

  it("writes the Spanish notes in Mexican Spanish, addressed as tú", () => {
    for (const exercise of of("say-better")) {
      expect(exercise.spanish).not.toMatch(
        /\b(vosotros|vuestr\w*|usted|ustedes|vale|coger|ordenador)\b/i,
      );
    }
  });
});
