import { useEffect, useRef, useState } from "react";
import { useAnnounce } from "../../components/LiveRegion";
import {
  Build,
  ListenChoose,
  ListenType,
  MicCheck,
  Respond,
  Say,
  SayBetter,
  SayWords,
} from "./exercises";
import { LESSON_1 } from "./lesson1";
import { canRecognize } from "./speech";
import type { Exercise, Lesson, Outcome, Skill } from "./types";

const SKILL_LABEL: Record<Skill, string> = {
  listening: "Listening",
  speaking: "Speaking",
  vocabulary: "Vocabulary",
  grammar: "Grammar",
};

const INSTRUCTION: Record<Exercise["kind"], string> = {
  "listen-choose": "Listen, then choose",
  "listen-type": "Type what you hear",
  say: "Say this sentence",
  "say-words": "Say each word",
  respond: "Answer out loud",
  "say-better": "Say it better",
  build: "Build the sentence",
};

/** Exercises answered with the voice. */
const SPOKEN_KINDS: ReadonlyArray<Exercise["kind"]> = ["say", "say-words", "respond", "say-better"];

/** A missed exercise comes back once at the end of the lesson. */
const MAX_ATTEMPTS = 2;

interface Entry {
  first: Outcome["status"];
  last: Outcome["status"];
  attempts: number;
  /** The right answer, kept for the mistakes list. */
  answer?: string;
}

function ExerciseView({
  exercise,
  locked,
  onSubmit,
}: {
  exercise: Exercise;
  locked: boolean;
  onSubmit(outcome: Outcome): void;
}) {
  switch (exercise.kind) {
    case "listen-choose":
      return <ListenChoose exercise={exercise} locked={locked} onSubmit={onSubmit} />;
    case "listen-type":
      return <ListenType exercise={exercise} locked={locked} onSubmit={onSubmit} />;
    case "say":
      return <Say exercise={exercise} locked={locked} onSubmit={onSubmit} />;
    case "say-words":
      return <SayWords exercise={exercise} locked={locked} onSubmit={onSubmit} />;
    case "respond":
      return <Respond exercise={exercise} locked={locked} onSubmit={onSubmit} />;
    case "say-better":
      return <SayBetter exercise={exercise} locked={locked} onSubmit={onSubmit} />;
    case "build":
      return <Build exercise={exercise} locked={locked} onSubmit={onSubmit} />;
  }
}

const HEADLINE: Record<Outcome["status"], string> = {
  correct: "Correct",
  incorrect: "Not quite",
  unchecked: "Practised, not checked",
};

function Feedback({
  outcome,
  willReturn,
  last,
  onContinue,
}: {
  outcome: Outcome;
  willReturn: boolean;
  last: boolean;
  onContinue(): void;
}) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => button.current?.focus(), []);

  return (
    <div className={`lesson-feedback lesson-feedback--${outcome.status}`}>
      <h3 className="lesson-feedback__title">{HEADLINE[outcome.status]}</h3>
      {outcome.said !== undefined && (
        <p>
          <span className="lesson-feedback__label">You said</span> “{outcome.said}”
        </p>
      )}
      {outcome.checks !== undefined && outcome.checks.length > 0 && (
        <ul className="checks">
          {outcome.checks.map((item) => (
            <li key={item.label} className={item.ok ? "checks__ok" : "checks__miss"}>
              <strong>{item.label}</strong>
              {item.detail !== undefined && <span>{item.detail}</span>}
            </li>
          ))}
        </ul>
      )}
      {outcome.fixes !== undefined && outcome.fixes.length > 0 && (
        <div>
          <span className="lesson-feedback__label">Fix these</span>
          <ul className="fixes">
            {outcome.fixes.map((fix) => (
              <li key={fix.said}>
                <s>{fix.said}</s> → {fix.better}
              </li>
            ))}
          </ul>
        </div>
      )}
      {outcome.status === "incorrect" && outcome.given !== undefined && (
        <p>
          <span className="lesson-feedback__label">Your answer</span> {outcome.given}
        </p>
      )}
      {outcome.answer !== undefined && (
        <p>
          <span className="lesson-feedback__label">
            {outcome.status === "incorrect" && outcome.open !== true
              ? "Correct answer"
              : "One natural version"}
          </span>{" "}
          <strong>{outcome.answer}</strong>
        </p>
      )}
      {outcome.transcript !== undefined && (
        <p>
          <span className="lesson-feedback__label">What was said</span> “{outcome.transcript}”
        </p>
      )}
      <p>{outcome.explanation}</p>
      {outcome.spanish !== undefined && (
        <details className="disclosure">
          <summary>Explicación en español</summary>
          <p lang="es-MX">{outcome.spanish}</p>
        </details>
      )}
      {willReturn && <p className="fine">This one comes back at the end of the lesson.</p>}
      <button ref={button} type="button" className="btn btn--primary" onClick={onContinue}>
        {last ? "See your results" : "Continue"}
      </button>
    </div>
  );
}

