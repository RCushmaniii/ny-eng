import { Fragment, useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import {
  diagnoseBuild,
  gradeDictation,
  gradeFill,
  gradeRephrase,
  gradeResponse,
  gradeSpoken,
  gradeWord,
  responseVerdict,
  seededShuffle,
  type ResponseGrade,
  type ResponseVerdict,
  type SpokenGrade,
  type WordMark,
} from "./grade";
import {
  canRecognize,
  canSpeak,
  describeProblem,
  FREE_ANSWER,
  listenOnce,
  ONE_WORD,
  READ_ALOUD,
  SLOW_RATE,
  speak,
  stopSpeaking,
  type ActiveRecognition,
  type ListenOptions,
  type RecognitionProblem,
} from "./speech";
import type {
  BuildExercise,
  CastMember,
  Exercise,
  FillExercise,
  ListenChooseExercise,
  ListenTypeExercise,
  Outcome,
  Point,
  RespondExercise,
  SayBetterExercise,
  SayExercise,
  SayWordsExercise,
} from "./types";

interface ViewProps<T extends Exercise> {
  exercise: T;
  /** True once an answer is committed: inputs freeze and the feedback panel takes over. */
  locked: boolean;
  /** The people of the lesson, by the key an exercise names as its speaker. */
  cast: Readonly<Record<string, CastMember>>;
  onSubmit(outcome: Outcome): void;
}

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
      <path d="M8 5v14l11-7z" fill="currentColor" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}

/* ---------- People ---------- */

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Avatar({ member }: { member: CastMember }) {
  return (
    <span className={`avatar avatar--${member.tone}`} aria-hidden="true">
      {initials(member.name)}
    </span>
  );
}

function Person({ member }: { member: CastMember }) {
  return (
    <p className="person">
      <Avatar member={member} />
      <span className="person__text">
        <span className="person__name">{member.name}</span>
        <span className="person__role">{member.role}</span>
      </span>
    </p>
  );
}

/* ---------- Audio clip ---------- */

export function Clip({
  text,
  speaker,
  label = "Play",
  compact = false,
}: {
  text: string;
  speaker?: CastMember | undefined;
  label?: string;
  /** One small button, for a list of lines to replay. */
  compact?: boolean;
}) {
  const [state, setState] = useState<"idle" | "playing" | "failed">(canSpeak() ? "idle" : "failed");
  const playId = useRef(0);

  useEffect(() => stopSpeaking, []);

  const play = (rate: number): void => {
    playId.current += 1;
    const mine = playId.current;
    setState("playing");
    speak(text, rate).then(
      () => {
        if (playId.current === mine) setState("idle");
      },
      () => {
        if (playId.current === mine) setState("failed");
      },
    );
  };

  if (compact) {
    if (state === "failed") return null;
    return (
      <button type="button" className="btn btn--quiet clip__mini" onClick={() => play(1)}>
        <PlayIcon />
        <span className="visually-hidden">
          {state === "playing" ? "Playing" : "Hear"}: {text}
        </span>
      </button>
    );
  }

  if (state === "failed") {
    return (
      <div className="notice notice--retry">
        <p>Audio is not available in this browser, so here is the line to read instead.</p>
        <p className="clip__fallback">“{text}”</p>
      </div>
    );
  }

  return (
    <div className="clip">
      {speaker !== undefined && <Person member={speaker} />}
      <div className="clip__controls">
        <button type="button" className="clip__play" onClick={() => play(1)}>
          <PlayIcon />
          <span>{state === "playing" ? "Playing…" : label}</span>
        </button>
        <button type="button" className="btn btn--quiet" onClick={() => play(SLOW_RATE)}>
          Slower
        </button>
      </div>
    </div>
  );
}

/* ---------- Listen and choose ---------- */

