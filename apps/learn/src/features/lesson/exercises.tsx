import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import {
  gradeBuild,
  gradeDictation,
  gradeRephrase,
  gradeResponse,
  gradeSpoken,
  gradeWord,
  seededShuffle,
  type ResponseGrade,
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
  Exercise,
  ListenChooseExercise,
  ListenTypeExercise,
  Outcome,
  RespondExercise,
  SayBetterExercise,
  SayExercise,
  SayWordsExercise,
} from "./types";

interface ViewProps<T extends Exercise> {
  exercise: T;
  /** True once an answer is committed: inputs freeze and the feedback panel takes over. */
  locked: boolean;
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

/* ---------- Audio clip ---------- */

function Clip({
  text,
  speaker,
  label = "Play",
}: {
  text: string;
  speaker?: string;
  label?: string;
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
      <button type="button" className="clip__play" onClick={() => play(1)}>
        <PlayIcon />
        <span>{state === "playing" ? "Playing…" : label}</span>
      </button>
      <button type="button" className="btn btn--quiet" onClick={() => play(SLOW_RATE)}>
        Slower
      </button>
      {speaker !== undefined && <p className="clip__speaker">{speaker}</p>}
    </div>
  );
}

/* ---------- Listen and choose ---------- */

export function ListenChoose({ exercise, locked, onSubmit }: ViewProps<ListenChooseExercise>) {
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
            explanation: `${picked.why} ${right.why}`,
            transcript: exercise.audio,
            given: picked.text,
          },
    );
  };

  return (
    <form className="exercise" onSubmit={submit}>
      {exercise.context !== undefined && <p className="exercise__context">{exercise.context}</p>}
      <Clip text={exercise.audio} speaker={exercise.speaker} />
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

export function ListenType({ exercise, locked, onSubmit }: ViewProps<ListenTypeExercise>) {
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
      <Clip text={exercise.audio} speaker={exercise.speaker} />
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
        onInterim: setInterim,
        onHeard: (alternatives) => {
          active.current = null;
          setPhase("idle");
          heardRef.current(alternatives);
        },
        onProblem: (found) => {
          active.current = null;
          setPhase("idle");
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
          <span className="heard__label">Hearing</span>
          {mic.interim === "" ? "…" : mic.interim}
        </p>
      )}
    </div>
  );
}

function YouSaid({ text }: { text: string }) {
  return (
    <p className="heard">
      <span className="heard__label">You said</span> “{text}”
    </p>
  );
}

const SPEECH_NOTE =
  "Recognition is done by your browser, which sends your voice to its own speech service. This app keeps no audio.";

/* ---------- Microphone check, before the first exercise ---------- */

const CHECK_SENTENCE = "Good morning, everyone.";
/** Slower than this and the learner should know why the first words can go missing. */
const SLOW_START_MS = 1_500;

export function MicCheck({ onDone }: { onDone(): void }) {
  const [heard, setHeard] = useState<string | null>(null);
  const mic = useMicrophone((alternatives) => setHeard(alternatives[0] ?? ""), READ_ALOUD);
  const seconds = mic.readyMs === null ? null : (mic.readyMs / 1000).toFixed(1);

  return (
    <div className="exercise">
      <p className="exercise__context">
        Tap the button and wait. When it turns green and says “Speak now”, say this:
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
          <YouSaid text={heard} />
          <p>
            Your microphone works.
            {seconds !== null && ` It was ready ${seconds} seconds after you tapped.`}
            {mic.readyMs !== null &&
              mic.readyMs > SLOW_START_MS &&
              " That is slow, which is common with a Bluetooth headset."}{" "}
            In every speaking exercise, wait for “Speak now” before you talk.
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
            Start the exercises
          </button>
        )}
        {(heard === null || mic.blocked) && !mic.busy && (
          <button type="button" className="btn btn--quiet" onClick={onDone}>
            Continue without the microphone
          </button>
        )}
      </div>
      <p className="fine">{SPEECH_NOTE}</p>
    </div>
  );
}

/* ---------- Say the sentence ---------- */

const MAX_TRIES = 3;

