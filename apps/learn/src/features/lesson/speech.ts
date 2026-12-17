/**
 * The two speech engines the lesson uses, both behind small functions so they can be replaced.
 *
 * Listening: the browser's own speech synthesis reads each line. It costs nothing and needs no
 * service. Production audio should be recorded or pre-rendered once per line; `speak` is the
 * only place that would change.
 *
 * Speaking: the browser's own speech recognition (the Web Speech API). In Chrome and Edge the
 * audio is sent to the browser vendor's speech service to be recognized; Safari uses Apple's.
 * Firefox has none, so every speaking exercise also works without it. This app never stores or
 * uploads the audio itself, and never receives it: it only gets the recognized text back.
 */

/* ---------- Listening ---------- */

export function canSpeak(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/** Natural-sounding US English voices, best first. The first one installed wins. */
const PREFERRED_VOICES = [
  /natural.*(united states|en-us)/i,
  /google us english/i,
  /samantha/i,
  /\b(aria|jenny|guy|ava|andrew)\b/i,
];

/** The installed voices. Chrome loads them late, so wait briefly for the first list. */
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const synth = window.speechSynthesis;
  const now = synth.getVoices();
  if (now.length > 0) return Promise.resolve(now);
  return new Promise((resolve) => {
    const done = (): void => {
      window.clearTimeout(timer);
      synth.removeEventListener("voiceschanged", done);
      resolve(synth.getVoices());
    };
    const timer = window.setTimeout(done, 1200);
    synth.addEventListener("voiceschanged", done);
  });
}

function pickVoice(all: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const voices = all.filter((voice) => voice.lang.startsWith("en"));
  for (const pattern of PREFERRED_VOICES) {
    const match = voices.find((voice) => pattern.test(voice.name));
    if (match !== undefined) return match;
  }
  return voices.find((voice) => voice.lang === "en-US") ?? voices[0] ?? null;
}

export const SLOW_RATE = 0.7;

/**
 * Reads `text` aloud. Resolves when it ends. Rejects when the browser cannot speak it, which
 * includes having no English voice installed: the caller then shows the line as text.
 */
export async function speak(text: string, rate = 1): Promise<void> {
  if (!canSpeak()) throw new Error("Speech synthesis is not available in this browser.");
  const synth = window.speechSynthesis;
  const voice = pickVoice(await loadVoices());
  if (voice === null) throw new Error("No English voice is installed in this browser.");

  return new Promise((resolve, reject) => {
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.voice = voice;
    utterance.onend = () => resolve();
    utterance.onerror = (event) => {
      // `cancel()` ends the previous line with an "interrupted" or "canceled" error. That is us.
      if (event.error === "interrupted" || event.error === "canceled") resolve();
      else reject(new Error(`Speech synthesis failed: ${event.error}`));
    };
    synth.speak(utterance);
  });
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel();
}

/* ---------- Speaking ---------- */

// The Web Speech API recognition types are not in TypeScript's DOM library.
interface RecognitionAlternative {
  transcript: string;
}
interface RecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: RecognitionAlternative | undefined;
}
interface RecognitionEventLike {
  resultIndex: number;
  results: { length: number; [index: number]: RecognitionResultLike | undefined };
}
interface RecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionEventLike) => void) | null;
  onaudiostart: (() => void) | null;
  onsoundstart: (() => void) | null;
  onspeechstart: (() => void) | null;
  onsoundend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}
type RecognitionConstructor = new () => RecognitionLike;

function recognitionConstructor(): RecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const scope = window as unknown as {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition ?? null;
}

export function canRecognize(): boolean {
  return recognitionConstructor() !== null;
}

export type RecognitionProblem =
  | "unsupported"
  | "not-allowed"
  | "no-speech"
  | "no-microphone"
  | "unreachable"
  | "unknown";

export function describeProblem(problem: RecognitionProblem): string {
  switch (problem) {
    case "unsupported":
      return "This browser has no speech recognition. Chrome, Edge and Safari do.";
    case "not-allowed":
      return "The microphone is blocked for this site. Allow it in the browser’s site settings, then try again.";
    case "no-speech":
      return "Nothing was heard. Check the microphone and try again.";
    case "no-microphone":
      return "No microphone was found on this device.";
    case "unreachable":
      return "The browser could not reach its speech service. Check the connection and try again.";
    case "unknown":
      return "Speech recognition stopped unexpectedly. Try again.";
  }
}

function toProblem(code: string): RecognitionProblem | null {
  switch (code) {
    case "aborted":
      return null; // We stopped it ourselves.
    case "not-allowed":
    case "service-not-allowed":
      return "not-allowed";
    case "no-speech":
      return "no-speech";
    case "audio-capture":
      return "no-microphone";
    case "network":
      return "unreachable";
    default:
      return "unknown";
  }
}

export interface RecognitionHandlers {
  /**
   * The microphone is open and audio is being captured. Anything said before this is lost, so
   * the interface must not invite speech until it fires. `waitedMs` is the time since `start`.
   */
  onReady(waitedMs: number): void;
  /** Sound is reaching the microphone, or has stopped. Drives the level indicator. */
  onSound?(active: boolean): void;
  /** Text so far, while the learner is still speaking. */
  onInterim(text: string): void;
  /** Final text, best guess first. Called at most once, and never with an empty list. */
  onHeard(alternatives: string[]): void;
  onProblem(problem: RecognitionProblem): void;
}