function Intro({ lesson, onStart }: { lesson: Lesson; onStart(): void }) {
  const speaking = lesson.exercises.filter((e) => SPOKEN_KINDS.includes(e.kind));
  const listening = lesson.exercises.filter((e) => e.skill === "listening");
  return (
    <div className="lesson-card lesson-intro">
      <p className="lede">{lesson.summary}</p>
      <ul className="lesson-facts">
        <li>
          <strong>{lesson.exercises.length}</strong> exercises
        </li>
        <li>
          <strong>{listening.length}</strong> listening
        </li>
        <li>
          <strong>{speaking.length}</strong> speaking
        </li>
        <li>
          about <strong>{lesson.minutes}</strong> minutes
        </li>
      </ul>
      <p>
        Use headphones or a quiet room. Nothing is shown before you hear it, and the right answer
        never repeats the speaker’s words.
      </p>
      {canRecognize() ? (
        <p className="fine">
          You speak in {speaking.length} of them: sentences to read aloud, single words, and
          questions you answer in your own words. Speech recognition is your browser’s. In Chrome
          and Edge your voice goes to the browser’s speech service to be recognised. This app keeps
          no audio and saves nothing.
        </p>
      ) : (
        <div className="notice notice--retry">
          <p>
            This browser has no speech recognition, so speaking exercises cannot be checked here.
            Open the lesson in Chrome, Edge or Safari for the full version.
          </p>
        </div>
      )}
      <button type="button" className="btn btn--primary lesson-check" onClick={onStart}>
        Start lesson
      </button>
    </div>
  );
}