function missedSummary(grade: SpokenGrade): string {
  const total = grade.words.length;
  const caught = grade.words.filter((mark) => mark.ok).length;
  if (grade.missedWatch.length > 0) {
    return `Speech recognition did not catch: ${grade.missedWatch.join(", ")}.`;
  }
  return `Speech recognition caught ${caught} of ${total} words.`;
}

function SkipSpeaking({
  blocked,
  note,
  onSkip,
}: {
  blocked: boolean;
  note: string;
  onSkip(reason: string): void;
}) {
  return (
    <div className="actions actions--quiet">
      {blocked ? (
        <button
          type="button"
          className="btn btn--primary"
          onClick={() =>
            onSkip(
              `Practised without a check, because speech recognition was not available. ${note}`,
            )
          }
        >
          I said it aloud
        </button>
      ) : (
        <button
          type="button"
          className="btn btn--quiet"
          onClick={() => onSkip(`Skipped. Speaking was not checked. ${note}`)}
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
        explanation: exercise.note,
        said: result.heard,
      });
    } else if (attempt >= MAX_TRIES) {
      onSubmit({
        status: "incorrect",
        answer: exercise.text,
        said: result.heard,
        explanation: `${missedSummary(result)} ${exercise.note}`,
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
        <>
          <MicControl
            mic={mic}
            idleLabel={tries === 0 ? "Tap, then say it" : "Tap, then try again"}
          />
          <p className="fine">{SPEECH_NOTE}</p>
        </>
      )}

      {!locked && !mic.busy && (
        <SkipSpeaking
          blocked={mic.blocked}
          note={exercise.note}
          onSkip={(reason) => onSubmit({ status: "unchecked", explanation: reason })}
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

  const record = (result: WordResult): void => {
    const all = [...results, result];
    setResults(all);
    setTries(0);
    setLastHeard(null);
    if (all.length < exercise.words.length) return;

    const missed = exercise.words.filter((_, i) => all[i]?.ok !== true).map((item) => item.word);
    const checks = exercise.words.map((item, i) => ({
      label: item.word,
      ok: all[i]?.ok === true,
      detail: `you said “${all[i]?.heard ?? ""}”`,
    }));
    onSubmit(
      missed.length === 0
        ? { status: "correct", explanation: exercise.note, checks }
        : {
            status: "incorrect",
            answer: missed.join(", "),
            explanation: `Speech recognition did not understand ${missed.length === 1 ? "that word" : "those words"} as you said ${missed.length === 1 ? "it" : "them"}. ${exercise.note}`,
            checks,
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
                  {result.ok ? "Understood" : "Not understood"}: you said “{result.heard}”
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
                Say only the word. This checks that speech recognition understands it. It cannot
                score an accent, and it lets some mispronunciations through. {SPEECH_NOTE}
              </p>
            </>
          )}

          {!mic.busy && (
            <SkipSpeaking
              blocked={mic.blocked}
              note={exercise.note}
              onSkip={(reason) => onSubmit({ status: "unchecked", explanation: reason })}
            />
          )}
        </>
      )}
    </div>
  );
}

/* ---------- Answer out loud, in your own words ---------- */

function responseExplanation(exercise: RespondExercise, grade: ResponseGrade): string {
  const parts: string[] = [];
  if (grade.tooShort) {
    parts.push(
      `That was ${grade.words} ${grade.words === 1 ? "word" : "words"}. A full answer here needs at least ${exercise.minWords}.`,
    );
  }
  if (grade.used.length > 0) {
    parts.push(
      `You used ${grade.used.map((phrase) => `“${phrase}”`).join(" and ")} from this lesson.`,
    );
  }
  parts.push(exercise.note);
  parts.push(
    "This check listens for key phrases and known errors. It can miss a good answer said another way, so compare yours with the model.",
  );
  return parts.join(" ");
}

export function Respond({ exercise, locked, onSubmit }: ViewProps<RespondExercise>) {
  const inputId = useId();
  const [typing, setTyping] = useState(!canRecognize());
  const [text, setText] = useState("");

  const mic = useMicrophone((alternatives) => setText(alternatives[0] ?? ""), FREE_ANSWER);
  const useTyping = typing || mic.blocked;

  const check = (event?: FormEvent): void => {
    event?.preventDefault();
    if (locked || text.trim() === "" || mic.busy) return;
    const grade = gradeResponse(text, exercise.include, exercise.minWords, exercise.bonus);
    const spoken = useTyping ? {} : { said: text.trim() };
    onSubmit({
      status: grade.correct ? "correct" : "incorrect",
      answer: exercise.model,
      open: true,
      explanation: responseExplanation(exercise, grade),
      checks: grade.checks.map((item) => ({
        label: item.label,
        ok: item.ok,
        detail: item.ok ? "heard" : "not heard",
      })),
      fixes: grade.slips,
      ...spoken,
      ...(useTyping && !grade.correct ? { given: text.trim() } : {}),
    });
  };

  return (
    <form className="exercise" onSubmit={check}>
      <p className="exercise__context">{exercise.situation}</p>
      <figure className="question">
        <blockquote>
          <p>“{exercise.question}”</p>
        </blockquote>
        <figcaption>{exercise.speaker} asks</figcaption>
      </figure>
      <Clip text={exercise.question} label="Hear the question" />

      <div className="include">
        <p className="include__title">Answer in two or three sentences. Include:</p>
        <ul>
          {exercise.include.map((item) => (
            <li key={item.label}>{item.label}</li>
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
          {!locked && <p className="fine">{SPEECH_NOTE}</p>}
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

function rephraseExplanation(
  exercise: SayBetterExercise,
  usedBanned: readonly string[],
  tooShort: boolean,
): string {
  if (tooShort) return `That was too short to be the whole sentence. ${exercise.why}`;
  if (usedBanned.length > 0) {
    return `You kept “${usedBanned.join("” and “")}”. ${exercise.why}`;
  }
  return exercise.why;
}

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
    // When the answer was spoken, a correct alternative from the recogniser counts.
    const candidates = useTyping || alternatives.length === 0 ? [text] : alternatives;
    const grades = candidates.map((candidate) => ({
      candidate,
      grade: gradeRephrase(candidate, exercise.required, exercise.banned),
    }));
    const best = grades.find((entry) => entry.grade.correct) ?? grades[0];
    if (best === undefined) return;
    const mine = useTyping ? { given: best.candidate } : { said: best.candidate };
    onSubmit(
      best.grade.correct
        ? {
            status: "correct",
            answer: exercise.model,
            open: true,
            explanation: exercise.why,
            spanish: exercise.spanish,
            ...mine,
          }
        : {
            status: "incorrect",
            answer: exercise.model,
            open: true,
            explanation: rephraseExplanation(exercise, best.grade.usedBanned, best.grade.tooShort),
            spanish: exercise.spanish,
            ...mine,
          },
    );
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
          {!locked && <p className="fine">{SPEECH_NOTE}</p>}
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
        [...exercise.answer, ...exercise.distractors].map((text, key) => ({ text, key })),
        exercise.id,
      ),
    [exercise],
  );
  const [chosen, setChosen] = useState<number[]>([]);
  const textOf = (key: number): string => tiles.find((tile) => tile.key === key)?.text ?? "";

  const check = (): void => {
    if (locked || chosen.length === 0) return;
    const words = chosen.map(textOf);
    const correct = gradeBuild(words, [exercise.answer, ...exercise.alsoAccept]);
    onSubmit(
      correct
        ? { status: "correct", explanation: exercise.why }
        : {
            status: "incorrect",
            answer: `${exercise.answer.join(" ")}.`,
            explanation: exercise.why,
            given: words.join(" "),
          },
    );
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
      <div className="tile-bank" aria-label="Word bank" role="group">
        {tiles.map((tile) => {
          const used = chosen.includes(tile.key);
          return (
            <button
              key={tile.key}
              type="button"
              className={`tile${used ? " tile--used" : ""}`}
              disabled={used || locked}
              onClick={() => setChosen([...chosen, tile.key])}
            >
              {tile.text}
            </button>
          );
        })}
      </div>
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
