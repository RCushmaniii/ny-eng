import { describe, expect, it } from "vitest";
import {
  findSlips,
  gradeBuild,
  gradeDictation,
  gradeRephrase,
  gradeResponse,
  gradeSpoken,
  gradeWord,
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
  it("has unique ids and a mix of listening and speaking", () => {
    expect(new Set(exercises.map((e) => e.id)).size).toBe(exercises.length);
    expect(exercises.filter((e) => e.skill === "listening").length).toBeGreaterThanOrEqual(5);
    expect(of("say").length + of("say-better").length).toBeGreaterThanOrEqual(4);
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
      expect(exercise.speaker, exercise.id).not.toBe("");
      expect(exercise.situation.length, exercise.id).toBeGreaterThan(40);
      expect(exercise.include.length, exercise.id).toBeGreaterThanOrEqual(2);
      expect(exercise.question, exercise.id).not.toMatch(/\d/);
    }
  });

  it("passes its own model answers, and fails a bare yes or the question read back", () => {
    for (const exercise of of("respond")) {
      const grade = (text: string) =>
        gradeResponse(text, exercise.include, exercise.minWords, exercise.bonus);
      expect(grade(exercise.model), exercise.id).toMatchObject({ correct: true, slips: [] });
      expect(grade(exercise.model).used.length, exercise.id).toBeGreaterThanOrEqual(1);
      expect(grade("Yes, sure.").correct, exercise.id).toBe(false);
      expect(grade(exercise.question).correct, exercise.id).toBe(false);
      expect(findSlips(exercise.situation), exercise.id).toEqual([]);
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

  it("builds every sentence from its tiles, and no trap tile is part of the answer", () => {
    for (const exercise of of("build")) {
      const answers = [exercise.answer, ...exercise.alsoAccept];
      for (const answer of answers) expect(gradeBuild(answer, answers), exercise.id).toBe(true);
      for (const trap of exercise.distractors) {
        expect(exercise.answer, exercise.id).not.toContain(trap);
      }
      const inOrder = [...exercise.answer, ...exercise.distractors];
      expect(
        seededShuffle(inOrder, exercise.id).join(" "),
        `${exercise.id} tiles arrive already in order`,
      ).not.toBe(inOrder.join(" "));
    }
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
