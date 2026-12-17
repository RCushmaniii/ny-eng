/**
 * A lesson is a list of short exercises, one per screen.
 *
 * The standing rule for every exercise (Robert, 2026-12-16): it tests English, not the job.
 * A capable manager with weak English must be able to fail it, and a strong English speaker who
 * knows nothing about the business topic must be able to pass it. No finance, no calculations.
 * The right answer to a listening question never repeats the wording of the audio:
 * `lesson.test.ts` enforces that.
 */

export type Skill = "listening" | "speaking" | "vocabulary" | "grammar";

interface ExerciseBase {
  /** Stable id. Used as the React key and in the mistakes list. */
  id: string;
  skill: Skill;
  /** What this exercise trains, in a few words. Shown above the task. */
  focus: string;
}

export interface Option {
  text: string;
  correct: boolean;
  /** One sentence shown after answering: why this option is right or wrong. */
  why: string;
}

/** Hear a line once or more, then choose what it means or how to answer it. */
export interface ListenChooseExercise extends ExerciseBase {
  kind: "listen-choose";
  /** Spoken, never shown before the answer. */
  audio: string;
  speaker: string;
  /** Optional situation the learner needs before listening. */
  context?: string;
  question: string;
  options: readonly Option[];
}

/** Hear a line and type exactly what was said. */
export interface ListenTypeExercise extends ExerciseBase {
  kind: "listen-type";
  audio: string;
  speaker: string;
  /** Other spellings that count as correct, besides `audio`. */
  accept: readonly string[];
  /** Words the exercise exists to test. A typo is never forgiven on these. */
  strict: readonly string[];
  note: string;
}

/** Read a sentence aloud; speech recognition has to understand it. */
export interface SayExercise extends ExerciseBase {
  kind: "say";
  text: string;
  /** Words that must be recognised for a pass. */
  watch: readonly string[];
  note: string;
}

/** Fix a sentence a Spanish speaker tends to produce, aloud or typed. */
export interface SayBetterExercise extends ExerciseBase {
  kind: "say-better";
  flawed: string;
  instruction: string;
  /** Every group needs at least one of its phrases in the answer. */
  required: ReadonlyArray<readonly string[]>;
  /** Phrases that must not appear: the original errors. */
  banned: readonly string[];
  model: string;
  why: string;
  /** Short explanation in Mexican Spanish (tú), offered after the answer. */
  spanish: string;
}

/** Build a sentence from word tiles. Some tiles are traps. */
export interface BuildExercise extends ExerciseBase {
  kind: "build";
  prompt: string;
  answer: readonly string[];
  alsoAccept: ReadonlyArray<readonly string[]>;
  distractors: readonly string[];
  why: string;
}

export type Exercise =
  | ListenChooseExercise
  | ListenTypeExercise
  | SayExercise
  | SayBetterExercise
  | BuildExercise;

export interface Lesson {
  id: string;
  unit: string;
  title: string;
  summary: string;
  minutes: number;
  /** Phrases the learner should leave with. */
  phrases: ReadonlyArray<{ phrase: string; meaning: string }>;
  exercises: readonly Exercise[];
}

/** What an exercise reports when the learner commits an answer. */
export interface Outcome {
  /** `unchecked`: practised, but nothing could judge it (no speech recognition, or skipped). */
  status: "correct" | "incorrect" | "unchecked";
  /** The right answer, shown when the learner was wrong. */
  answer?: string;
  explanation: string;
  /** The audio text, revealed only after answering. */
  transcript?: string;
  /** What the learner said or typed, when worth showing back. */
  given?: string;
  spanish?: string;
}