export interface ActiveRecognition {
  /** Stop listening and deliver what was heard so far. */
  finish(): void;
  /** Stop listening and deliver nothing. */
  cancel(): void;
}

export interface ListenOptions {
  /** Longest a single spoken answer may run before we stop listening. */
  maxMs?: number;
  /**
   * How long a pause ends the answer. Without continuous mode Chrome stops at the first comma:
   * measured 2026-12-16, a two-clause sentence came back cut after its first clause.
   */
  silenceMs?: number;
}

/** A sentence read from the screen. */
export const READ_ALOUD: Required<ListenOptions> = { maxMs: 25_000, silenceMs: 1_800 };
/** A single word: short, and nothing follows it. */
export const ONE_WORD: Required<ListenOptions> = { maxMs: 12_000, silenceMs: 1_200 };
/** An answer the learner composes while speaking: allow thinking pauses. */
export const FREE_ANSWER: Required<ListenOptions> = { maxMs: 45_000, silenceMs: 3_500 };

/**
 * Listens for one spoken answer. `onReady` fires when the microphone is really capturing. Then
 * exactly one of `onHeard` or `onProblem` is called, unless the caller cancels. The microphone is
 * released when recognition ends, which the browser handles.
 *
 * Measured 2026-12-17 in Chrome 159: the `start` event fires 1 ms after `start()`, before any
 * audio exists, and `audiostart` about 0.1 to 0.2 s later with a test microphone. A real one, a
 * Bluetooth headset above all, can take seconds, and the first use also waits for the permission
 * question. So `audiostart` is the only honest "speak now" signal.
 */
export function listenOnce(
  handlers: RecognitionHandlers,
  options: ListenOptions = READ_ALOUD,
): ActiveRecognition {
  const maxMs = options.maxMs ?? READ_ALOUD.maxMs;
  const silenceMs = options.silenceMs ?? READ_ALOUD.silenceMs;
  const Recognition = recognitionConstructor();
  if (Recognition === null) {
    handlers.onProblem("unsupported");
    return { finish: () => undefined, cancel: () => undefined };
  }

  const recognition = new Recognition();
  recognition.lang = "en-US";
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;

  let settled = false;
  let canceled = false;
  let ready = false;
  let finals: string[][] = [];
  let interim = "";

  const startedAt = performance.now();
  let timer: number | undefined;
  let quiet: number | undefined;

  const markReady = (): void => {
    if (ready || settled || canceled) return;
    ready = true;
    // The time limit counts speaking time, not the wait for the microphone.
    timer = window.setTimeout(() => recognition.stop(), maxMs);
    handlers.onReady(Math.round(performance.now() - startedAt));
  };
  recognition.onaudiostart = markReady;
  // A browser that skips `audiostart` still reports sound, speech or a result.
  recognition.onsoundstart = () => {
    markReady();
    if (!settled && !canceled) handlers.onSound?.(true);
  };
  recognition.onsoundend = () => {
    if (!settled && !canceled) handlers.onSound?.(false);
  };
  recognition.onspeechstart = markReady;

  const settle = (deliver: () => void): void => {
    if (settled) return;
    settled = true;
    window.clearTimeout(timer);
    window.clearTimeout(quiet);
    if (!canceled) deliver();
  };

  recognition.onresult = (event) => {
    markReady();
    const pieces: string[][] = [];
    let running = "";
    for (let i = 0; i < event.results.length; i += 1) {
      const result = event.results[i];
      if (result === undefined) continue;
      const best = result[0]?.transcript ?? "";
      running += best;
      if (!result.isFinal) continue;
      const alternatives: string[] = [];
      for (let k = 0; k < result.length; k += 1) {
        const text = result[k]?.transcript.trim() ?? "";
        if (text !== "") alternatives.push(text);
      }
      if (alternatives.length > 0) pieces.push(alternatives);
    }
    finals = pieces;
    interim = running.trim();
    handlers.onInterim(interim);
    // Every new word restarts the pause clock. It only runs once something final has arrived.
    window.clearTimeout(quiet);
    if (finals.length > 0) quiet = window.setTimeout(() => recognition.stop(), silenceMs);
  };

  recognition.onerror = (event) => {
    const problem = toProblem(event.error);
    if (problem === null) return;
    settle(() => handlers.onProblem(problem));
  };

  recognition.onend = () => {
    settle(() => {
      if (finals.length === 0) {
        // Some browsers end without marking the last result final.
        if (interim !== "") handlers.onHeard([interim]);
        else handlers.onProblem("no-speech");
        return;
      }
      // Continuous mode returns one segment per phrase. Join the best guesses; a single segment
      // keeps its alternatives.
      const first = finals[0] ?? [];
      const joined = finals.map((segment) => segment[0] ?? "").join(" ");
      handlers.onHeard(finals.length === 1 ? first : [joined]);
    });
  };

  try {
    recognition.start();
  } catch {
    // `start()` throws if a previous session is still closing. Report it; the learner retries.
    settle(() => handlers.onProblem("unknown"));
  }

  return {
    finish: () => recognition.stop(),
    cancel: () => {
      canceled = true;
      recognition.abort();
    },
  };
}
