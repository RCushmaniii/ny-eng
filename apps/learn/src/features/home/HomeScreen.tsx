import { useState } from "react";
import { weekOf } from "../../domain/progress";
import { Link, ROUTES } from "../../router";
import { LESSON_1 } from "../lesson/lesson1";
import { percent } from "../lesson/results";
import {
  listMistakes,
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
  mastered: "Mastered",
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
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
  const mistakes = listMistakes(progress);
  const queue = reviewQueue(progress);
  const last = summary.lessons[summary.lessons.length - 1];
  const started = progress.sessions.length > 0;
  const open = mistakes.filter((entry) => mistakeStatus(entry) !== "mastered").length;

  return (
    <div className="home">
      <header className="page-header">
        <p className="eyebrow">Executive English · Business Manager</p>
        <h1 className="page-title" tabIndex={-1}>
          Your training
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
          {lesson.level} · {lesson.minutes} minutes · {lesson.exercises.length} challenges
        </p>
        {last !== undefined && (
          <p className="hero__facts">
            Last time: {percent(last.firstTry, last.checked)}% right the first time
            {summary.best !== null && summary.lessons.length > 1
              ? ` · best: ${Math.round(summary.best * 100)}%`
              : ""}
          </p>
        )}
        <div className="actions">
          <Link to={ROUTES.lesson.path} className="btn btn--light">
            {last === undefined ? "Start challenge" : "Do it again and beat your score"}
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
            <dt>Days in a row</dt>
            <dd>
              <span className="numeral">{summary.streak}</span>
              <span className="stat-tiles__detail">{summary.streak === 1 ? "day" : "days"}</span>
            </dd>
          </div>
          <div>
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

      <section className="lesson-card" aria-labelledby="mistakes-title">
        <h2 className="card-title" id="mistakes-title">
          Your mistakes
        </h2>
        {mistakes.length === 0 ? (
          <p>
            {started
              ? "Nothing logged. Every answer in your last session was right the first time."
              : "This is your personal list. Each mistake you make in a challenge is kept here until you get it right twice in a row."}
          </p>
        ) : (
          <>
            <p>
              {open === 0
                ? "All mastered. New mistakes will appear here as you practice."
                : "Each one stays until you get it right twice in a row."}
            </p>
            <ul className="mistake-log">
              {mistakes.map((entry) => {
                const status = mistakeStatus(entry);
                return (
                  <li key={entry.key} className={`mistake-log__item mistake-log__item--${status}`}>
                    <div>
                      <p className="mistake-log__label">{entry.label}</p>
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
              <span className="path__state">Being written. This preview has one.</span>
            </span>
          </li>
        </ol>
      </section>

      <footer className="home__footer">
        <p className="fine">Saved on this device only. No account.</p>
        {started && !confirming && (
          <button type="button" className="text-link" onClick={() => setConfirming(true)}>
            Reset my progress
          </button>
        )}
        {confirming && (
          <div className="notice notice--retry" role="group" aria-label="Reset my progress?">
            <p>Erase your practice days, points and mistakes from this device?</p>
            <div className="actions">
              <button type="button" className="btn btn--quiet" onClick={() => setConfirming(false)}>
                Keep them
              </button>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  reset();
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
