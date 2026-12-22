/** Browser recognition provides a transcript only. Lesson audio uses cached Google recordings. */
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

export function recognitionConstructor(): RecognitionConstructor | null {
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
  /** A fixed prompt can finish early once all segments are final and the target is complete. */
  complete?: (transcript: string) => boolean;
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

  let stopping = false;
  const stop = () => {
    if (settled || canceled || stopping) return;
    stopping = true;
    window.clearTimeout(quiet);
    window.clearTimeout(timer);
    recognition.stop();
  };
  const markReady = (): void => {
    if (ready || settled || canceled) return;
    ready = true;
    // The time limit counts speaking time, not the wait for the microphone.
    timer = window.setTimeout(stop, maxMs);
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
    if (canceled || settled) return;
    markReady();
    const pieces: string[][] = [];
    const running: string[] = [];
    let allFinal = true;
    for (let i = 0; i < event.results.length; i += 1) {
      const result = event.results[i];
      if (result === undefined) continue;
      const best = result[0]?.transcript ?? "";
      if (best.trim()) running.push(best.trim());
      if (!result.isFinal) {
        allFinal = false;
        continue;
      }
      const alternatives: string[] = [];
      for (let k = 0; k < result.length; k += 1) {
        const text = result[k]?.transcript.trim() ?? "";
        if (text !== "") alternatives.push(text);
      }
      if (alternatives.length > 0) pieces.push(alternatives);
    }
    finals = pieces;
    interim = running.join(" ");
    handlers.onInterim(interim);
    // Every new word restarts the pause clock. It only runs once something final has arrived.
    window.clearTimeout(quiet);
    if (stopping || !finals.length) return;
    if (allFinal && handlers.complete?.(interim)) stop();
    else quiet = window.setTimeout(stop, silenceMs);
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
    finish: stop,
    cancel: () => {
      if (canceled || settled) return;
      canceled = true;
      settle(() => {});
      recognition.abort();
    },
  };
}
