import { useEffect, useMemo, useRef, useState } from "react";
import { useAnnounce } from "../../components/LiveRegion";
import { Link, navigate, ROUTES } from "../../router";
import {
  load,
  localDay,
  recordSession,
  reviewQueue,
  save,
  summarize,
  type SessionInput,
} from "../progress/store";
import {
  Avatar,
  Build,
  Clip,
  Fill,
  ListenChoose,
  ListenType,
  MicCheck,
  Respond,
  Say,
  SayBetter,
  SayWords,
} from "./exercises";
import { LESSON_1 } from "./lesson1";
import { lessonStats, percent, SKILL_LABEL, type Entry } from "./results";
import { canRecognize } from "./speech";
import type { Exercise, Lesson, Outcome, Point } from "./types";

const INSTRUCTION: Record<Exercise["kind"], string> = {
  "listen-choose": "Listen, then choose",
  "listen-type": "Type what you hear",
  say: "Say this sentence",
  "say-words": "Say each word",
  respond: "Answer out loud",
  "say-better": "Say it better",
  build: "Build the sentence",
  fill: "Choose the right words",
};

/** Exercises answered with the voice. */
const SPOKEN_KINDS: ReadonlyArray<Exercise["kind"]> = ["say", "say-words", "respond", "say-better"];

/** A missed exercise comes back once at the end of the session. */
const MAX_ATTEMPTS = 2;

type Mode = "lesson" | "review";

function ExerciseView({
  exercise,
  locked,
  cast,
  onSubmit,
}: {
  exercise: Exercise;
  locked: boolean;
  cast: Lesson["cast"];
  onSubmit(outcome: Outcome): void;
}) {
  const shared = { locked, cast, onSubmit };
  switch (exercise.kind) {
    case "listen-choose":
      return <ListenChoose exercise={exercise} {...shared} />;
    case "listen-type":
      return <ListenType exercise={exercise} {...shared} />;
    case "say":
      return <Say exercise={exercise} {...shared} />;
    case "say-words":
      return <SayWords exercise={exercise} {...shared} />;
    case "respond":
      return <Respond exercise={exercise} {...shared} />;
    case "say-better":
      return <SayBetter exercise={exercise} {...shared} />;
    case "build":
      return <Build exercise={exercise} {...shared} />;
    case "fill":
      return <Fill exercise={exercise} {...shared} />;
  }
}

const HEADLINE: Record<Outcome["status"], string> = {
  correct: "Correct",
  incorrect: "Not quite",
  unchecked: "Practiced, not checked",
};

const TONE_WORD: Record<Point["tone"], string> = {
  good: "Done well",
  fix: "To fix",
  tip: "Tip",
};

const TONE_PATH: Record<Point["tone"], string> = {
  good: "M5 12.5l4.5 4.5L19 7.5",
  fix: "M7 7l10 10M17 7L7 17",
  tip: "M12 17V7m-4.5 4.5L12 7l4.5 4.5",
};

function ToneIcon({ tone }: { tone: Point["tone"] }) {
  return (
    <svg
      className="point__icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={TONE_PATH[tone]} />
    </svg>
  );
}

