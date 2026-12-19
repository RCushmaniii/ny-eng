/**
 * What a finished session amounts to: the numbers on the results screen. Pure functions.
 *
 * Two scores are kept apart on purpose. "First try" is what the learner could do unaided.
 * "After review" adds what they put right when a missed exercise came back. Showing only the
 * first one turns a good session into a discouraging 56%; showing only the second hides what
 * still needs work.
 */

import type { Exercise, Outcome, Skill } from "./types";

export interface Entry {
  skill?: Skill;
  assisted?: boolean;
  topics?: string[];
  selfReview?: boolean;
  flagged?: boolean;
  slipIds?: string[];
  first: Outcome["status"];
  last: Outcome["status"];
  attempts: number;
  /** The right answer, kept for the review list and the mistakes log. */
  answer?: string;
}

export const SKILL_LABEL: Record<Skill, string> = {
  listening: "Listening",
  speaking: "Speaking",
  vocabulary: "Vocabulary",
  grammar: "Grammar",
};

export interface SkillRow {
  skill: Skill;
  total: number;
  right: number;
}

export interface LessonStats {
  /** Exercises that could be judged. A skipped speaking exercise is not one of them. */
  checked: number;
  unchecked: number;
  disputed: number;
  selfReviewed: number;
  reassessed: number;
  reassessedRight: number;
  firstTry: number;
  /** Right the first time, or put right on the second attempt. */
  afterReview: number;
  /** Wrong the first time. */
  missed: Exercise[];
  /** Of those, how many were put right when they came back. */
  corrected: number;
  skills: SkillRow[];
  /** The skill with the best first-try result, when one stands out. */
  strongest: SkillRow | null;
  /** The skill to work on next, with what was missed in it. */
  priority: { row: SkillRow; focuses: string[] } | null;
}

/** A whole-number percentage. Zero when there is nothing to divide by. */
export function percent(part: number, whole: number): number {
  return whole === 0 ? 0 : Math.round((part / whole) * 100);
}

export function lessonStats(
  exercises: readonly Exercise[],
  log: Readonly<Record<string, Entry>>,
): LessonStats {
  const answered = exercises.filter((exercise) => log[exercise.id] !== undefined);
  const eligible = answered.filter((e) => !log[e.id]?.flagged);
  const checked = eligible.filter((e) => !log[e.id]?.assisted && log[e.id]?.first !== "unchecked");
  const selfReviewed = eligible.filter((e) => log[e.id]?.assisted || log[e.id]?.selfReview).length;
  const retries = eligible.filter(
    (e) => log[e.id]?.selfReview && !log[e.id]?.assisted && log[e.id]?.last !== "unchecked",
  );
  const missed = checked.filter((exercise) => log[exercise.id]?.first === "incorrect");
  const firstTry = checked.length - missed.length;
  const corrected = missed.filter((exercise) => log[exercise.id]?.last === "correct").length;

  const skills = (Object.keys(SKILL_LABEL) as Skill[])
    .map((skill) => {
      const items = checked.filter(
        (exercise) => (log[exercise.id]?.skill ?? exercise.skill) === skill,
      );
      return {
        skill,
        total: items.length,
        right: items.filter((exercise) => log[exercise.id]?.first === "correct").length,
      };
    })
    .filter((row) => row.total > 0);

  const share = (row: SkillRow): number => row.right / row.total;
  const byBest = [...skills].sort((a, b) => share(b) - share(a) || b.total - a.total);
  const byWorst = [...skills]
    .filter((row) => row.right < row.total)
    .sort((a, b) => share(a) - share(b) || b.total - b.right - (a.total - a.right));

  const weakest = byWorst[0] ?? null;
  const best = byBest[0];
  // One skill cannot be both the strength and the priority, and a single exercise proves little.
  const strongest =
    best !== undefined && best.total >= 2 && best.right > 0 && best.skill !== weakest?.skill
      ? best
      : null;

  return {
    checked: checked.length,
    unchecked: eligible.length - checked.length - selfReviewed,
    disputed: answered.length - eligible.length,
    selfReviewed: selfReviewed - retries.length,
    reassessed: retries.length,
    reassessedRight: retries.filter((e) => log[e.id]?.last === "correct").length,
    firstTry,
    afterReview: firstTry + corrected,
    missed,
    corrected,
    skills,
    strongest,
    priority:
      weakest === null
        ? null
        : {
            row: weakest,
            focuses: missed
              .filter((exercise) => (log[exercise.id]?.skill ?? exercise.skill) === weakest.skill)
              .map((exercise) => exercise.focus),
          },
  };
}
