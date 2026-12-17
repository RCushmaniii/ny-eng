import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import {
  gradeBuild,
  gradeDictation,
  gradeRephrase,
  gradeSpoken,
  seededShuffle,
  type SpokenGrade,
  type WordMark,
} from "./grade";
import {
  canRecognize,
  canSpeak,
  describeProblem,
  listenOnce,
  SLOW_RATE,
  speak,
  stopSpeaking,
  type ActiveRecognition,
  type RecognitionProblem,
} from "./speech";
import type {
  BuildExercise,
  Exercise,
  ListenChooseExercise,
  ListenTypeExercise,
  Outcome,
  SayBetterExercise,
  SayExercise,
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

function useMicrophone(onHeard: (alternatives: string[]) => void) {
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [problem, setProblem] = useState<RecognitionProblem | null>(
    canRecognize() ? null : "unsupported",
  );
  const active = useRef<ActiveRecognition | null>(null);
  const heardRef = useRef(onHeard);
  heardRef.current = onHeard;

  const cancel = (): void => {
    active.current?.cancel();
    active.current = null;
    setListening(false);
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
    stopSpeaking();
    setProblem(null);
    setInterim("");
    setListening(true);
    active.current = listenOnce({
      onInterim: setInterim,
      onHeard: (alternatives) => {
        active.current = null;
        setListening(false);
        heardRef.current(alternatives);
      },
      onProblem: (found) => {
        active.current = null;
        setListening(false);
        setProblem(found);
      },
    });
  };

  const finish = (): void => active.current?.finish();

  return {
    listening,
    interim,
    problem,
    blocked: problem !== null && BLOCKING.includes(problem),
    start,
    finish,
  };
}

function MicButton({
  listening,
  onStart,
  onFinish,
  idleLabel,
}: {
  listening: boolean;
  onStart(): void;
  onFinish(): void;
  idleLabel: string;
}) {
  return (
    <button
      type="button"
      className={`mic-btn${listening ? " mic-btn--live" : ""}`}
      onClick={listening ? onFinish : onStart}
      aria-pressed={listening}
    >
      <MicIcon />
      <span>{listening ? "Listening… tap when you finish" : idleLabel}</span>
    </button>
  );
}

const SPEECH_NOTE =
  "Recognition is done by your browser, which sends your voice to its own speech service. This app keeps no audio.";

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

export function Say({ exercise, locked, onSubmit }: ViewProps<SayExercise>) {
  const [grade, setGrade] = useState<SpokenGrade | null>(null);
  const [tries, setTries] = useState(0);

  const mic = useMicrophone((alternatives) => {
    const result = gradeSpoken(exercise.text, alternatives, exercise.watch);
    const attempt = tries + 1;
    setGrade(result);
    setTries(attempt);
    if (result.pass) {
      onSubmit({ status: "correct", explanation: exercise.note, given: result.heard });
    } else if (attempt >= MAX_TRIES) {
      onSubmit({
        status: "incorrect",
        answer: exercise.text,
        given: result.heard,
        explanation: `${missedSummary(result)} ${exercise.note}`,
      });
    }
  });

  const skip = (reason: string): void => onSubmit({ status: "unchecked", explanation: reason });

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

      {grade !== null && !grade.pass && !locked && (
        <div className="notice notice--retry" role="status">
          <p>
            <strong>{missedSummary(grade)}</strong> We heard: “{grade.heard}”
          </p>
          <p>
            Try {MAX_TRIES - tries} more {MAX_TRIES - tries === 1 ? "time" : "times"}. Listen to the
            model first if it helps.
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
          <MicButton
            listening={mic.listening}
            onStart={mic.start}
            onFinish={mic.finish}
            idleLabel={tries === 0 ? "Tap and say it" : "Tap and try again"}
          />
          {mic.listening && (
            <p className="interim" aria-live="off">
              {mic.interim === "" ? "…" : mic.interim}
            </p>
          )}
          <p className="fine">{SPEECH_NOTE}</p>
        </>
      )}

      {!locked && (
        <div className="actions actions--quiet">
          {mic.blocked ? (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() =>
                skip(
                  `Practised without a check, because speech recognition was not available. ${exercise.note}`,
                )
              }
            >
              I said it aloud
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--quiet"
              onClick={() => skip(`Skipped. Speaking was not checked. ${exercise.note}`)}
            >
              I can’t speak right now
            </button>
          )}
        </div>
      )}
    </div>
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
  });

  const check = (event?: FormEvent): void => {
    event?.preventDefault();
    if (locked || text.trim() === "") return;
    // When the answer was spoken, a correct alternative from the recogniser counts.
    const candidates = typing || alternatives.length === 0 ? [text] : alternatives;
    const grades = candidates.map((candidate) => ({
      candidate,
      grade: gradeRephrase(candidate, exercise.required, exercise.banned),
    }));
    const best = grades.find((entry) => entry.grade.correct) ?? grades[0];
    if (best === undefined) return;
    onSubmit(
      best.grade.correct
        ? {
            status: "correct",
            answer: exercise.model,
            explanation: exercise.why,
            given: best.candidate,
            spanish: exercise.spanish,
          }
        : {
            status: "incorrect",
            answer: exercise.model,
            explanation: rephraseExplanation(exercise, best.grade.usedBanned, best.grade.tooShort),
            given: best.candidate,
            spanish: exercise.spanish,
          },
    );
  };

  const useTyping = typing || mic.blocked;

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
            <MicButton
              listening={mic.listening}
              onStart={mic.start}
              onFinish={mic.finish}
              idleLabel={text === "" ? "Tap and say your version" : "Tap and say it again"}
            />
          )}
          {mic.listening && <p className="interim">{mic.interim === "" ? "…" : mic.interim}</p>}
          {!mic.listening && text !== "" && (
            <p className="heard">
              <span className="heard__label">We heard</span> “{text}”
            </p>
          )}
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
            disabled={text.trim() === "" || mic.listening}
          >
            Check
          </button>
          {!mic.blocked && canRecognize() && (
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
