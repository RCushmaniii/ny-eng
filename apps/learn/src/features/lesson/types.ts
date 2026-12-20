/**
 * A lesson is one business situation, worked through as short exercises, one per screen.
 *
 * The standing rule for every exercise (Robert, 2026-12-16): it tests English, not the job.
 * A capable manager with weak English must be able to fail it, and a strong English speaker who
 * knows nothing about the business topic must be able to pass it. No finance, no calculations.
 * The right answer to a listening question never repeats the wording of the audio:
 * `lesson.test.ts` enforces that.
 *
 * The rule for every piece of feedback (review of 2026-12-17): it describes what this learner
 * did, from their own answer. A note written in advance may explain the language. It may never
 * say what the learner said or did not say.
 */

export type Skill = "listening" | "speaking" | "vocabulary" | "grammar";

/** A recurring person in the lesson's situation. Fictional. */
export interface CastMember {
  name: string;
  role: string;
  /** Which of the four avatar colourways this person keeps. */
  tone: 1 | 2 | 3 | 4;
}

interface ExerciseBase {
  /** Stable id. Used as the React key and in the mistakes log. */
  id: string;
  skill: Skill;
  /** What this exercise trains, in a few words. Shown above the task. */
  focus: string;
  /** Where this moment sits in the situation, in one short line. */
  scene?: string;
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
  /** Additional teaching point for an expanded explanation. */
  coaching?: string;
  /** Spoken, never shown before the answer. */
  audio: string;
  /** A key of the lesson's cast. */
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
  /** Accept this excerpt or the complete message for a short dictation. */
  excerpt?: string;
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
  /** Words that must be recognized for a pass. */
  watch: readonly string[];
  /** A pronunciation tip. Recognition cannot score it, and the screen says so. */
  note: string;
}

/** Say single words, one at a time. Each is checked on its own. */
export interface SayWordsExercise extends ExerciseBase {
  kind: "say-words";
  words: ReadonlyArray<{
    word: string;
    /** Other spellings recognition returns for the same sound. */
    accept?: readonly string[];
    /** How to say it, shown under the word. */
    tip: string;
  }>;
  note: string;
}

/** A meaning a spoken answer can carry, found by `grade.ts` whatever the wording. */
export type Concept =
  | "uncertain"
  | "time"
  | "reason"
  | "flat-no"
  | "flat-yes"
  | "launch-time"
  | "report-time"
  | "delay";

export interface Detector {
  concept?: Concept;
  /** Extra phrases that also count, for facts specific to this situation. */
  any?: readonly string[];
  /** Words to disregard first. A day named in the question does not answer "when will you know". */
  ignore?: readonly string[];
  /** When the answer carries this meaning, the detector finds nothing: "Yes" is not a hedge. */
  unless?: Concept;
}

/**
 * Answer a spoken question in your own words. Nothing is given to read: the learner composes
 * the answer while speaking. Checked for the meanings it has to carry, however they are worded,
 * and for known Spanish-speaker errors. A meaning the check cannot find is reported as "not
 * found", and the learner can overrule it.
 */
export interface RespondExercise extends ExerciseBase {
  kind: "respond";
  /** The facts the learner needs, in plain words that are not the target phrases. */
  situation: string;
  speaker: string;
  /** Shown and spoken. */
  question: string;
  /** What a complete answer communicates. */
  goals: ReadonlyArray<{
    id: string;
    /** Shown before answering, as an instruction: "Say when you will know". */
    label: string;
    /** Shown when it was found: "You gave a time". */
    achieved: string;
    detect: Detector;
    /** Shown when it was not found: what to add, with an example. */
    missing: string;
  }>;
  /** Things a strong answer leaves out. Finding one is advice, never a fail. */
  avoid: ReadonlyArray<{ id: string; label: string; detect: Detector; advice: string }>;
  /**
   * Wording that undoes the reply, such as a promise word about a date that is still open. `any`
   * lists the risky phrases; `about` lists the subject one of them must share a sentence with.
   * When one is found the feedback quotes it with this advice. Never scored, and never a claim
   * about the rest of the reply.
   */
  risks?: ReadonlyArray<{ any: readonly string[]; about?: readonly string[]; advice: string }>;
  /** The facts of the situation, restated beside the self-check so a reply can be held against them. */
  facts?: string;
  minWords: number;
  /** Lesson phrases worth noticing when the learner uses them. */
  bonus: readonly string[];
  model: string;
  /** About the language of a good answer. Never about what this learner said. */
  note: string;
}