export function ListenChoose({
  exercise,
  locked,
  cast,
  onSubmit,
}: ViewProps<ListenChooseExercise>) {
  const name = useId();
  const [chosen, setChosen] = useState<number | null>(null);

  const submit = (event: FormEvent): void => {
    event.preventDefault();
    if (chosen === null || locked) return;
    const picked = exercise.options[chosen];
    const right = exercise.options.find((option) => option.correct);
    if (picked === undefined || right === undefined) return;
    onSubmit(
      picked.correct
        ? { status: "correct", explanation: picked.why, transcript: exercise.audio }
        : {
            status: "incorrect",
            answer: right.text,
            points: [{ tone: "fix", title: "Why your choice does not fit", detail: picked.why }],
            explanation: right.why,
            transcript: exercise.audio,
            given: picked.text,
          },
    );
  };

  return (
    <form className="exercise" onSubmit={submit}>
      {exercise.context !== undefined && <p className="exercise__context">{exercise.context}</p>}
      <Clip text={exercise.audio} speaker={cast[exercise.speaker]} />
      <fieldset className="choices" disabled={locked}>
        <legend className="choices__question">{exercise.question}</legend>
        {exercise.options.map((option, index) => {
          const isChosen = chosen === index;
          const state = !locked
            ? ""
            : option.correct
              ? " choice--correct"
              : isChosen
                ? " choice--wrong"
                : "";
          return (
            <label
              key={option.text}
              className={`choice${isChosen ? " choice--chosen" : ""}${state}`}
            >
              <input
                type="radio"
                name={name}
                checked={isChosen}
                onChange={() => setChosen(index)}
              />
              <span className="choice__text">{option.text}</span>
              {locked && option.correct && <span className="choice__tag">Correct answer</span>}
              {locked && !option.correct && isChosen && (
                <span className="choice__tag">Your answer</span>
              )}
            </label>
          );
        })}
      </fieldset>
      {!locked && (
        <button type="submit" className="btn btn--primary lesson-check" disabled={chosen === null}>
          Check
        </button>
      )}
    </form>
  );
}

/* ---------- Listen and type ---------- */