function Points({
  points,
  onAmend,
}: {
  points: readonly Point[];
  onAmend(outcome: Outcome): void;
}) {
  return (
    <ul className="points">
      {points.map((point, index) => (
        <li key={`${point.title}-${index}`} className={`point point--${point.tone}`}>
          <ToneIcon tone={point.tone} />
          <div className="point__body">
            <p className="point__title">
              <span className="visually-hidden">{TONE_WORD[point.tone]}: </span>
              {point.title}
            </p>
            {point.said !== undefined && (
              <p className="point__words">
                {point.better === undefined ? (
                  <q>{point.said}</q>
                ) : (
                  <>
                    <s>{point.said}</s> → <strong>{point.better}</strong>
                  </>
                )}
              </p>
            )}
            {point.said === undefined && point.better !== undefined && (
              <p className="point__words">
                Add <strong>{point.better}</strong>
              </p>
            )}
            {point.detail !== undefined && <p className="point__detail">{point.detail}</p>}
            {point.overrule !== undefined && (
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  const next = point.overrule?.();
                  if (next !== undefined) onAmend(next);
                }}
              >
                I said this in other words
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Feedback({
  outcome,
  willReturn,
  last,
  onAmend,
  onContinue,
}: {
  outcome: Outcome;
  willReturn: boolean;
  last: boolean;
  onAmend(outcome: Outcome): void;
  onContinue(): void;
}) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => button.current?.focus(), []);

  return (
    <div className={`lesson-feedback lesson-feedback--${outcome.status}`}>
      <h3 className="lesson-feedback__title">{outcome.headline ?? HEADLINE[outcome.status]}</h3>
      {outcome.said !== undefined && (
        <p>
          <span className="lesson-feedback__label">You said</span> “{outcome.said}”
        </p>
      )}
      {outcome.status === "incorrect" && outcome.given !== undefined && (
        <p>
          <span className="lesson-feedback__label">Your answer</span> {outcome.given}
        </p>
      )}
      {outcome.points !== undefined && outcome.points.length > 0 && (
        <Points points={outcome.points} onAmend={onAmend} />
      )}
      {outcome.answer !== undefined && (
        <p>
          <span className="lesson-feedback__label">
            {outcome.open === true
              ? outcome.status === "correct"
                ? "One natural version"
                : "A stronger version"
              : "Correct answer"}
          </span>{" "}
          <strong>{outcome.answer}</strong>
        </p>
      )}
      {outcome.transcript !== undefined && (
        <p>
          <span className="lesson-feedback__label">What was said</span> “{outcome.transcript}”
        </p>
      )}
      {outcome.explanation !== undefined && (
        <div className="coach-note">
          <p className="coach-note__label">{outcome.noteLabel ?? "Coach’s note"}</p>
          <p>{outcome.explanation}</p>
        </div>
      )}
      {outcome.spanish !== undefined && (
        <details className="disclosure">
          <summary>Explicación en español</summary>
          <p lang="es-MX">{outcome.spanish}</p>
        </details>
      )}
      {willReturn && <p className="fine">You will get another try at this one before the end.</p>}
      <button ref={button} type="button" className="btn btn--primary" onClick={onContinue}>
        {last ? "See your results" : "Continue"}
      </button>
    </div>
  );
}

function LineIcon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

const HEADPHONES =
  "M4 14v-2a8 8 0 0 1 16 0v2M4.5 14H6a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4.5A1.5 1.5 0 0 1 3 18.5v-3A1.5 1.5 0 0 1 4.5 14zm15 0H18a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1.5a1.5 1.5 0 0 0 1.5-1.5v-3a1.5 1.5 0 0 0-1.5-1.5z";
const MICROPHONE =
  "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3";

function Intro({ lesson, onStart }: { lesson: Lesson; onStart(): void }) {
  const spoken = lesson.exercises.filter((e) => SPOKEN_KINDS.includes(e.kind)).length;
  const recognizes = canRecognize();
  return (
    <>
      <header className="hero">
        <p className="hero__eyebrow">Executive English · Business Manager · {lesson.unit}</p>
        <h1 className="hero__title" tabIndex={-1}>
          {lesson.title}
        </h1>
        <p className="hero__setting">{lesson.scenario.setting}</p>
        <p className="hero__challenge">{lesson.scenario.challenge}</p>
      </header>

      <div className="lesson-card lesson-intro">
        <h2 className="card-title">In this challenge you’ll practice</h2>
        <ul className="goal-list">
          {lesson.goals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>

        <h2 className="card-title">Who you’ll hear</h2>
        <ul className="cast">
          {Object.entries(lesson.cast).map(([key, member]) => (
            <li key={key}>
              <Avatar member={member} />
              <span className="person__text">
                <span className="person__name">{member.name}</span>
                <span className="person__role">{member.role}</span>
              </span>
            </li>
          ))}
        </ul>

        <dl className="lesson-facts">
          <div>
            <dt>Level</dt>
            <dd>{lesson.level}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{lesson.minutes} minutes</dd>
          </div>
          <div>
            <dt>Activities</dt>
            <dd>{lesson.exercises.length} challenges</dd>
          </div>
        </dl>

        <button type="button" className="btn btn--primary lesson-check" onClick={onStart}>
          Start challenge
        </button>

        <ul className="needs">
          <li>
            <LineIcon path={HEADPHONES} /> Sound on
          </li>
          <li>
            <LineIcon path={MICROPHONE} />{" "}
            {recognizes
              ? `You answer out loud in ${spoken} of them`
              : "Spoken answers are typed here"}
          </li>
        </ul>

        <details className="disclosure">
          <summary>How your voice is handled</summary>
          {recognizes ? (
            <p>
              Speech recognition is your browser’s own. In Chrome and Edge your voice goes to the
              browser’s speech service to be turned into text. This app receives only the text and
              keeps no audio. Your results are saved on this device only.
            </p>
          ) : (
            <p>
              This browser has no speech recognition, so spoken answers cannot be checked here. You
              can type them, or open the challenge in Chrome, Edge or Safari for the full version.
            </p>
          )}
        </details>
      </div>
    </>
  );
}

interface Award {
  xp: number;
  /** First-try share of the previous full lesson, 0 to 100. Null on a first attempt. */
  previous: number | null;
  best: boolean;
  /** False when the browser refused to store the result. */
  saved: boolean;
  /** Mistakes still open after this session, as exercises that can be practiced. */
  toReview: number;
}

function Results({
  lesson,
  exercises,
  log,
  mode,
  award,
  onAgain,
}: {
  lesson: Lesson;
  exercises: readonly Exercise[];
  log: Record<string, Entry>;
  mode: Mode;
  award: Award | null;
  onAgain(): void;
}) {
  const stats = lessonStats(exercises, log);
  const first = percent(stats.firstTry, stats.checked);
  const after = percent(stats.afterReview, stats.checked);
  const toReview = award?.toReview ?? 0;
  const reviewLabel = `Practice my mistakes · about ${Math.max(1, Math.ceil(toReview * 0.75))} min`;

  return (
    <div className="lesson-card lesson-results">
      <p className="eyebrow">{mode === "lesson" ? "Challenge complete" : "Practice complete"}</p>
      <h2 className="lesson-instruction" tabIndex={-1} id="results-title">
        {mode === "lesson" ? lesson.title : "Your mistakes, practiced"}
      </h2>
      {mode === "lesson" && <p>{lesson.recap}</p>}

      <dl className="stat-tiles">
        <div>
          <dt>Right the first time</dt>
          <dd>
            <span className="numeral">{first}%</span>
            <span className="stat-tiles__detail">
              {stats.firstTry} of {stats.checked}
            </span>
          </dd>
        </div>
        <div>
          <dt>After your second try</dt>
          <dd>
            <span className="numeral">{after}%</span>
            <span className="stat-tiles__detail">
              {stats.afterReview} of {stats.checked}
            </span>
          </dd>
        </div>
        <div>
          <dt>Mistakes corrected</dt>
          <dd>
            <span className="numeral">{stats.corrected}</span>
            <span className="stat-tiles__detail">of {stats.missed.length}</span>
          </dd>
        </div>
        <div>
          <dt>Practice points</dt>
          <dd>
            <span className="numeral">+{award?.xp ?? 0}</span>
            <span className="stat-tiles__detail">XP</span>
          </dd>
        </div>
      </dl>

      {mode === "lesson" && award !== null && award.previous !== null && (
        <p className="result-compare">
          {award.best
            ? `A new personal best. Last time you had ${award.previous}% right the first time.`
            : `Last time you had ${award.previous}% right the first time.`}
        </p>
      )}
      {award !== null && award.xp === 0 && (
        <p className="fine">
          Practice points come from the first time you complete a challenge, and from mistakes you
          get right in practice (up to four a day).
        </p>
      )}
      {stats.unchecked > 0 && (
        <p className="fine">
          {stats.unchecked} speaking {stats.unchecked === 1 ? "exercise was" : "exercises were"}{" "}
          practiced without a check, so {stats.unchecked === 1 ? "it is" : "they are"} not counted.
        </p>
      )}
      {award !== null && !award.saved && (
        <p className="fine">
          This browser would not store your result, so it will not appear on your home screen.
        </p>
      )}

      {mode === "lesson" && (stats.strongest !== null || stats.priority !== null) && (
        <div className="insights">
          {stats.strongest !== null && (
            <section className="insight insight--strong">
              <h3 className="insight__label">Your strongest skill</h3>
              <p className="insight__title">{SKILL_LABEL[stats.strongest.skill]}</p>
              <p>
                {stats.strongest.right} of {stats.strongest.total} right the first time.
              </p>
            </section>
          )}
          {stats.priority !== null && (
            <section className="insight insight--next">
              <h3 className="insight__label">Your next priority</h3>
              <p className="insight__title">{SKILL_LABEL[stats.priority.row.skill]}</p>
              <p>{stats.priority.focuses.join(" · ")}</p>
            </section>
          )}
        </div>
      )}

      {mode === "lesson" && (
        <section aria-labelledby="takeaways-title">
          <h3 className="card-title" id="takeaways-title">
            Three lines to use at work tomorrow
          </h3>
          <ul className="takeaways">
            {lesson.takeaways.map((line) => (
              <li key={line}>
                <Clip text={line} compact />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="actions">
        {toReview > 0 && mode === "lesson" && (
          <Link to={ROUTES.review.path} className="btn btn--primary">
            {reviewLabel}
          </Link>
        )}
        {toReview > 0 && mode === "review" && (
          <button type="button" className="btn btn--primary" onClick={onAgain}>
            {reviewLabel}
          </button>
        )}
        <Link
          to={ROUTES.home.path}
          className={`btn ${toReview > 0 ? "btn--quiet" : "btn--primary"}`}
        >
          Back to your training
        </Link>
        {mode === "lesson" && (
          <button type="button" className="btn btn--quiet" onClick={onAgain}>
            Do this challenge again
          </button>
        )}
      </div>

      {stats.missed.length > 0 && (
        <details className="disclosure">
          <summary>What you missed the first time ({stats.missed.length})</summary>
          <ul className="mistakes">
            {stats.missed.map((exercise) => (
              <li key={exercise.id}>
                <span className="mistakes__focus">{exercise.focus}</span>
                <span>{log[exercise.id]?.answer}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
      {mode === "lesson" && (
        <details className="disclosure">
          <summary>All phrases from this challenge ({lesson.phrases.length})</summary>
          <dl className="phrases">
            {lesson.phrases.map((item) => (
              <div key={item.phrase}>
                <dt>{item.phrase}</dt>
                <dd>{item.meaning}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </div>
  );
}

function Session({ mode, onAgain }: { mode: Mode; onAgain(): void }) {
  const lesson = LESSON_1;
  const announce = useAnnounce();

  // A review session is the exercises behind the learner's open mistakes, read once on arrival.
  const exercises = useMemo<readonly Exercise[]>(() => {
    if (mode === "lesson") return lesson.exercises;
    return reviewQueue(load()).flatMap((id) =>
      lesson.exercises.filter((exercise) => exercise.id === id),
    );
  }, [mode, lesson]);
  const total = exercises.length;

  // intro → microphone check (only where speech recognition exists) → exercises
  const [stage, setStage] = useState<"intro" | "mic" | "run">(mode === "lesson" ? "intro" : "run");
  const started = stage === "run";
  const [queue, setQueue] = useState<number[]>(() => exercises.map((_, i) => i));
  const [cursor, setCursor] = useState(0);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [log, setLog] = useState<Record<string, Entry>>({});
  const [slips, setSlips] = useState<SessionInput["slips"]>([]);
  const [award, setAward] = useState<Award | null>(null);
  const [leaving, setLeaving] = useState(false);
  const recorded = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const index = queue[cursor];
  const exercise = index === undefined ? undefined : exercises[index];
  const finished = started && total > 0 && exercise === undefined;

  // Each new exercise, and the results screen, takes focus at its heading.
  useEffect(() => {
    if (stage === "intro") return;
    if (finished) document.getElementById("results-title")?.focus();
    else heading.current?.focus();
  }, [stage, cursor, finished]);

  // A finished session is written to this device once.
  useEffect(() => {
    if (!finished || recorded.current) return;
    recorded.current = true;
    const day = localDay();
    const before = load();
    const after = recordSession(before, {
      lessonId: lesson.id,
      kind: mode,
      day,
      items: exercises.flatMap((item) => {
        const entry = log[item.id];
        if (entry === undefined) return [];
        return [
          {
            exerciseId: item.id,
            label: item.focus,
            fix: entry.answer ?? "",
            first: entry.first,
            final: entry.last,
          },
        ];
      }),
      slips,
      hadOpenAnswers: exercises.some(
        (item) => item.kind === "respond" && log[item.id]?.first !== "unchecked",
      ),
    });
    const saved = save(after);
    const was = summarize(before, day, [lesson.id]);
    const now = summarize(after, day, [lesson.id]);
    const lastLesson = was.lessons[was.lessons.length - 1];
    const mine = now.lessons[now.lessons.length - 1];
    setAward({
      xp: now.xp - was.xp,
      previous: lastLesson === undefined ? null : percent(lastLesson.firstTry, lastLesson.checked),
      best:
        mode === "lesson" &&
        mine !== undefined &&
        was.best !== null &&
        mine.firstTry / mine.checked > was.best,
      saved,
      toReview: reviewQueue(after).length,
    });
  }, [finished, exercises, lesson, log, mode, slips]);

  const attemptsSoFar = exercise === undefined ? 0 : (log[exercise.id]?.attempts ?? 0);
  const willReturn = outcome?.status === "incorrect" && attemptsSoFar < MAX_ATTEMPTS;
  const done = exercises.filter((e) => {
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
    const found = result.slips ?? [];
    if (found.length > 0) {
      setSlips((previous) => [
        ...previous,
        ...found.filter((slip) => !previous.some((known) => known.id === slip.id)),
      ]);
    }
    const headline = result.headline ?? HEADLINE[result.status];
    const answer =
      result.answer !== undefined && result.status === "incorrect" && result.open !== true
        ? `Correct answer: ${result.answer}. `
        : "";
    announce(`${headline}. ${answer}${result.explanation ?? ""}`);
  };

  /** The learner overruled a "not found" point: the same attempt, judged again. */
  const amend = (result: Outcome): void => {
    if (exercise === undefined) return;
    setOutcome(result);
    setLog((previous) => {
      const entry = previous[exercise.id];
      if (entry === undefined) return previous;
      return {
        ...previous,
        [exercise.id]: {
          ...entry,
          first: entry.attempts === 1 ? result.status : entry.first,
          last: result.status,
        },
      };
    });
    announce(result.headline ?? HEADLINE[result.status]);
  };

  const next = (): void => {
    if (index !== undefined && willReturn) setQueue((previous) => [...previous, index]);
    setOutcome(null);
    setCursor((previous) => previous + 1);
  };

  if (mode === "review" && total === 0) {
    return (
      <div className="lesson">
        <header className="lesson-header">
          <p className="eyebrow">Practice my mistakes</p>
          <h1 className="page-title" tabIndex={-1}>
            Nothing to practice yet
          </h1>
        </header>
        <div className="lesson-card">
          <p>
            Your mistakes are collected here as you work through a challenge. Each one stays until
            you get it right twice in a row.
          </p>
          <div className="actions">
            <Link to={ROUTES.home.path} className="btn btn--primary">
              Back to your training
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="lesson">
      {stage === "intro" ? (
        <Intro lesson={lesson} onStart={() => setStage(canRecognize() ? "mic" : "run")} />
      ) : (
        <header className="lesson-header lesson-header--compact">
          <h1 className="lesson-header__title" tabIndex={-1}>
            {mode === "lesson" ? lesson.title : "Practice my mistakes"}
          </h1>
        </header>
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
              aria-label="Progress in this session"
            />
            <span className="lesson-count">
              {done} / {total}
            </span>
            <button type="button" className="text-link" onClick={() => setLeaving(true)}>
              Exit
            </button>
          </div>
          {leaving && (
            <div className="notice notice--retry" role="group" aria-label="Leave this session?">
              <p>Leave now? Your answers in this session will not be saved.</p>
              <div className="actions">
                <button type="button" className="btn btn--quiet" onClick={() => setLeaving(false)}>
                  Keep going
                </button>
                <button
                  type="button"
                  className="btn btn--quiet"
                  onClick={() => navigate(ROUTES.home.path)}
                >
                  Leave
                </button>
              </div>
            </div>
          )}
          <section className="lesson-card" aria-labelledby="exercise-title">
            {exercise.scene !== undefined && <p className="scene">{exercise.scene}</p>}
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
              cast={lesson.cast}
              onSubmit={submit}
            />
            {outcome !== null && (
              <Feedback
                outcome={outcome}
                willReturn={willReturn}
                last={cursor + 1 >= queue.length && !willReturn}
                onAmend={amend}
                onContinue={next}
              />
            )}
          </section>
        </>
      )}

      {finished && (
        <Results
          lesson={lesson}
          exercises={exercises}
          log={log}
          mode={mode}
          award={award}
          onAgain={onAgain}
        />
      )}
    </div>
  );
}

/** One lesson, or one round of practice on logged mistakes. "Again" starts a fresh session. */
export function LessonScreen({ mode = "lesson" }: { mode?: Mode }) {
  const [run, setRun] = useState(0);
  return <Session key={`${mode}-${run}`} mode={mode} onAgain={() => setRun(run + 1)} />;
}
