/**
 * Grading for the lesson exercises. Pure functions, no browser APIs.
 *
 * Everything compares normalized text: lower case, no punctuation, contractions expanded.
 * "We should've" and "we should have" are the same answer; "we should of" is not.
 */

import type { Concept, Detector, ListenTypeExercise } from "./types";

const CONTRACTIONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bwon't\b/g, "will not"],
  [/\bcan't\b/g, "can not"],
  [/\bcannot\b/g, "can not"],
  [/\blet's\b/g, "let us"],
  [/\b(it|that|there|what|here|he|she|who|where|how)'s\b/g, "$1 is"],
  [/n't\b/g, " not"],
  [/'ll\b/g, " will"],
  [/'ve\b/g, " have"],
  [/'re\b/g, " are"],
  [/'m\b/g, " am"],
  [/'d\b/g, " would"],
  [/'s\b/g, "s"],
];

/** Speech recognition writes small numbers as digits. */
const DIGITS: Readonly<Record<string, string>> = {
  "0": "zero",
  "1": "one",
  "2": "two",
  "3": "three",
  "4": "four",
  "5": "five",
  "6": "six",
  "7": "seven",
  "8": "eight",
  "9": "nine",
  "10": "ten",
  "11": "eleven",
  "12": "twelve",
};

export function normalize(text: string): string {
  let out = text.toLowerCase().replace(/[‘’ʼ]/g, "'");
  for (const [pattern, replacement] of CONTRACTIONS) out = out.replace(pattern, replacement);
  return out
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token !== "")
    .map((token) => DIGITS[token] ?? token)
    .join(" ");
}

export function tokens(text: string): string[] {
  const normalized = normalize(text);
  return normalized === "" ? [] : normalized.split(" ");
}

/**
 * Pairs up the words two sequences share, in order: the longest common subsequence. Each pair is
 * [index in `left`, index in `right`].
 */
export function alignWords(
  left: readonly string[],
  right: readonly string[],
): Array<[number, number]> {
  const rows = left.length;
  const cols = right.length;
  const table: number[][] = Array.from({ length: rows + 1 }, () =>
    new Array<number>(cols + 1).fill(0),
  );
  const cell = (r: number, c: number): number => table[r]?.[c] ?? 0;

  for (let r = rows - 1; r >= 0; r -= 1) {
    for (let c = cols - 1; c >= 0; c -= 1) {
      const row = table[r];
      if (row === undefined) continue;
      row[c] =
        left[r] === right[c] ? cell(r + 1, c + 1) + 1 : Math.max(cell(r + 1, c), cell(r, c + 1));
    }
  }

  const pairs: Array<[number, number]> = [];
  let r = 0;
  let c = 0;
  while (r < rows && c < cols) {
    if (left[r] === right[c]) {
      pairs.push([r, c]);
      r += 1;
      c += 1;
    } else if (cell(r + 1, c) >= cell(r, c + 1)) {
      r += 1;
    } else {
      c += 1;
    }
  }
  return pairs;
}

/**
 * Which words of `target` appear, in order, in `heard`. An extra or a missing word does not
 * throw off everything after it.
 */
export function matchInOrder(target: readonly string[], heard: readonly string[]): boolean[] {
  const matched = new Array<boolean>(target.length).fill(false);
  for (const [index] of alignWords(target, heard)) matched[index] = true;
  return matched;
}

/** One word as printed, and whether the learner produced it. */
export interface WordMark {
  word: string;
  ok: boolean;
}

/** Maps token-level matches back onto the words as printed ("I'll" is two tokens, one word). */
function markWords(text: string, tokenMatched: readonly boolean[]): WordMark[] {
  let index = 0;
  return text
    .split(/\s+/)
    .filter((word) => word !== "")
    .map((word) => {
      const count = tokens(word).length;
      let ok = true;
      for (let k = 0; k < count; k += 1) {
        if (tokenMatched[index + k] !== true) ok = false;
      }
      index += count;
      return { word, ok };
    });
}

export const SPOKEN_PASS_RATIO = 0.85;

export interface SpokenGrade {
  pass: boolean;
  /** Share of the target words that were recognized, 0 to 1. */
  ratio: number;
  words: WordMark[];
  /** Watched words that were not recognized. */
  missedWatch: string[];
  changedNegation: boolean;
  /** The recognition alternative that matched best. */
  heard: string;
}

/**
 * A spoken sentence passes when recognition understood at least 85% of its words, in order,
 * including every watched word. Ordinary words may come from any of the recognizer's guesses.
 * Watched words must be in its first guess: measured 2026-12-16 in Chrome, a voice that said
 * "ship" still got "shipped" as a second guess, so a lower guess proves nothing about an ending. This says a listener would catch the words. It is not a
 * pronunciation score: a transcript cannot say how an ending sounded.
 */
export function gradeSpoken(
  text: string,
  alternatives: readonly string[],
  watch: readonly string[],
): SpokenGrade {
  const target = tokens(text);
  let best: { matched: boolean[]; count: number; heard: string } = {
    matched: new Array<boolean>(target.length).fill(false),
    count: -1,
    heard: alternatives[0] ?? "",
  };
  for (const alternative of alternatives) {
    const matched = matchInOrder(target, tokens(alternative));
    const count = matched.filter(Boolean).length;
    if (count > best.count) best = { matched, count, heard: alternative };
  }

  const watched = new Set(watch.flatMap((word) => tokens(word)));
  const transcript = tokens(alternatives[0] ?? "");
  const first = matchInOrder(target, transcript);
  const negation = (words: string[]) =>
    words.filter((w) => ["no", "not", "never"].includes(w)).join(" ");
  const changedNegation = negation(target) !== negation(transcript);
  const missedWatch = [
    ...new Set(target.filter((token, i) => watched.has(token) && first[i] !== true)),
  ];
  // A watched word that only a lower guess contains is shown as missed, like the verdict.
  best.matched = best.matched.map((ok, i) => ok && !missedWatch.includes(target[i] ?? ""));
  const ratio = target.length === 0 ? 0 : Math.max(best.count, 0) / target.length;
  return {
    pass: !changedNegation && ratio >= SPOKEN_PASS_RATIO && missedWatch.length === 0,
    changedNegation,
    ratio,
    words: markWords(text, best.matched),
    missedWatch,
    // Show the recognizer's first guess: it is the one the watched words were judged on.
    heard: alternatives[0] ?? "",
  };
}

function editDistance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const substitution = (previous[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1);
      current[j] = Math.min((previous[j] ?? 0) + 1, (current[j - 1] ?? 0) + 1, substitution);
    }
    previous = current;
  }
  return previous[b.length] ?? 0;
}

export function gradeMessage(exercise: ListenTypeExercise, typed: string) {
  const full = gradeDictation(exercise.audio, exercise.accept, typed, exercise.strict);
  if (!exercise.excerpt || full.correct) return full;
  // Diagnose only the missing phrase when the learner wrote a short answer.
  const short = gradeDictation(exercise.excerpt, [], typed, exercise.strict);
  return short.correct || tokens(typed).length < tokens(exercise.audio).length / 2 ? short : full;
}

export interface DictationGrade {
  correct: boolean;
  /** Correct, with one small typo outside the tested words. */
  typo: boolean;
  /** The canonical sentence, marked with what the learner got. */
  words: WordMark[];
}

/**
 * Dictation is exact after normalization. One typo (a single wrong letter in a word of four or
 * more letters) is forgiven, unless it falls on a word the exercise is testing.
 */
export function gradeDictation(
  canonical: string,
  accept: readonly string[],
  typed: string,
  strict: readonly string[],
): DictationGrade {
  const given = tokens(typed);
  const strictSet = new Set(strict.flatMap((word) => tokens(word)));
  const words = markWords(canonical, matchInOrder(tokens(canonical), given));

  for (const candidate of [canonical, ...accept]) {
    const target = tokens(candidate);
    if (target.length !== given.length) continue;
    let typos = 0;
    let wrong = false;
    target.forEach((token, i) => {
      const got = given[i] ?? "";
      if (token === got) return;
      const forgivable =
        !strictSet.has(token) && token.length >= 4 && editDistance(token, got) === 1;
      if (forgivable) typos += 1;
      else wrong = true;
    });
    if (!wrong && typos === 0) {
      return { correct: true, typo: false, words: words.map((w) => ({ ...w, ok: true })) };
    }
    if (!wrong && typos === 1) return { correct: true, typo: true, words };
  }
  return { correct: false, typo: false, words };
}

/* ------------------------------------------------------------------ */
/* Quoting the learner                                                 */
/* ------------------------------------------------------------------ */

/**
 * Finds `pattern` in the normalized answer and returns the learner's own words for that span,
 * as they were written or heard. Feedback quotes what was said, never a tidied version of it.
 */
function quoteMatch(text: string, pattern: RegExp, ignore: readonly string[] = []): string | null {
  const words = text.split(/\s+/).filter((word) => word !== "");
  const owner: number[] = [];
  const all: string[] = [];
  words.forEach((word, index) => {
    for (const token of tokens(word)) {
      all.push(token);
      owner.push(index);
    }
  });
  const ignored = new Set(ignore.flatMap((word) => tokens(word)));
  // An ignored word keeps its place, so the words around it do not become neighbours.
  const haystack = all.map((token) => (ignored.has(token) ? "_" : token)).join(" ");
  const match = pattern.exec(haystack);
  if (match === null || match[0].trim() === "") return null;

  const lead = match[0].length - match[0].trimStart().length;
  const start = match.index + lead;
  const end = start + match[0].trim().length;
  const spacesBefore = (index: number): number => haystack.slice(0, index).split(" ").length - 1;
  const from = owner[spacesBefore(start)];
  const to = owner[spacesBefore(end)];
  if (from === undefined || to === undefined) return match[0].trim();
  return words
    .slice(from, to + 1)
    .join(" ")
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

function phrasePattern(phrases: readonly string[]): RegExp | null {
  const parts = phrases
    .map((phrase) => normalize(phrase))
    .filter((phrase) => phrase !== "")
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return parts.length === 0 ? null : new RegExp(`\\b(${parts.join("|")})\\b`);
}

/* ------------------------------------------------------------------ */
/* Meanings an open answer can carry                                   */
/* ------------------------------------------------------------------ */

const DAY = "(monday|tuesday|wednesday|thursday|friday|saturday|sunday)";
const PART = "(morning|afternoon|evening|night)";
const HOUR =
  "(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midday|midnight)";
const COUNT = "(a|an|one|two|three|four|five|six|a few|a couple of|[0-9]+)";

/**
 * Each pattern reads the normalized answer (lower case, contractions expanded, no punctuation).
 * They are deliberately wide: an answer that carries the meaning in its own words must be found.
 * Robert's own answer on 2026-12-17, "it's unknown if we can have it done by then", was reported
 * as "not heard" by a list of nineteen phrases. That is the failure these replace.
 */
// These two conversations need a future commitment, not an isolated day name.
// Keep the verb and the date together so the feedback can quote both.
const updateDay = "(?:tomorrow|thursday)";
const launchTime = updateDay + "(?: afternoon| after lunch| at (?:three|four|five|[345]))?";
const action =
  "(?:know|find out|tell you|confirm|call|update you|let you know|get back to you|have (?:it|them|the results|an answer|the answer)|be sure|be ready|finish|send|deliver|wraps? up|ends?|wait|hold off)";
function commitment(day: string) {
  return new RegExp(
    "\\b(?:" +
      action +
      "(?: (?:it|to you|the report|for sure|with you|by|on|until|till|around|you|then|again)){0,4} " +
      day +
      "|" +
      day +
      " (?:i|we|you) (?:will|should|can) " +
      action +
      ")\\b",
  );
}

const CONCEPTS: Readonly<Record<Concept, RegExp>> = {
  "launch-time": commitment(launchTime),
  "report-time": commitment(updateDay + "(?: morning)?"),
  delay:
    /\b(?:(?:samples?|parts?|shipment|components?|materials?|supplier|delivery|testing) (?:came in|came|got here|showed up|arrived|ran|was|were|is|are) (?:\w+ days? )?(?:late|behind|delayed)|(?:late|delayed) (?:samples?|parts?|delivery|shipment)|(?:supplier|shipping|delivery) delay|(?:only|just) (?:got|received) (?:the )?(?:samples|parts))\b/,
  uncertain: new RegExp(
    "\\b(" +
      [
        "it is (unknown|not known|unclear|uncertain|not certain|not clear|too early|too soon)( (if|whether|to say|to tell))?",
        "(i|we) (still )?(do not|does not|did not|can not) (yet )?know( yet)?",
        "(i|we) will not know until",
        "(nobody|no one) knows",
        "(i|we|you) will (know|find out|have (an|the|a) (answer|result|results)|be able to (confirm|say|tell))",
        "not (yet )?(sure|certain|confirmed|guaranteed|clear|ready|known|final|definite|decided|settled)",
        "not yet",
        "unknown|uncertain|unsure|unclear|no idea|no guarantee",
        "can not (promise|confirm|guarantee|commit|say|tell|be sure|be certain)",
        "(would|should|could|will|do) not (promise|tell|commit|confirm|say|count on|announce)",
        "hold off|too (early|soon)|up in the air|at risk|in doubt",
        "it depends|depend(s|ed|ing)? (on|of|from)",
        "might|maybe|perhaps|possibly|probably|hopefully|monday is (still )?possible",
        "(would|should) not give (them|the customer) the green light",
        "(i|we) (should|expect to) know|can not rule (it|monday) out",
        "may (not|be|have|need|slip|take|still)",
        "unless|as long as|provided (that|the|we|it)|assuming|whether",
        "if (the|we|it|testing|everything|all|they|nothing|there)",
        "still (waiting|testing|pending|open|working|need|needs|have to|running|in|being)",
        "pending|waiting (for|on)|wait (until|for|till)|not before",
        "(have|has|need|needs) to (wait|see|check|confirm|finish)",
        "more confidence|not confident",
        "(once|when|until|after|as soon as) (i|we) (know|have|get|hear|see|finish|are sure)",
        "(once|when|until|after|as soon as) (the )?(tests?|testing|results?)",
      ].join("|") +
      ")\\b",
  ),
  time: new RegExp(
    "\\b(" +
      [
        `((by|on|until|before|after|this|next|late|early) )?${DAY}( ${PART})?( at ${HOUR})?`,
        `((by|until|before|after) )?(tomorrow|tonight|today)( ${PART})?`,
        `(this|tomorrow|in the) ${PART}`,
        `(by|at|before|around|after) ${HOUR}( (o clock|am|pm|a m|p m))?`,
        "(by |at |before )?(the )?(end|close) of (the |this |next )?(day|week|business|month)",
        "eod|first thing|next week|later today",
        `(in|within) ${COUNT} (minutes?|hours?|days?|weeks?)`,
        "(by|before|at) [0-9]+( [0-9]+)?( (am|pm|a m|p m))?",
      ].join("|") +
      ")\\b",
  ),
  reason: new RegExp(
    "\\b(" +
      [
        "because|since|due to|as a result|the reason|caused by|thanks to|on account of",
        "so (we|i|the|it|you)",
        "(supplier|vendor|parts|data|numbers|figures|shipment|delivery) (was|were|came|arrived|got|is|are|has|have|did|sent)",
        "(late|delayed) (parts|data|delivery|shipment|from)",
        "waiting (on|for)|did not (get|receive|send|have|arrive)",
        "(sent|got|gave) (us|me) (the|our)",
        "(arrived|came|sent|delivered|got here) late",
        "late (from|by) the",
      ].join("|") +
      ")\\b",
  ),
  "flat-no": new RegExp(
    "^((well|um|uh|so|oh|ok|okay|unfortunately|sorry|honestly|actually|look|hmm|hi|hey) )*" +
      "(no|nope)\\b(?! (problem|worries|doubt|later than|more than|sooner than|earlier than|rush))" +
      "|\\b(the answer is no|no (you|we|i) can not)\\b",
  ),
  "flat-yes": new RegExp(
    "^((well|um|uh|so|oh|ok|okay|hmm|hi|hey) )*" +
      "(yes|yeah|yep|sure|of course|absolutely|definitely|go ahead|no problem)\\b",
  ),
};

/** The learner's words that carry the meaning, or null when it was not found. */
export function detect(text: string, detector: Detector): string | null {
  const ignore = detector.ignore ?? [];
  const message = normalize(text);
  const negative =
    /\b(?:not|never|no way to) (?:(?:be|able|to|really|possibly|yet) ){0,3}(?:know|ready|finish|have|send|confirm|update|tell|call|get back|find out|deliver)\b(?! until)(?: (?:the|it|results|report|you|them|ready|by|on|to|for sure)){0,4} (?:tomorrow|thursday)\b/;
  if (detector.concept === "launch-time" || detector.concept === "report-time") {
    if (
      /\b(?:not|never) (?:going to )?(?:get|give) (?:you |the |an )?(?:answer|results?|update) (?:by )?(?:tomorrow|thursday)\b/.test(
        message,
      )
    )
      return null;
    if (negative.test(message) || /\b(?:not (?:by )?|after )(tomorrow|thursday)\b/.test(message))
      return null;
    if (
      detector.concept === "launch-time" &&
      /\b(?:thursday|tomorrow) (?:afternoon|after lunch)\b/.test(message)
    ) {
      const linked = quoteMatch(
        text,
        /\b(?:i|we) (?:will|can) (?:get back to you|call you|let you know|update you|follow up|confirm) then\b/,
      );
      if (linked) return linked;
    }
    const wrongPart = detector.concept === "launch-time" ? "morning" : "afternoon";
    if (new RegExp("\\b(tomorrow|thursday) " + wrongPart + "\\b").test(message)) return null;
  }
  if (
    detector.concept === "uncertain" &&
    (/\bmonday is (?:definitely )?(?:confirmed|guaranteed|a sure thing|certain)\b/.test(message) ||
      /\b(?:do not (?:wait|hold off)|(?:go ahead and |you can )tell (?:them|the customer) (?:that )?(?:we (?:will |are )?launch(?:ing)? (?:on )?)?monday)\b/.test(
        message,
      ))
  )
    return null;
  if (detector.unless !== undefined && CONCEPTS[detector.unless].test(message)) return null;
  if (detector.concept !== undefined) {
    const quote = quoteMatch(text, CONCEPTS[detector.concept], ignore);
    if (quote !== null) return quote;
  }
  const extra = phrasePattern(detector.any ?? []);
  return extra === null ? null : quoteMatch(text, extra, ignore);
}

/* ------------------------------------------------------------------ */
/* Wording that undoes an open reply                                   */
/* ------------------------------------------------------------------ */

export interface ReplyRisk {
  /** The learner's own words. */
  said: string;
  advice: string;
}

/**
 * A word that takes back, limits or postpones a statement. "I can't guarantee Monday", "before we
 * promise anything" and "I'll know for sure whether Monday works" are the opposite of a promise,
 * so a sentence containing one of these is left alone.
 */
const TAKES_BACK =
  /\b(?:not|never|no|nobody|nothing|without|before|until|unless|if|once|whether|hardly|too early|too soon|hold off|rather than|instead of|afraid|wish|hope|hoping|hopefully|depends?|might|may|maybe|probably|possibly)\b/;

/**
 * Finds wording that works against the point of an open reply, such as "guaranteed" about a date
 * that is still open. It quotes what the learner wrote and never scores it. The check is narrow on
 * purpose: the risky word must be in a sentence about the named subject, with nothing in that
 * sentence taking it back. A reply it says nothing about may still be risky.
 */
export function findRisks(
  text: string,
  risks: ReadonlyArray<{ any: readonly string[]; about?: readonly string[]; advice: string }>,
): ReplyRisk[] {
  const found: ReplyRisk[] = [];
  const sentences = text.split(/(?<=[.!?;])\s+|\n+/).filter((part) => part.trim() !== "");
  for (const risk of risks) {
    const pattern = phrasePattern(risk.any);
    const subject = phrasePattern(risk.about ?? []);
    if (pattern === null) continue;
    for (const sentence of sentences) {
      const plain = normalize(sentence);
      if (!pattern.test(plain) || TAKES_BACK.test(plain)) continue;
      if (subject !== null && !subject.test(plain)) continue;
      const said = quoteMatch(sentence, pattern);
      if (said === null) continue;
      found.push({ said, advice: risk.advice });
      break;
    }
  }
  return found;
}

/* ------------------------------------------------------------------ */
/* Say it better                                                       */
/* ------------------------------------------------------------------ */

export interface RephraseGrade {
  correct: boolean;
  /** Indexes of the required groups with no phrase present. */
  missing: number[];
  /** Banned phrases the learner used. */
  usedBanned: string[];
  meaningIssue?: string;
  tooShort: boolean;
}

/** A free rephrase passes when it has one phrase from every required group and no banned one. */
export function gradeRephrase(
  text: string,
  required: ReadonlyArray<{ any: readonly string[]; meaning?: "active-work" | "process-request" }>,
  banned: readonly string[],
): RephraseGrade {
  const haystack = ` ${normalize(text)} `;
  const has = (phrase: string): boolean => haystack.includes(` ${normalize(phrase)} `);
  const missing = required.flatMap((group, i) => (group.any.some(has) ? [] : [i]));
  const usedBanned = banned.filter(has);
  const message = haystack.trim();
  const tooShort = tokens(text).length < 3;
  let meaningIssue: string | undefined;
  // Check what the matched phrase commits to before awarding credit for its wording.
  if (required.some((group) => group.meaning === "active-work")) {
    if (
      /\b(?:not|never|no longer) (?!only\b)(?:\w+ ){0,3}(?:working|developing|building|updating|at work)\b/.test(
        message,
      )
    )
      meaningIssue = "Say that work is underway now. Check the negative wording.";
    else if (/\b(?:working on|at work on)(?: right now| now)?$/.test(message) && !has("what"))
      meaningIssue = "Name what the team is working on.";
  }
  if (
    required.some((group) => group.meaning === "process-request") &&
    /\b(?:walk|talk|take) me through(?: please)?$|\bshow me how$/.test(message)
  )
    meaningIssue = "Tell Marco what you want him to explain.";
  return {
    correct: missing.length === 0 && !usedBanned.length && !tooShort && !meaningIssue,
    meaningIssue,
    missing,
    usedBanned,
    tooShort,
  };
}

/* ------------------------------------------------------------------ */
/* Single words                                                        */
/* ------------------------------------------------------------------ */

export interface WordGrade {
  pass: boolean;
  /** Recognition's first guess, as returned. */
  heard: string;
}

/**
 * A single word passes when recognition's first guess is that word and nothing else.
 *
 * Lower guesses do not count: they are where the recognizer lists what it decided against, and
 * for a pair such as launch and lunch that list holds both. Extra words do not count either:
 * measured 2026-12-17 in Chrome, "eschedule" (the vowel Spanish speakers add before s) came back
 * as "a schedule" and "the schedule", so the extra word is the mispronunciation showing.
 *
 * What this cannot do: recognition repairs many mispronunciations before returning them. In the
 * same measurement "postpone-ed" came back as "postponed" and "come-for-table" as
 * "comfortable". A pass means "understood", never "pronounced well".
 */
export function gradeWord(
  word: string,
  accept: readonly string[],
  alternatives: readonly string[],
): WordGrade {
  const heard = alternatives[0] ?? "";
  // "dead line" for "deadline" is the same sound, split differently.
  const said = tokens(heard).join("");
  const pass =
    said !== "" && [word, ...accept].some((candidate) => tokens(candidate).join("") === said);
  return { pass, heard };
}

/* ------------------------------------------------------------------ */
/* Known errors, and phrasing that could be more natural               */
/* ------------------------------------------------------------------ */

/** An error Spanish speakers carry into English, and the natural form. */
export interface Slip {
  /** The learner's own words. */
  said: string;
  better: string;
  /** Stable name for the mistakes log. */
  id: string;
}

export const SLIPS: ReadonlyArray<readonly [id: string, pattern: RegExp, better: string]> = [
  ["explain-me", /\bexplain (me|us)\b/, "explain it to me, or walk me through it"],

  ["depend-of", /\bdepend(s|ed|ing)? (of|from)\b/, "depends on"],
  ["am-agree", /\b(am|are|is|was|were) (not )?agree\b/, "I agree, I don’t agree (no “am”)"],
  ["people-is", /\bpeople (is|was|has)\b/, "people are, people were, people have"],
  ["in-this-moment", /\bin this moment\b/, "at the moment, or right now"],
  [
    "the-last-week",
    /\bthe (last|next) (week|month|year) (i|we|you|they|he|she|it)\b/,
    "last week, next week (no “the”)",
  ],
  ["make-a-question", /\bmake (a|one|some|any) questions?\b/, "ask a question"],
  ["said-me", /\b(said|told to|say) (me|us|him|her|them)\b/, "told me"],
  [
    "more-late",
    /\bmore (late|early|easy|fast|big|cheap|soon)\b/,
    "later, earlier, easier, faster, bigger, cheaper, sooner",
  ],
  ["will-can", /\bwill can\b/, "will be able to"],
  [
    "since-two-days",
    /\bsince (one|two|three|four|five|six|seven|eight|nine|ten|a few|some|many) (minutes|hours|days|weeks|months|years)\b/,
    "for two days (“since” needs a starting point)",
  ],
  [
    "uncountables",
    /\b(an advice|advices|informations|an information|a feedback|feedbacks)\b/,
    "advice, information, feedback (no “a”, no plural)",
  ],
  ["assist-to", /\bassist(ed|ing)? to\b/, "attend (a meeting)"],
  [
    "for-finish",
    /\bfor (finish|send|confirm|solve|know|see|do|make)\b/,
    "to finish, to send (purpose takes “to”)",
  ],
];

/** Finds known Spanish-speaker errors in a spoken or typed answer. */
export function findSlips(text: string): Slip[] {
  const found: Slip[] = [];
  for (const [id, pattern, better] of SLIPS) {
    const said = quoteMatch(text, pattern);
    if (said !== null) found.push({ id, said, better });
  }
  return found;
}

/** Correct English that a colleague would say more simply. Advice, never an error. */
export interface Upgrade {
  said: string;
  better: string;
  why: string;
}

const UPGRADES: ReadonlyArray<readonly [pattern: RegExp, better: string, why: string]> = [
  [
    /\b((i|we) )?(will|shall|would|am going to|are going to|can|could) inform (you|him|her|them|the \w+)\b/,
    "I’ll let you know, or I’ll get back to you",
    "“Inform” is fine in formal speech. “I’ll let you know” sounds more conversational here.",
  ],
  [
    /\bit is (unknown|not known|uncertain|unclear|not certain|not clear) (if|whether)\b/,
    "we don’t know yet whether…",
    "Put a person in the sentence. “We don’t know yet” sounds like someone is working on it.",
  ],
  [
    /\b(as soon as possible|asap)\b/,
    "a real time: “by three”, “by Thursday afternoon”",
    "“As soon as possible” gives the other person nothing to plan around.",
  ],
  [
    /\b((i|we) will try (to|my best|our best)|do (my|our) best)\b/,
    "say what you can commit to, and when",
    "“I’ll try” tells the listener to expect a no. Commit to the part you control.",
  ],
];

export function findUpgrades(text: string): Upgrade[] {
  const found: Upgrade[] = [];
  for (const [pattern, better, why] of UPGRADES) {
    const said = quoteMatch(text, pattern);
    if (said !== null) found.push({ said, better, why });
  }
  return found;
}

/* ------------------------------------------------------------------ */
/* Open answers                                                        */
/* ------------------------------------------------------------------ */

export interface ResponseGrade {
  /** Words in the answer. */
  words: number;
  tooShort: boolean;
  /** One per goal, in order. `quote` is the learner's own words when the goal was found. */
  goals: Array<{ id: string; ok: boolean; quote?: string }>;
  /** Things a strong answer leaves out, that this one contains. */
  avoid: Array<{ id: string; quote: string }>;
  slips: Slip[];
  upgrades: Upgrade[];
  /** Bonus phrases the learner used. */
  used: string[];
}

export function gradeResponse(
  text: string,
  goals: ReadonlyArray<{ id: string; detect: Detector }>,
  avoid: ReadonlyArray<{ id: string; detect: Detector }>,
  minWords: number,
  bonus: readonly string[] = [],
): ResponseGrade {
  const haystack = ` ${normalize(text)} `;
  const has = (phrase: string): boolean => haystack.includes(` ${normalize(phrase)} `);
  const words = tokens(text).length;
  return {
    words,
    tooShort: words < minWords,
    goals: goals.map((goal) => {
      const quote = detect(text, goal.detect);
      return quote === null ? { id: goal.id, ok: false } : { id: goal.id, ok: true, quote };
    }),
    avoid: avoid.flatMap((item) => {
      const quote = detect(text, item.detect);
      return quote === null ? [] : [{ id: item.id, quote }];
    }),
    slips: findSlips(text),
    upgrades: findUpgrades(text),
    used: bonus.filter(has),
  };
}

/**
 * `strong`: every goal, nothing to improve. `good`: every goal, with advice.
 * `language`: the message is complete and the English has a known error.
 * `incomplete`: a goal is missing. `short`: too little to judge.
 * `accepted` holds goals the learner says they expressed in words the check did not find.
 */
export type ResponseVerdict = "strong" | "good" | "language" | "incomplete" | "short";

export function responseVerdict(
  grade: ResponseGrade,
  accepted: ReadonlySet<string> = new Set(),
): ResponseVerdict {
  if (grade.tooShort) return "short";
  if (grade.goals.some((goal) => !goal.ok && !accepted.has(goal.id))) return "incomplete";
  if (grade.slips.length > 0) return "language";
  return grade.avoid.length > 0 || grade.upgrades.length > 0 ? "good" : "strong";
}

/* ------------------------------------------------------------------ */
/* Word tiles and gaps                                                 */
/* ------------------------------------------------------------------ */

export function gradeBuild(
  chosen: readonly string[],
  answers: ReadonlyArray<readonly string[]>,
): boolean {
  const built = chosen.join(" ");
  return answers.some((answer) => answer.join(" ") === built);
}

/** A stretch of the learner's sentence that differs from the right one. */
export interface BuildDifference {
  yours: string[];
  correct: string[];
}

export interface BuildDiagnosis {
  correct: boolean;
  /** The accepted sentence nearest to what was built. */
  closest: readonly string[];
  /** The pattern the exercise practices appears, with its words together. */
  targetOk: boolean;
  /** Where the sentence went wrong, left to right. Empty when it is correct. */
  differences: BuildDifference[];
}

function containsRun(words: readonly string[], run: readonly string[]): boolean {
  if (run.length === 0) return false;
  for (let start = 0; start + run.length <= words.length; start += 1) {
    if (run.every((word, offset) => words[start + offset] === word)) return true;
  }
  return false;
}

/**
 * Says what is wrong with a built sentence, not only that it is wrong. Robert built "Whether
 * launch we go on Monday depends on how the tests goes" on 2026-12-17 and was told about
 * "depends on", the one part he had right. This finds the two places that differ.
 */
export function diagnoseBuild(
  chosen: readonly string[],
  answers: ReadonlyArray<readonly string[]>,
  target: readonly string[],
): BuildDiagnosis {
  const targetOk = containsRun(tokens(chosen.join(" ")), tokens(target.join(" ")));
  if (gradeBuild(chosen, answers)) {
    return { correct: true, closest: chosen, targetOk, differences: [] };
  }

  let closest = answers[0] ?? [];
  let pairs: Array<[number, number]> = [];
  for (const answer of answers) {
    const found = alignWords(chosen, answer);
    if (found.length > pairs.length || pairs.length === 0) {
      closest = answer;
      pairs = found;
    }
  }

  // Walk both sentences between the words they share. What sits in each gap is a difference.
  type Segment = { shared: string } | BuildDifference;
  const segments: Segment[] = [];
  let a = 0;
  let b = 0;
  for (const [nextA, nextB] of [...pairs, [chosen.length, closest.length] as [number, number]]) {
    const yours = chosen.slice(a, nextA);
    const correct = closest.slice(b, nextB);
    if (yours.length > 0 || correct.length > 0) segments.push({ yours, correct });
    const shared = chosen[nextA];
    if (shared !== undefined) segments.push({ shared });
    a = nextA + 1;
    b = nextB + 1;
  }

  // Two differences with one shared word between them are a single mistake: "launch [we] go"
  // against "[we] launch" is one word-order slip, not two.
  const differences: BuildDifference[] = [];
  segments.forEach((segment, index) => {
    if ("shared" in segment) return;
    const bridge = segments[index - 1];
    const before = segments[index - 2];
    const last = differences[differences.length - 1];
    if (
      last !== undefined &&
      bridge !== undefined &&
      "shared" in bridge &&
      before !== undefined &&
      !("shared" in before)
    ) {
      last.yours.push(bridge.shared, ...segment.yours);
      last.correct.push(bridge.shared, ...segment.correct);
    } else {
      differences.push({ yours: [...segment.yours], correct: [...segment.correct] });
    }
  });
  return { correct: false, closest, targetOk, differences };
}

/** One result per gap: true when the chosen word is accepted there. */
export function gradeFill(
  chosen: ReadonlyArray<string | null>,
  gaps: ReadonlyArray<{ accept: readonly string[] }>,
): boolean[] {
  return gaps.map((gap, index) => {
    const word = chosen[index];
    return word !== null && word !== undefined && gap.accept.includes(word);
  });
}

/** Deterministic shuffle, so a tile bank is stable across renders and in tests. */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  let state = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    state = Math.imul(state ^ seed.charCodeAt(i), 16777619);
  }
  const next = (): number => {
    state = Math.imul(state ^ (state >>> 15), 2246822507);
    state = Math.imul(state ^ (state >>> 13), 3266489909);
    state ^= state >>> 16;
    return (state >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    const a = out[i];
    const b = out[j];
    if (a === undefined || b === undefined) continue;
    out[i] = b;
    out[j] = a;
  }
  return out;
}