function MarkedSentence({ words }: { words: readonly WordMark[] }) {
  return (
    <p className="marked">
      {words.map((mark, index) => (
        <span
          key={`${mark.word}-${index}`}
          className={mark.ok ? "word word--ok" : "word word--miss"}
        >
          {mark.word}
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

export function ListenType({ exercise, locked, cast, onSubmit }: ViewProps<ListenTypeExercise>) {
  const inputId = useId();
  const [typed, setTyped] = useState("");
  const [marks, setMarks] = useState<WordMark[] | null>(null);

  const submit = (event: FormEvent): void => {
    event.preventDefault();
    if (locked || typed.trim() === "") return;
    const grade = gradeDictation(exercise.audio, exercise.accept, typed, exercise.strict);
    setMarks(grade.words);
    onSubmit(
      grade.correct
        ? {
            status: "correct",
            explanation: grade.typo ? `One small typo, accepted. ${exercise.note}` : exercise.note,
            transcript: exercise.audio,
          }
        : {
            status: "incorrect",
            answer: exercise.audio,
            explanation: exercise.note,
            given: typed.trim(),
          },
    );
  };

  return (
    <form className="exercise" onSubmit={submit}>
      <Clip text={exercise.audio} speaker={cast[exercise.speaker]} />
      <div className="field">
        <label htmlFor={inputId}>Type the sentence exactly as you hear it</label>
        <input
          id={inputId}
          type="text"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          readOnly={locked}
          autoComplete="off"
          autoCapitalize="sentences"
          spellCheck={false}
        />
      </div>
      {locked && marks !== null && marks.some((mark) => !mark.ok) && (
        <div className="marked-wrap">
          <p className="fine">The words you missed are underlined.</p>
          <MarkedSentence words={marks} />
        </div>
      )}
      {!locked && (
        <button
          type="submit"
          className="btn btn--primary lesson-check"
          disabled={typed.trim() === ""}
        >
          Check
        </button>
      )}
    </form>
  );
}

/* ---------- Speaking: shared microphone hook ---------- */

/** Problems a retry will not fix in this sitting. */
const BLOCKING: readonly RecognitionProblem[] = [
  "unsupported",
  "not-allowed",
  "no-microphone",
  "unreachable",
];

/**
 * `starting`: the learner tapped, and the browser is still opening the microphone (or asking
 * permission). Anything said now is lost, so the interface says to wait.
 * `live`: audio is being captured. Only now does the interface say "Speak now".
 */
type MicPhase = "idle" | "starting" | "live";

function useMicrophone(onHeard: (alternatives: string[]) => void, options: ListenOptions) {
  const [phase, setPhase] = useState<MicPhase>("idle");
  const [interim, setInterim] = useState("");
  const [readyMs, setReadyMs] = useState<number | null>(null);
  const [sound, setSound] = useState(false);
  const [problem, setProblem] = useState<RecognitionProblem | null>(
    canRecognize() ? null : "unsupported",
  );
  const active = useRef<ActiveRecognition | null>(null);
  const heardRef = useRef(onHeard);
  heardRef.current = onHeard;

  const cancel = (): void => {
    active.current?.cancel();
    active.current = null;
    setPhase("idle");
    setSound(false);
  };

  // Leaving the exercise, or hiding the page, stops listening and frees the microphone.
  useEffect(() => {
    const onHidden = (): void => {
      if (document.visibilityState === "hidden") cancel();
    };
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      document.removeEventListener("visibilitychange", onHidden);
      active.current?.cancel();
      active.current = null;
      stopSpeaking();
    };
  }, []);

  const start = (): void => {
    if (active.current !== null) return;
    stopSpeaking();
    setProblem(null);
    setInterim("");
    setPhase("starting");
    active.current = listenOnce(
      {
        onReady: (waitedMs) => {
          setReadyMs(waitedMs);
          setPhase("live");
        },
        onSound: setSound,
        onInterim: setInterim,
        onHeard: (alternatives) => {
          active.current = null;
          setPhase("idle");
          setSound(false);
          heardRef.current(alternatives);
        },
        onProblem: (found) => {
          active.current = null;
          setPhase("idle");
          setSound(false);
          setProblem(found);
        },
      },
      options,
    );
  };

  const finish = (): void => active.current?.finish();

  return {
    phase,
    busy: phase !== "idle",
    interim,
    readyMs,
    sound,
    problem,
    blocked: problem !== null && BLOCKING.includes(problem),
    start,
    finish,
  };
}

type Microphone = ReturnType<typeof useMicrophone>;

/**
 * The one microphone control. It never says "Speak now" before the microphone is capturing, and
 * it shows the words as recognition hears them.
 */
function MicControl({ mic, idleLabel }: { mic: Microphone; idleLabel: string }) {
  const { phase } = mic;
  const label =
    phase === "live"
      ? "Speak now"
      : phase === "starting"
        ? "Getting the microphone ready…"
        : idleLabel;
  const onClick = (): void => {
    if (phase === "idle") mic.start();
    else if (phase === "live") mic.finish();
  };

  return (
    <div className="mic-control">
      <button
        type="button"
        className={`mic-btn mic-btn--${phase}`}
        onClick={onClick}
        aria-pressed={phase === "live"}
        aria-disabled={phase === "starting"}
      >
        {phase === "live" ? <span className="mic-btn__dot" aria-hidden="true" /> : <MicIcon />}
        <span>{label}</span>
      </button>
      <p className="mic-status" role="status">
        {phase === "starting" && "Wait. Do not speak yet. If the browser asks, choose Allow."}
        {phase === "live" && "Listening. Stop talking when you finish, or tap the button."}
      </p>
      {phase === "live" && (
        <p className="interim">
          {/* Moves only while the browser reports sound at the microphone. */}
          <span className={`level${mic.sound ? " level--on" : ""}`} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>{mic.interim === "" ? "…" : mic.interim}</span>
        </p>
      )}
    </div>
  );
}

function YouSaid({ text, label = "You said" }: { text: string; label?: string }) {
  return (
    <p className="heard">
      <span className="heard__label">{label}</span> “{text}”
    </p>
  );
}

/* ---------- Microphone check, before the first exercise ---------- */

const CHECK_SENTENCE = "Good morning, everyone.";
/** Slower than this and the learner should know why the first words can go missing. */
const SLOW_START_MS = 1_500;

export function MicCheck({ onDone }: { onDone(): void }) {
  const [heard, setHeard] = useState<string | null>(null);
  const mic = useMicrophone((alternatives) => setHeard(alternatives[0] ?? ""), READ_ALOUD);
  const slow = mic.readyMs !== null && mic.readyMs > SLOW_START_MS;

  return (
    <div className="exercise">
      <p className="exercise__context">
        Tap the button and wait for the green “Speak now”. Then say anything, for example:
      </p>
      <div className="say-target">
        <p className="marked">{CHECK_SENTENCE}</p>
      </div>

      {!mic.blocked && (
        <MicControl
          mic={mic}
          idleLabel={heard === null ? "Tap to test the microphone" : "Test again"}
        />
      )}

      {heard !== null && !mic.busy && (
        <div className="notice notice--ok" role="status">
          <p className="notice__title">You’re ready.</p>
          <YouSaid text={heard} label="We heard" />
          <p>
            {slow
              ? `Your microphone takes about ${Math.round((mic.readyMs ?? 0) / 1000)} seconds to start, which is common with a Bluetooth headset. Wait for “Speak now” each time, or your first words are lost.`
              : "Each time you speak, wait for the green “Speak now”."}
          </p>
        </div>
      )}

      {mic.problem !== null && (
        <div className="notice notice--retry" role="status">
          <p>{describeProblem(mic.problem)}</p>
        </div>
      )}

      <div className="actions">
        {heard !== null && !mic.busy && (
          <button type="button" className="btn btn--primary lesson-check" onClick={onDone}>
            Start the challenge
          </button>
        )}
        {(heard === null || mic.blocked) && !mic.busy && (
          <button type="button" className="btn btn--quiet" onClick={onDone}>
            Continue without the microphone
          </button>
        )}
      </div>
      <p className="fine">
        This only checks that the microphone works. Your browser turns your voice into text; this
        app never receives or keeps the audio.
      </p>
    </div>
  );
}

/* ---------- Say the sentence ---------- */

const MAX_TRIES = 3;

/** Recognition answers "was this understood?". It cannot hear how a sound was made. */
const TIP_LABEL = "Pronunciation tip · not scored";

function missedSummary(grade: SpokenGrade): string {
  const total = grade.words.length;
  const caught = grade.words.filter((mark) => mark.ok).length;
  if (grade.missedWatch.length > 0) {
    return `Speech recognition did not catch: ${grade.missedWatch.join(", ")}.`;
  }
  return `Speech recognition caught ${caught} of ${total} words.`;
}

function SkipSpeaking({ blocked, onSkip }: { blocked: boolean; onSkip(reason: string): void }) {
  return (
    <div className="actions actions--quiet">
      {blocked ? (
        <button
          type="button"
          className="btn btn--primary"
          onClick={() =>
            onSkip("Practiced without a check, because speech recognition was not available.")
          }
        >
          I said it aloud
        </button>
      ) : (
        <button
          type="button"
          className="btn btn--quiet"
          onClick={() => onSkip("Skipped. Speaking was not checked.")}
        >
          I can’t speak right now
        </button>
      )}
    </div>
  );
}

export function Say({ exercise, locked, onSubmit }: ViewProps<SayExercise>) {
  const [grade, setGrade] = useState<SpokenGrade | null>(null);
  const [tries, setTries] = useState(0);

  const mic = useMicrophone((alternatives) => {
    const result = gradeSpoken(exercise.text, alternatives, exercise.watch);
    const attempt = tries + 1;
    setGrade(result);
    setTries(attempt);
    if (result.pass) {
      onSubmit({
        status: "correct",
        headline: "Sentence recognized",
        points: [
          {
            tone: "good",
            title:
              attempt === 1
                ? "Every word was understood the first time"
                : `Every word was understood on try ${attempt}`,
          },
        ],
        explanation: exercise.note,
        noteLabel: TIP_LABEL,
        said: result.heard,
      });
    } else if (attempt >= MAX_TRIES) {
      onSubmit({
        status: "incorrect",
        headline: "Not fully recognized",
        answer: exercise.text,
        said: result.heard,
        points: [{ tone: "fix", title: missedSummary(result) }],
        explanation: exercise.note,
        noteLabel: TIP_LABEL,
      });
    }
  }, READ_ALOUD);

  return (
    <div className="exercise">
      <div className="say-target">
        {grade === null ? (
          <p className="marked">{exercise.text}</p>
        ) : (
          <MarkedSentence words={grade.words} />
        )}
      </div>
      <Clip text={exercise.text} label="Hear it" />

      {grade !== null && !grade.pass && !locked && !mic.busy && (
        <div className="notice notice--retry" role="status">
          <YouSaid text={grade.heard} />
          <p>
            <strong>{missedSummary(grade)}</strong> Try {MAX_TRIES - tries} more{" "}
            {MAX_TRIES - tries === 1 ? "time" : "times"}. Listen to the model first if it helps.
          </p>
        </div>
      )}

      {mic.problem !== null && !locked && (
        <div className="notice notice--retry" role="status">
          <p>{describeProblem(mic.problem)}</p>
        </div>
      )}

      {!locked && !mic.blocked && (
        <MicControl
          mic={mic}
          idleLabel={tries === 0 ? "Tap, then say it" : "Tap, then try again"}
        />
      )}

      {!locked && !mic.busy && (
        <SkipSpeaking
          blocked={mic.blocked}
          onSkip={(reason) =>
            onSubmit({
              status: "unchecked",
              points: [{ tone: "tip", title: reason }],
              explanation: exercise.note,
              noteLabel: TIP_LABEL,
            })
          }
        />
      )}
    </div>
  );
}

/* ---------- Say each word ---------- */

const WORD_TRIES = 2;

interface WordResult {
  ok: boolean;
  heard: string;
}

export function SayWords({ exercise, locked, onSubmit }: ViewProps<SayWordsExercise>) {
  const [results, setResults] = useState<WordResult[]>([]);
  const [tries, setTries] = useState(0);
  const [lastHeard, setLastHeard] = useState<string | null>(null);
  const index = results.length;
  const current = exercise.words[index];
  const total = exercise.words.length;

  const record = (result: WordResult): void => {
    const all = [...results, result];
    setResults(all);
    setTries(0);
    setLastHeard(null);
    if (all.length < total) return;

    // The list above already shows every word and what was heard. Feedback adds only what to do
    // about the ones that were missed.
    const missed = exercise.words.filter((_, i) => all[i]?.ok !== true);
    const points: Point[] = missed.map((item) => ({
      tone: "fix",
      title: item.word,
      detail: item.tip,
    }));
    onSubmit(
      missed.length === 0
        ? {
            status: "correct",
            headline: `All ${total} words recognized`,
            explanation: exercise.note,
            noteLabel: TIP_LABEL,
          }
        : {
            status: "incorrect",
            headline: `${total - missed.length} of ${total} words recognized`,
            answer: missed.map((item) => item.word).join(", "),
            points,
            explanation: exercise.note,
            noteLabel: TIP_LABEL,
          },
    );
  };

  const mic = useMicrophone((alternatives) => {
    if (current === undefined) return;
    const grade = gradeWord(current.word, current.accept ?? [], alternatives);
    if (grade.pass) record({ ok: true, heard: grade.heard });
    else if (tries + 1 >= WORD_TRIES) record({ ok: false, heard: grade.heard });
    else {
      setTries(tries + 1);
      setLastHeard(grade.heard);
    }
  }, ONE_WORD);

  return (
    <div className="exercise">
      <ol className="word-list" aria-label="Words in this exercise">
        {exercise.words.map((item, i) => {
          const result = results[i];
          const state =
            result === undefined ? (i === index ? "now" : "next") : result.ok ? "ok" : "miss";
          return (
            <li key={item.word} className={`word-chip word-chip--${state}`}>
              <span className="word-chip__word">{item.word}</span>
              {result !== undefined && (
                <span className="word-chip__heard">
                  {result.ok ? "Recognized" : `Heard “${result.heard}”`}
                </span>
              )}
              {result === undefined && i === index && <span className="word-chip__heard">Now</span>}
            </li>
          );
        })}
      </ol>

      {current !== undefined && !locked && (
        <>
          <div className="say-target">
            <p className="marked">{current.word}</p>
            <p className="say-target__tip">{current.tip}</p>
          </div>
          <Clip key={current.word} text={current.word} label="Hear it" />

          {lastHeard !== null && !mic.busy && (
            <div className="notice notice--retry" role="status">
              <YouSaid text={lastHeard} />
              <p>
                <strong>That is not “{current.word}”.</strong> Listen to the model, then try once
                more.
              </p>
            </div>
          )}

          {mic.problem !== null && (
            <div className="notice notice--retry" role="status">
              <p>{describeProblem(mic.problem)}</p>
            </div>
          )}

          {!mic.blocked && (
            <>
              <MicControl
                mic={mic}
                idleLabel={tries === 0 ? `Tap, then say “${current.word}”` : "Tap, then try again"}
              />
              <p className="fine">
                Say only the word. This checks that the word is understood. It cannot score an
                accent.
              </p>
            </>
          )}

          {!mic.busy && (
            <SkipSpeaking
              blocked={mic.blocked}
              onSkip={(reason) =>
                onSubmit({
                  status: "unchecked",
                  points: [{ tone: "tip", title: reason }],
                  explanation: exercise.note,
                  noteLabel: TIP_LABEL,
                })
              }
            />
          )}
        </>
      )}
    </div>
  );
}

/* ---------- Answer out loud, in your own words ---------- */

const VERDICT_HEADLINE: Record<ResponseVerdict, string> = {
  strong: "Strong answer",
  good: "Good answer. Now sharpen it.",
  language: "The message is clear. Fix the English.",
  incomplete: "Close. Something is missing.",
  short: "Too short to work with",
};

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/**
 * Feedback for an open answer, built from the answer itself: each point quotes the learner.
 * `accepted` holds the goals the learner says they did express, in words the check missed.
 */
function respondOutcome(
  exercise: RespondExercise,
  grade: ResponseGrade,
  text: string,
  spoken: boolean,
  accepted: ReadonlySet<string>,
): Outcome {
  const verdict = responseVerdict(grade, accepted);
  const points: Point[] = [];

  if (grade.tooShort) {
    points.push({
      tone: "fix",
      title: "Say a little more",
      detail: `That was ${grade.words} ${grade.words === 1 ? "word" : "words"}. Give the other person two or three sentences to work with.`,
    });
  }
  for (const goal of exercise.goals) {
    const result = grade.goals.find((item) => item.id === goal.id);
    if (result?.ok === true) {
      points.push({
        tone: "good",
        title: goal.achieved,
        ...(result.quote === undefined ? {} : { said: result.quote }),
      });
    } else if (accepted.has(goal.id)) {
      points.push({
        tone: "good",
        title: goal.achieved,
        detail: "In your own words.",
      });
    } else {
      points.push({
        tone: "fix",
        title: `Not found: ${lowerFirst(goal.label)}`,
        detail: goal.missing,
        overrule: () =>
          respondOutcome(exercise, grade, text, spoken, new Set([...accepted, goal.id])),
      });
    }
  }
  for (const found of grade.avoid) {
    const item = exercise.avoid.find((candidate) => candidate.id === found.id);
    if (item !== undefined) {
      points.push({
        tone: "tip",
        title: "Softer opening",
        said: found.quote,
        detail: item.advice,
      });
    }
  }
  for (const slip of grade.slips) {
    points.push({
      tone: "fix",
      title: "Fix this",
      said: slip.said,
      better: slip.better,
    });
  }
  for (const upgrade of grade.upgrades) {
    points.push({
      tone: "tip",
      title: "More natural",
      said: upgrade.said,
      better: upgrade.better,
      detail: upgrade.why,
    });
  }
  if (grade.used.length > 0) {
    points.push({
      tone: "good",
      title: `You used ${grade.used.map((phrase) => `“${phrase}”`).join(" and ")} from this lesson`,
    });
  }

  return {
    status: verdict === "strong" || verdict === "good" ? "correct" : "incorrect",
    headline: VERDICT_HEADLINE[verdict],
    answer: exercise.model,
    open: true,
    points,
    explanation: exercise.note,
    slips: grade.slips,
    ...(spoken ? { said: text } : { given: text }),
  };
}

export function Respond({ exercise, locked, cast, onSubmit }: ViewProps<RespondExercise>) {
  const inputId = useId();
  const [typing, setTyping] = useState(!canRecognize());
  const [text, setText] = useState("");

  const mic = useMicrophone((alternatives) => setText(alternatives[0] ?? ""), FREE_ANSWER);
  const useTyping = typing || mic.blocked;
  const speaker = cast[exercise.speaker];

  const check = (event?: FormEvent): void => {
    event?.preventDefault();
    if (locked || text.trim() === "" || mic.busy) return;
    const answer = text.trim();
    const grade = gradeResponse(
      answer,
      exercise.goals,
      exercise.avoid,
      exercise.minWords,
      exercise.bonus,
    );
    onSubmit(respondOutcome(exercise, grade, answer, !useTyping, new Set()));
  };

  return (
    <form className="exercise" onSubmit={check}>
      <p className="exercise__context">{exercise.situation}</p>
      <figure className="question">
        <blockquote>
          <p>“{exercise.question}”</p>
        </blockquote>
        <figcaption>
          {speaker !== undefined && <Avatar member={speaker} />}
          <span>{speaker === undefined ? "Your colleague asks" : `${speaker.name} asks`}</span>
        </figcaption>
      </figure>
      <Clip text={exercise.question} label="Hear the question" />

      <div className="include">
        <p className="include__title">Answer in two or three sentences.</p>
        <ul>
          {exercise.goals.map((item) => (
            <li key={item.id}>{item.label}</li>
          ))}
          {exercise.avoid.map((item) => (
            <li key={item.id}>{item.label}</li>
          ))}
        </ul>
      </div>

      {useTyping ? (
        <div className="field">
          <label htmlFor={inputId}>Your answer</label>
          <textarea
            id={inputId}
            rows={4}
            value={text}
            onChange={(event) => setText(event.target.value)}
            readOnly={locked}
            autoComplete="off"
            spellCheck={false}
          />
          {mic.blocked && mic.problem !== null && (
            <p className="fine">{describeProblem(mic.problem)} You can type your answer.</p>
          )}
        </div>
      ) : (
        <>
          {!locked && (
            <MicControl
              mic={mic}
              idleLabel={text === "" ? "Tap, then answer" : "Tap, then answer again"}
            />
          )}
          {!mic.busy && text !== "" && !locked && <YouSaid text={text} />}
          {mic.problem !== null && !locked && (
            <div className="notice notice--retry" role="status">
              <p>{describeProblem(mic.problem)}</p>
            </div>
          )}
        </>
      )}

      {!locked && (
        <div className="actions">
          <button
            type="submit"
            className="btn btn--primary lesson-check"
            disabled={text.trim() === "" || mic.busy}
          >
            Check my answer
          </button>
          {!mic.blocked && canRecognize() && !mic.busy && (
            <button
              type="button"
              className="btn btn--quiet"
              onClick={() => {
                setTyping(!typing);
                setText("");
              }}
            >
              {typing ? "Speak instead" : "Type instead"}
            </button>
          )}
        </div>
      )}
    </form>
  );
}

/* ---------- Say it better ---------- */

export function SayBetter({ exercise, locked, onSubmit }: ViewProps<SayBetterExercise>) {
  const inputId = useId();
  const [typing, setTyping] = useState(!canRecognize());
  const [text, setText] = useState("");
  const [alternatives, setAlternatives] = useState<string[]>([]);

  const mic = useMicrophone((heard) => {
    setAlternatives(heard);
    setText(heard[0] ?? "");
  }, READ_ALOUD);

  const useTyping = typing || mic.blocked;

  const check = (event?: FormEvent): void => {
    event?.preventDefault();
    if (locked || text.trim() === "" || mic.busy) return;
    // When the answer was spoken, a correct alternative from the recognizer counts.
    const candidates = useTyping || alternatives.length === 0 ? [text] : alternatives;
    const grades = candidates.map((candidate) => ({
      candidate,
      grade: gradeRephrase(candidate, exercise.required, exercise.banned),
    }));
    const best = grades.find((entry) => entry.grade.correct) ?? grades[0];
    if (best === undefined) return;
    const mine = useTyping ? { given: best.candidate.trim() } : { said: best.candidate.trim() };

    // Say what this answer fixed and what it left, part by part.
    const points: Point[] = [];
    if (best.grade.tooShort) {
      points.push({
        tone: "fix",
        title: "That was too short to be the whole sentence",
      });
    }
    exercise.required.forEach((group, index) => {
      if (best.grade.tooShort) return;
      points.push(
        best.grade.missing.includes(index)
          ? { tone: "fix", title: `Still missing: ${group.label}` }
          : { tone: "good", title: `You used ${group.label}` },
      );
    });
    for (const kept of best.grade.usedBanned) {
      points.push({ tone: "fix", title: `You kept “${kept}”` });
    }

    onSubmit({
      status: best.grade.correct ? "correct" : "incorrect",
      answer: exercise.model,
      open: true,
      points,
      explanation: exercise.why,
      spanish: exercise.spanish,
      ...mine,
    });
  };

  return (
    <form className="exercise" onSubmit={check}>
      <blockquote className="flawed">
        <p>{exercise.flawed}</p>
      </blockquote>
      <p className="exercise__context">{exercise.instruction}</p>

      {useTyping ? (
        <div className="field">
          <label htmlFor={inputId}>Your version</label>
          <input
            id={inputId}
            type="text"
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setAlternatives([]);
            }}
            readOnly={locked}
            autoComplete="off"
            spellCheck={false}
          />
          {mic.blocked && mic.problem !== null && (
            <p className="fine">{describeProblem(mic.problem)} You can type your answer.</p>
          )}
        </div>
      ) : (
        <>
          {!locked && (
            <MicControl
              mic={mic}
              idleLabel={
                text === "" ? "Tap, then say the corrected sentence" : "Tap, then say it again"
              }
            />
          )}
          {!mic.busy && text !== "" && !locked && <YouSaid text={text} />}
          {mic.problem !== null && !locked && (
            <div className="notice notice--retry" role="status">
              <p>{describeProblem(mic.problem)}</p>
            </div>
          )}
        </>
      )}

      {!locked && (
        <div className="actions">
          <button
            type="submit"
            className="btn btn--primary lesson-check"
            disabled={text.trim() === "" || mic.busy}
          >
            Check
          </button>
          {!mic.blocked && canRecognize() && !mic.busy && (
            <button
              type="button"
              className="btn btn--quiet"
              onClick={() => {
                setTyping(!typing);
                setText("");
                setAlternatives([]);
              }}
            >
              {typing ? "Speak instead" : "Type instead"}
            </button>
          )}
        </div>
      )}
    </form>
  );
}

/* ---------- Build the sentence ---------- */

export function Build({ exercise, locked, onSubmit }: ViewProps<BuildExercise>) {
  const tiles = useMemo(
    () =>
      seededShuffle(
        [...exercise.answer, ...exercise.distractors.map((trap) => trap.word)].map((text, key) => ({
          text,
          key,
        })),
        exercise.id,
      ),
    [exercise],
  );
  const [chosen, setChosen] = useState<number[]>([]);
  const textOf = (key: number): string => tiles.find((tile) => tile.key === key)?.text ?? "";

  const check = (): void => {
    if (locked || chosen.length === 0) return;
    const words = chosen.map(textOf);
    const diagnosis = diagnoseBuild(
      words,
      [exercise.answer, ...exercise.alsoAccept],
      exercise.target.words,
    );
    if (diagnosis.correct) {
      onSubmit({ status: "correct", explanation: exercise.why });
      return;
    }

    // Name what was right, then each place the sentence differs and why.
    const points: Point[] = [];
    if (diagnosis.targetOk) {
      points.push({
        tone: "good",
        title: `You used “${exercise.target.label}” correctly`,
      });
    }
    for (const difference of diagnosis.differences) {
      const trap = exercise.distractors.find((item) => difference.yours.includes(item.word));
      const sameWords =
        [...difference.yours].sort().join(" ") === [...difference.correct].sort().join(" ");
      const yours = difference.yours.join(" ");
      const correct = difference.correct.join(" ");
      points.push({
        tone: "fix",
        title:
          trap !== undefined
            ? "Wrong word"
            : sameWords
              ? "Word order"
              : yours === ""
                ? "A word is missing"
                : correct === ""
                  ? "An extra word"
                  : "Word order and an extra word",
        ...(yours === "" ? {} : { said: yours }),
        ...(correct === "" ? {} : { better: correct }),
        ...(trap === undefined ? {} : { detail: trap.why }),
      });
    }
    onSubmit({
      status: "incorrect",
      answer: `${diagnosis.closest.join(" ")}.`,
      points,
      given: `${words.join(" ")}.`,
      // The rule is worth repeating only when the pattern itself went wrong.
      ...(diagnosis.targetOk ? {} : { explanation: exercise.why }),
    });
  };

  return (
    <div className="exercise">
      <p className="exercise__context">{exercise.prompt}</p>
      <div className="build-row" aria-label="Your sentence" role="group">
        {chosen.length === 0 && <span className="build-row__empty">Tap the words in order</span>}
        {chosen.map((key) => (
          <button
            key={key}
            type="button"
            className="tile tile--placed"
            disabled={locked}
            aria-label={`Remove ${textOf(key)}`}
            onClick={() => setChosen(chosen.filter((k) => k !== key))}
          >
            {textOf(key)}
          </button>
        ))}
      </div>
      {!locked && (
        <div className="tile-bank" aria-label="Word bank" role="group">
          {tiles.map((tile) => {
            const used = chosen.includes(tile.key);
            return (
              <button
                key={tile.key}
                type="button"
                className={`tile${used ? " tile--used" : ""}`}
                disabled={used}
                onClick={() => setChosen([...chosen, tile.key])}
              >
                {tile.text}
              </button>
            );
          })}
        </div>
      )}
      {!locked && (
        <button
          type="button"
          className="btn btn--primary lesson-check"
          disabled={chosen.length === 0}
          onClick={check}
        >
          Check
        </button>
      )}
    </div>
  );
}

/* ---------- Fill the gaps ---------- */

export function Fill({ exercise, locked, onSubmit }: ViewProps<FillExercise>) {
  const [chosen, setChosen] = useState<Array<string | null>>(() => exercise.gaps.map(() => null));
  const [active, setActive] = useState(0);
  const [results, setResults] = useState<boolean[] | null>(null);
  const complete = chosen.every((word) => word !== null);

  const pick = (word: string): void => {
    const next = chosen.map((current, index) => (index === active ? word : current));
    setChosen(next);
    const empty = next.findIndex((current) => current === null);
    if (empty !== -1) setActive(empty);
  };

  const sentence = (words: ReadonlyArray<string | null>): string =>
    exercise.parts
      .flatMap((part, index) => (index < words.length ? [part, words[index] ?? "…"] : [part]))
      .join(" ");

  const check = (): void => {
    if (locked || !complete) return;
    const graded = gradeFill(chosen, exercise.gaps);
    setResults(graded);
    const right = exercise.gaps.map((gap) => gap.accept[0] ?? "");
    const points: Point[] = exercise.gaps.map((gap, index) =>
      graded[index] === true
        ? {
            tone: "good",
            title: `“${chosen[index] ?? ""}” is right`,
            detail: gap.why,
          }
        : {
            tone: "fix",
            title: "Wrong word",
            said: chosen[index] ?? "",
            better: right[index] ?? "",
            detail: gap.why,
          },
    );
    const allRight = graded.every(Boolean);
    onSubmit(
      allRight
        ? { status: "correct", points }
        : {
            status: "incorrect",
            answer: sentence(right),
            points,
            given: sentence(chosen),
            explanation: exercise.note,
          },
    );
  };

  return (
    <div className="exercise">
      <p className="exercise__context">{exercise.prompt}</p>
      <p className="gap-sentence">
        {exercise.parts.map((part, index) => {
          const word = chosen[index];
          const state =
            results === null
              ? index === active && !locked
                ? " gap--active"
                : ""
              : results[index] === true
                ? " gap--ok"
                : " gap--miss";
          return (
            <Fragment key={`${part}-${index}`}>
              <span>{part}</span>{" "}
              {index < exercise.gaps.length && (
                <>
                  <button
                    type="button"
                    className={`gap${state}`}
                    disabled={locked}
                    aria-label={`Gap ${index + 1} of ${exercise.gaps.length}: ${word ?? "empty"}`}
                    aria-pressed={index === active && !locked}
                    onClick={() => setActive(index)}
                  >
                    {word ?? " "}
                  </button>{" "}
                </>
              )}
            </Fragment>
          );
        })}
      </p>
      {!locked && (
        <div className="tile-bank" aria-label="Choices" role="group">
          {exercise.choices.map((word) => (
            <button key={word} type="button" className="tile" onClick={() => pick(word)}>
              {word}
            </button>
          ))}
        </div>
      )}
      {!locked && (
        <button
          type="button"
          className="btn btn--primary lesson-check"
          disabled={!complete}
          onClick={check}
        >
          Check
        </button>
      )}
    </div>
  );
}