function Results({
  lesson,
  log,
  onRestart,
}: {
  lesson: Lesson;
  log: Record<string, Entry>;
  onRestart(): void;
}) {
  const checked = lesson.exercises.filter((e) => log[e.id]?.first !== "unchecked");
  const firstTry = checked.filter((e) => log[e.id]?.first === "correct").length;
  const unchecked = lesson.exercises.length - checked.length;
  const missed = lesson.exercises.filter((e) => log[e.id]?.first === "incorrect");
  const skills = (Object.keys(SKILL_LABEL) as Skill[])
    .map((skill) => {
      const items = checked.filter((e) => e.skill === skill);
      return {
        skill,
        total: items.length,
        right: items.filter((e) => log[e.id]?.first === "correct").length,
      };
    })
    .filter((row) => row.total > 0);

  return (
    <div className="lesson-card lesson-results">
      <p className="eyebrow">Lesson complete</p>
      <h2 className="lesson-instruction" tabIndex={-1} id="results-title">
        {firstTry} of {checked.length} right the first time
      </h2>
      {unchecked > 0 && (
        <p className="fine">
          {unchecked} speaking {unchecked === 1 ? "exercise was" : "exercises were"} practised
          without a check, so {unchecked === 1 ? "it is" : "they are"} not counted.
        </p>
      )}
      <ul className="skill-results">
        {skills.map((row) => (
          <li key={row.skill}>
            <span>{SKILL_LABEL[row.skill]}</span>
            <strong>
              {row.right} of {row.total}
            </strong>
          </li>
        ))}
      </ul>

      {missed.length > 0 && (
        <section aria-labelledby="mistakes-title">
          <h3 className="card-title" id="mistakes-title">
            Review these before your next meeting
          </h3>
          <ul className="mistakes">
            {missed.map((exercise) => (
              <li key={exercise.id}>
                <span className="mistakes__focus">{exercise.focus}</span>
                <span>{log[exercise.id]?.answer}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="phrases-title">
        <h3 className="card-title" id="phrases-title">
          Phrases from this lesson
        </h3>
        <dl className="phrases">
          {lesson.phrases.map((item) => (
            <div key={item.phrase}>
              <dt>{item.phrase}</dt>
              <dd>{item.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="actions">
        <button type="button" className="btn btn--primary" onClick={onRestart}>
          Practise again
        </button>
      </div>
    </div>
  );
}

export function LessonScreen() {
  const lesson = LESSON_1;
  const announce = useAnnounce();
  const total = lesson.exercises.length;

  // intro → microphone check (only where speech recognition exists) → exercises
  const [stage, setStage] = useState<"intro" | "mic" | "run">("intro");
  const started = stage === "run";
  const [queue, setQueue] = useState<number[]>(() => lesson.exercises.map((_, i) => i));
  const [cursor, setCursor] = useState(0);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [log, setLog] = useState<Record<string, Entry>>({});
  const heading = useRef<HTMLHeadingElement>(null);

  const index = queue[cursor];
  const exercise = index === undefined ? undefined : lesson.exercises[index];
  const finished = started && exercise === undefined;

  // Each new exercise, and the results screen, takes focus at its heading.
  useEffect(() => {
    if (stage === "intro") return;
    if (finished) document.getElementById("results-title")?.focus();
    else heading.current?.focus();
  }, [stage, cursor, finished]);

  const attemptsSoFar = exercise === undefined ? 0 : (log[exercise.id]?.attempts ?? 0);
  const willReturn = outcome?.status === "incorrect" && attemptsSoFar < MAX_ATTEMPTS;
  const done = lesson.exercises.filter((e) => {
    const entry = log[e.id];
    return entry !== undefined && (entry.last !== "incorrect" || entry.attempts >= MAX_ATTEMPTS);
  }).length;

  const submit = (result: Outcome): void => {
    if (exercise === undefined || outcome !== null) return;
    setOutcome(result);
    setLog((previous) => {
      const entry = previous[exercise.id];
      const answer = result.answer ?? entry?.answer;
      return {
        ...previous,
        [exercise.id]: {
          first: entry?.first ?? result.status,
          last: result.status,
          attempts: (entry?.attempts ?? 0) + 1,
          ...(answer === undefined ? {} : { answer }),
        },
      };
    });
    announce(
      `${HEADLINE[result.status]}. ${result.answer !== undefined && result.status === "incorrect" ? `Correct answer: ${result.answer}. ` : ""}${result.explanation}`,
    );
  };

  const next = (): void => {
    if (index !== undefined && willReturn) setQueue((previous) => [...previous, index]);
    setOutcome(null);
    setCursor((previous) => previous + 1);
  };

  const restart = (): void => {
    setQueue(lesson.exercises.map((_, i) => i));
    setCursor(0);
    setOutcome(null);
    setLog({});
    setStage("intro");
  };

  return (
    <div className="lesson">
      <header className="lesson-header">
        <p className="eyebrow">{lesson.unit}</p>
        <h1 className="page-title" tabIndex={-1}>
          {lesson.title}
        </h1>
      </header>

      {stage === "intro" && (
        <Intro lesson={lesson} onStart={() => setStage(canRecognize() ? "mic" : "run")} />
      )}

      {stage === "mic" && (
        <section className="lesson-card" aria-labelledby="mic-check-title">
          <p className="eyebrow">Before you start</p>
          <h2 className="lesson-instruction" id="mic-check-title" tabIndex={-1} ref={heading}>
            Microphone check
          </h2>
          <MicCheck onDone={() => setStage("run")} />
        </section>
      )}

      {started && !finished && exercise !== undefined && (
        <>
          <div className="lesson-top">
            <progress
              className="lesson-progress"
              max={total}
              value={done}
              aria-label="Lesson progress"
            />
            <span className="lesson-count">
              {done} / {total}
            </span>
            <button type="button" className="text-link" onClick={restart}>
              Restart
            </button>
          </div>
          <section className="lesson-card" aria-labelledby="exercise-title">
            <p className="eyebrow">
              {SKILL_LABEL[exercise.skill]} · {exercise.focus}
            </p>
            <h2 className="lesson-instruction" id="exercise-title" tabIndex={-1} ref={heading}>
              {INSTRUCTION[exercise.kind]}
            </h2>
            <ExerciseView
              key={`${exercise.id}-${cursor}`}
              exercise={exercise}
              locked={outcome !== null}
              onSubmit={submit}
            />
            {outcome !== null && (
              <Feedback
                outcome={outcome}
                willReturn={willReturn}
                last={cursor + 1 >= queue.length && !willReturn}
                onContinue={next}
              />
            )}
          </section>
        </>
      )}

      {finished && <Results lesson={lesson} log={log} onRestart={restart} />}
    </div>
  );
}
