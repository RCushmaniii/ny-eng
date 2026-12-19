import { preference } from "./drills";
import { useState } from "react";
import { weekOf } from "../../domain/progress";
import { Link, ROUTES } from "../../router";
import { LESSON_1 } from "../lesson/lesson1";
import { saveDraft, readDraft } from "../lesson/session";
import { percent } from "../lesson/results";
import {
  listMistakes,
  dayStreak,
  load,
  localDay,
  mistakeStatus,
  reset,
  reviewQueue,
  summarize,
  WEEKLY_GOAL,
  type MistakeStatus,
  type Progress,
} from "../progress/store";

const STATUS_LABEL: Record<MistakeStatus, string> = {
  practice: "Needs practice",
  improving: "Improving",
  mastered: "Recalled twice",
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const ROUND_NAME: Record<string, string> = {
  lesson: "Challenge 1",
  practice: "Quick practice",
  review: "Mistake review",
};
/** "2026-12-19" as "Sat, Dec 19". Built from the parts so the time zone cannot move the day. */
function shortDay(day: string): string {
  const [year, month, date] = day.split("-").map(Number);
  if (!year || !month || !date) return day;
  return new Date(year, month - 1, date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
const DAY_MS = 86_400_000;

/** The seven days of this week, Monday first, each marked when the learner practiced. */
function weekDays(progress: Progress, today: string): Array<{ label: string; state: string }> {
  const start = Date.parse(`${weekOf(today).start}T00:00:00Z`);
  const practiced = new Set(progress.events.map((event) => event.day));
  return WEEKDAYS.map((label, offset) => {
    const day = new Date(start + offset * DAY_MS).toISOString().slice(0, 10);
    const state = practiced.has(day) ? "done" : day === today ? "today" : "open";
    return { label, state };
  });
}

/**
 * Where am I, how am I doing, what should I work on, what do I do next. Every number here comes
 * from this device's own record. Before the first session there is nothing to show, and the
 * screen says so instead of inventing progress.
 */
export function HomeScreen() {
  const lesson = LESSON_1;
  const [progress, setProgress] = useState<Progress>(() => load());
  const [confirming, setConfirming] = useState(false);
  const today = localDay();
  const summary = summarize(progress, today, [lesson.id]);
  const weekdays = preference("weekdays");
  const streak = dayStreak(progress.events, today, weekdays);
  const mistakes = listMistakes(progress);
  const queue = reviewQueue(progress);
  const last = summary.lessons[summary.lessons.length - 1];
  const [pending, setPending] = useState(() => Object.keys(readDraft()).length);
  const rounds = progress.sessions.filter((s) => s.kind === "lesson").length;
  const started = progress.sessions.length > 0;
  const open = mistakes.filter((entry) => mistakeStatus(entry) !== "mastered").length;

  return (
    <div className="home wrap">
      <header className="page-header">
        <p className="eyebrow">New York English · Executive Learning Course</p>
        <h1 className="page-title" tabIndex={-1}>
          Your progress
        </h1>
      </header>

      <section className="hero hero--card" aria-labelledby="next-title">
        <p className="hero__eyebrow">
          {last === undefined ? "Start here" : "Challenge 1"} · {lesson.unit}
        </p>
        <h2 className="hero__title" id="next-title">
          {lesson.title}
        </h2>
        <p className="hero__setting">{lesson.scenario.challenge}</p>
        <p className="hero__facts">
          {lesson.level} · {lesson.minutes} minutes · {lesson.exercises.length} activities
        </p>
        {last !== undefined && (
          <p className="hero__facts">
            Last time: {percent(last.firstTry, last.checked)}% right the first time
            {summary.best !== null && summary.lessons.length > 1
              ? ` · best full round: ${Math.round(summary.best * 100)}%`
              : ""}
          </p>
        )}
        <div className="actions">
          <Link to={pending ? "/lesson?resume" : ROUTES.lesson.path} className="btn btn--light">
            {pending
              ? (rounds ? "Resume round " + (rounds + 1) + " · " : "Resume challenge · ") +
                pending +
                " of " +
                lesson.exercises.length
              : last === undefined
                ? "Start challenge"
                : "Practice again"}
          </Link>
        </div>
      </section>

      <section className="lesson-card" aria-labelledby="week-title">
        <h2 className="card-title" id="week-title">
          This week
        </h2>
        <ol className="week" aria-label="Practice days this week">
          {weekDays(progress, today).map((day) => (
            <li key={day.label} className={`week__day week__day--${day.state}`}>
              <span className="week__dot" aria-hidden="true" />
              <span>{day.label}</span>
              <span className="visually-hidden">
                {day.state === "done" ? ": practiced" : day.state === "today" ? ": today" : ""}
              </span>
            </li>
          ))}
        </ol>
        <dl className="stat-tiles">
          <div>
            <dt>Practice days</dt>
            <dd>
              <span className="numeral">{summary.week.activeDays}</span>
              <span className="stat-tiles__detail">of {WEEKLY_GOAL} this week</span>
            </dd>
          </div>
          <div>
            <dt>{weekdays ? "Weekday streak" : "Days in a row"}</dt>
            <dd>
              <span className="numeral">{streak}</span>
              <span className="stat-tiles__detail">{streak === 1 ? "day" : "days"}</span>
            </dd>
          </div>
          <div className="reward">
            <dt>Practice points</dt>
            <dd>
              <span className="numeral">{summary.xp}</span>
              <span className="stat-tiles__detail">XP</span>
            </dd>
          </div>
        </dl>
        {!started && (
          <p className="fine">Nothing here yet. Your first challenge puts today on the board.</p>
        )}
        {started && summary.week.goalMet && (
          <p className="fine">Weekly goal met: {WEEKLY_GOAL} practice days.</p>
        )}
      </section>

      {last?.skills && (
        <section className="lesson-card">
          <h2 className="card-title">First try by skill</h2>
          <p>Last scored round · {last.afterReview - last.firstTry} recovered</p>
          {Object.entries(last.skills).map(([key, row]) => (
            <div className="skill-line" key={key}>
              <span>{key}</span>
              <progress aria-label={key} max={row.total} value={row.right} />
              <b>
                {row.right}/{row.total}
              </b>
            </div>
          ))}
          <p>
            {last.firstTry === last.checked && last.checked === lesson.exercises.length
              ? "Clean first round"
              : last.afterReview > last.firstTry
                ? "Recovery earned"
                : "Previous round finished"}
          </p>
        </section>
      )}
      <section className="lesson-card mistake-list" aria-labelledby="mistakes-title">
        <h2 className="card-title" id="mistakes-title">
          Your mistakes
        </h2>
        {mistakes.length === 0 ? (
          <p>
            {started
              ? "Nothing is waiting for review."
              : "This is your personal list. Missed activities appear here after a session."}
          </p>
        ) : (
          <>
            <p>
              {open === 0
                ? "All caught up. New mistakes will appear here as you practice."
                : "Recall an answer on two later days to retire it from review."}
            </p>
            <ul className="mistake-log">
              {mistakes.map((entry) => {
                const status = mistakeStatus(entry);
                return (
                  <li key={entry.key} className={`mistake-log__item mistake-log__item--${status}`}>
                    <div>
                      <p className="mistake-log__label">
                        {entry.label}
                        {entry.flagged ? " · Self-review" : ""}
                      </p>
                      {entry.topics?.length ? <small>{entry.topics.join(" · ")}</small> : null}
                      {entry.fix !== "" && <p className="mistake-log__fix">{entry.fix}</p>}
                    </div>
                    <p className="mistake-log__meta">
                      <span className="mistake-log__status">{STATUS_LABEL[status]}</span>
                      <span>
                        missed {entry.misses} {entry.misses === 1 ? "time" : "times"}
                      </span>
                    </p>
                  </li>
                );
              })}
            </ul>
            {queue.length > 0 && (
              <div className="actions">
                <Link to={ROUTES.review.path} className="btn btn--primary">
                  Practice my mistakes · about {Math.max(1, Math.ceil(queue.length * 0.75))} min
                </Link>
              </div>
            )}
          </>
        )}
      </section>

      <section className="lesson-card" aria-labelledby="path-title">
        <h2 className="card-title" id="path-title">
          {lesson.unit}
        </h2>
        <ol className="path">
          <li className={`path__step path__step--${last === undefined ? "now" : "done"}`}>
            <span className="path__marker" aria-hidden="true" />
            <span>
              <span className="path__name">{lesson.title}</span>
              <span className="path__state">
                {last === undefined ? "Ready" : `Completed ${summary.lessons.length}×`}
              </span>
            </span>
          </li>
          <li className="path__step path__step--later">
            <span className="path__marker" aria-hidden="true" />
            <span>
              <span className="path__name">Next challenge</span>
              <span className="path__state">One challenge is available in this pilot.</span>
            </span>
          </li>
        </ol>
      </section>

      {started && (
        <section className="lesson-card">
          <h2>Performance history</h2>
          {progress.sessions
            .slice(-8)
            .reverse()
            .map((r, i) => (
              <div key={i}>
                {shortDay(r.day)} · {ROUND_NAME[r.kind] ?? "Practice"} ·{" "}
                {r.checked
                  ? r.firstTry + " of " + r.checked + " right the first time"
                  : "Nothing scored"}
                {r.afterReview > r.firstTry
                  ? " · " + (r.afterReview - r.firstTry) + " corrected on a second try"
                  : ""}
              </div>
            ))}
          <p className="fine">
            XP rewards practice. Recall measures this activity. Skill mastery requires independent
            success in different situations.
          </p>
        </section>
      )}
      <footer className="home__footer">
        <p className="fine">Saved only in this browser. Clearing site data erases your progress.</p>
        {(started || pending > 0) && !confirming && (
          <button type="button" className="text-link" onClick={() => setConfirming(true)}>
            Reset my progress
          </button>
        )}
        {confirming && (
          <div className="notice notice--retry" role="group" aria-label="Reset my progress?">
            <p>Erase your current round, history, points and saved reviews from this browser?</p>
            <div className="actions">
              <button type="button" className="btn btn--quiet" onClick={() => setConfirming(false)}>
                Keep them
              </button>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  reset();
                  saveDraft();
                  setPending(0);
                  setProgress(load());
                  setConfirming(false);
                }}
              >
                Erase
              </button>
            </div>
          </div>
        )}
      </footer>
    </div>
  );
}
