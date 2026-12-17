/**
 * Grading for the lesson exercises. Pure functions, no browser APIs.
 *
 * Everything compares normalised text: lower case, no punctuation, contractions expanded.
 * "We should've" and "we should have" are the same answer; "we should of" is not.
 */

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
 * Which words of `target` appear, in order, in `heard`. Longest common subsequence, so an extra
 * or a missing word does not throw off everything after it.
 */
export function matchInOrder(target: readonly string[], heard: readonly string[]): boolean[] {
  const rows = target.length;
  const cols = heard.length;
  const table: number[][] = Array.from({ length: rows + 1 }, () =>
    new Array<number>(cols + 1).fill(0),
  );
  const cell = (r: number, c: number): number => table[r]?.[c] ?? 0;

  for (let r = rows - 1; r >= 0; r -= 1) {
    for (let c = cols - 1; c >= 0; c -= 1) {
      const row = table[r];
      if (row === undefined) continue;
      row[c] =
        target[r] === heard[c] ? cell(r + 1, c + 1) + 1 : Math.max(cell(r + 1, c), cell(r, c + 1));
    }
  }

  const matched = new Array<boolean>(rows).fill(false);
  let r = 0;
  let c = 0;
  while (r < rows && c < cols) {
    if (target[r] === heard[c]) {
      matched[r] = true;
      r += 1;
      c += 1;
    } else if (cell(r + 1, c) >= cell(r, c + 1)) {
      r += 1;
    } else {
      c += 1;
    }
  }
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
  /** Share of the target words that were recognised, 0 to 1. */
  ratio: number;
  words: WordMark[];
  /** Watched words that were not recognised. */
  missedWatch: string[];
  /** The recognition alternative that matched best. */
  heard: string;
}

/**
 * A spoken sentence passes when recognition understood at least 85% of its words, in order,
 * including every watched word. Ordinary words may come from any of the recogniser's guesses.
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
  const first = matchInOrder(target, tokens(alternatives[0] ?? ""));
  const missedWatch = [
    ...new Set(target.filter((token, i) => watched.has(token) && first[i] !== true)),
  ];
  // A watched word that only a lower guess contains is shown as missed, like the verdict.
  best.matched = best.matched.map((ok, i) => ok && !missedWatch.includes(target[i] ?? ""));
  const ratio = target.length === 0 ? 0 : Math.max(best.count, 0) / target.length;
  return {
    pass: ratio >= SPOKEN_PASS_RATIO && missedWatch.length === 0,
    ratio,
    words: markWords(text, best.matched),
    missedWatch,
    // Show the recogniser's first guess: it is the one the watched words were judged on.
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

export interface DictationGrade {
  correct: boolean;
  /** Correct, with one small typo outside the tested words. */
  typo: boolean;
  /** The canonical sentence, marked with what the learner got. */
  words: WordMark[];
}

/**
 * Dictation is exact after normalisation. One typo (a single wrong letter in a word of four or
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

export interface RephraseGrade {
  correct: boolean;
  /** Indexes of the required groups with no phrase present. */
  missing: number[];
  /** Banned phrases the learner used. */
  usedBanned: string[];
  tooShort: boolean;
}

/** A free rephrase passes when it has one phrase from every required group and no banned one. */
export function gradeRephrase(
  text: string,
  required: ReadonlyArray<readonly string[]>,
  banned: readonly string[],
): RephraseGrade {
  const haystack = ` ${normalize(text)} `;
  const has = (phrase: string): boolean => haystack.includes(` ${normalize(phrase)} `);
  const missing = required.flatMap((group, i) => (group.some(has) ? [] : [i]));
  const usedBanned = banned.filter(has);
  const tooShort = tokens(text).length < 3;
  return {
    correct: missing.length === 0 && usedBanned.length === 0 && !tooShort,
    missing,
    usedBanned,
    tooShort,
  };
}

export function gradeBuild(
  chosen: readonly string[],
  answers: ReadonlyArray<readonly string[]>,
): boolean {
  const built = chosen.join(" ");
  return answers.some((answer) => answer.join(" ") === built);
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