/** Fix a sentence a Spanish speaker tends to produce, aloud or typed. */
export interface SayBetterExercise extends ExerciseBase {
  kind: "say-better";
  flawed: string;
  /** Optional quick repair in place of an open rewrite. One decision per marked span. */
  repair?: readonly { original: string; choices: readonly string[] }[];
  instruction: string;
  /** Every group needs at least one of its phrases in the answer. */
  required: ReadonlyArray<{
    label: string;
    any: readonly string[];
    meaning?: "active-work" | "process-request";
  }>;
  /** Phrases that must not appear: the original errors. */
  banned: readonly string[];
  model: string;
  why: string;
  /** Short explanation in Mexican Spanish (tú), offered after the answer. */
  spanish: string;
}

/** Arrange three to five meaningful chunks. At most six unique choices including distractors. */
export interface BuildExercise extends ExerciseBase {
  kind: "build";
  prompt: string;
  answer: readonly string[];
  alsoAccept: ReadonlyArray<readonly string[]>;
  /** Trap tiles, each with the reason it is wrong here. */
  distractors: ReadonlyArray<{ word: string; why: string }>;
  /** The pattern the sentence exists to practice. Praised by name when its words sit together. */
  target: { words: readonly string[]; label: string };
  why: string;
}

/** Choose the word for each gap. One decision per gap, nothing else to assemble. */
export interface FillExercise extends ExerciseBase {
  kind: "fill";
  prompt: string;
  /** Longer recorded example for optional listening after the decision. */
  spokenExample?: string;
  /** The sentence around the gaps. A gap sits between each pair of neighbours. */
  parts: readonly string[];
  /** One per gap, in order. */
  gaps: ReadonlyArray<{ accept: readonly string[]; why: string }>;
  /** Every accepted word and the traps. A choice can be used in more than one gap. */
  choices: readonly string[];
  note: string;
}

export type Exercise =
  | ListenChooseExercise
  | ListenTypeExercise
  | SayExercise
  | SayWordsExercise
  | RespondExercise
  | SayBetterExercise
  | BuildExercise
  | FillExercise;

export interface Lesson {
  id: string;
  unit: string;
  title: string;
  /** For example "B2 · Upper intermediate". */
  level: string;
  minutes: number;
  /** The situation the whole lesson happens in. */
  scenario: { setting: string; challenge: string };
  /** What the learner practices, shown before starting. */
  goals: readonly string[];
  /** One sentence for the results screen: what the learner has now practiced. */
  recap: string;
  cast: Readonly<Record<string, CastMember>>;
  /** Three lines to use at work tomorrow, shown and playable on the results screen. */
  takeaways: readonly string[];
  /** Phrases the learner should leave with. */
  phrases: ReadonlyArray<{ phrase: string; meaning: string }>;
  exercises: readonly Exercise[];
}

/** One line of feedback about this answer. */
export interface Point {
  /** `good`: done well. `fix`: wrong or missing. `tip`: right, and could be more natural. */
  tone: "good" | "fix" | "tip";
  title: string;
  detail?: string;
  /** The learner's own words this point is about. */
  said?: string;
  /** The natural form of `said`. */
  better?: string;
  /**
   * Present on a "not found" point: the learner says they did express it, in other words.
   * Returns the outcome with that point accepted.
   */
  overrule?: () => Outcome;
}

/** What an exercise reports when the learner commits an answer. */
export interface Outcome {
  skill?: Skill;
  practice?: string;
  topics?: string[];
  selfReview?: boolean;
  audioUnavailable?: boolean;
  firstStatus?: Outcome["status"];
  /** `unchecked`: practiced, but nothing could judge it (no speech recognition, or skipped). */
  status: "correct" | "incorrect" | "unchecked";
  /** Replaces the default headline for this status. */
  headline?: string;
  /** The right answer, shown when the learner was wrong. */
  answer?: string;
  /** True when `answer` is one good version among many, not the only right one. */
  open?: boolean;
  /** What this learner did, point by point. */
  points?: readonly Point[];
  /** The coach's note about the language. Optional: diagnosis can stand on its own. */
  explanation?: string;
  /** Label for `explanation` when it is not an ordinary coach's note. */
  noteLabel?: string;
  /** The audio text, revealed only after answering. */
  transcript?: string;
  /** What the learner typed or chose, shown back when it was wrong. */
  given?: string;
  /** What speech recognition heard, word for word. Shown whatever the result. */
  said?: string;
  /** Known errors found in an open answer, for the mistakes log. */
  slips?: ReadonlyArray<{ id: string; said: string; better: string }>;
  spanish?: string;
}
