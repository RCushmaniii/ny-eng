import { useState } from "react";
import { Link } from "../../router";
import { LESSON_1 as lesson } from "../lesson/lesson1";
import { readDraft } from "../lesson/session";
import { dayStreak, load, localDay, reviewQueue, summarize } from "../progress/store";
import { Icon, Player } from "../studio/Sound";
import { photos } from "../studio/Studio";
import { drills, preference, remember } from "./drills";

export function Training({
  section,
}: {
  section: "dashboard" | "practice" | "learn" | "simulate";
}) {
  const [weekdays, setWeekdays] = useState(() => preference("weekdays"));
  const progress = load(),
    queue = reviewQueue(progress),
    today = localDay(),
    summary = summarize(progress, today, [lesson.id]);
  const draft = readDraft(),
    pending = Object.keys(draft).length;
  const sessions = progress.sessions.filter((s) => s.day === today);
  const practiced = new Set(sessions.flatMap((s) => s.practiced ?? []));
  const listens = lesson.exercises.filter(
    (e) => e.kind === "listen-choose" && practiced.has(e.id),
  ).length;
  const start = (
    <Link className="main-cta" to={pending ? "/lesson?resume" : "/lesson"}>
      {pending
        ? "Resume challenge · " + pending + " of " + lesson.exercises.length
        : summary.lessons.length
          ? "Practice again"
          : "Start challenge"}{" "}
      <Icon name="arrow" />
    </Link>
  );
  const disputes = progress.disputes?.length ? (
    <Link className="review-link" to="/review?disputed">
      Reassess disputed activities · {progress.disputes.length}
    </Link>
  ) : null;
  const review =
    queue.length > 0 ? (
      <Link className="review-link" to="/review">
        <Icon name="repeat" /> Review mistakes · {queue.length}
        <Icon name="arrow" />
      </Link>
    ) : null;
  const choices = (
    <div className="drills">
      {drills.slice(0, -1).map((d, i) => (
        <Link key={d.id} to={"/drill?set=" + d.id}>
          <Icon
            name={(["mic", "sound", "play", "bolt", "keyboard", "hint"] as const)[i]!}
            size={25}
          />
          <span>
            <b>{d.name}</b>
            <small>{d.description}</small>
            <small>
              {d.items.length} {d.items.length === 1 ? "activity" : "activities"}
            </small>
          </span>
          <Icon name="arrow" />
        </Link>
      ))}
    </div>
  );
  if (section === "practice")
    return (
      <section className="wrap hub">
        <div className="kicker">Challenge 01 · On demand</div>
        <h1 tabIndex={-1}>Practice Center</h1>
        {disputes}
        {review ?? <p>Choose a quick drill. Missed activities will appear here for review.</p>}
        {choices}
        <div className="row">
          <Link to="/learn">
            Study useful phrases <Icon name="arrow" />
          </Link>
          <Link to="/simulate">
            Rehearse a conversation <Icon name="arrow" />
          </Link>
        </div>
      </section>
    );
  if (section === "simulate")
    return (
      <section className="cinema intro" style={{ backgroundImage: "url(" + photos.dana + ")" }}>
        <div className="story">
          <div className="kicker">Simulate · Operations & sales</div>
          <h1 tabIndex={-1}>Two questions. One deadline.</h1>
          <p>
            Dana wants the report. Ben wants to promise a launch date. Try both conversations in
            your own words.
          </p>
          <div className="row">
            <Link className="main-cta" to="/drill?set=conversation">
              Begin conversations <Icon name="arrow" />
            </Link>
            <Link to="/sample">Preview Ben’s question</Link>
          </div>
          <p className="fine">Two guided situations · Speak or type</p>
        </div>
      </section>
    );
  if (section === "learn")
    return (
      <section className="wrap hub">
        <div className="kicker">{lesson.unit}</div>
        <h1 tabIndex={-1}>{lesson.title}</h1>
        <div className="study">
          <section>
            <h2>Commit to the next update</h2>
            <p>
              When a colleague asks for a date, explain what still needs to happen. Finish with a
              time you can commit to.
            </p>
            {lesson.takeaways.map((t) => (
              <div key={t} className="take">
                <Player compact label={"Hear " + t} text={t} />
                {t}
              </div>
            ))}
            <div className="row">{start}</div>
          </section>
          <section>
            <h2>Phrase library</h2>
            {lesson.phrases.map((p) => (
              <details key={p.phrase}>
                <summary>{p.phrase}</summary>
                <p>{p.meaning}</p>
              </details>
            ))}
          </section>
        </div>
      </section>
    );
  return (
    <section className="wrap hub">
      <div className="kicker">
        {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
      </div>
      <h1 tabIndex={-1}>
        {pending
          ? "Pick up where you left off."
          : summary.lessons.length
            ? "Ready for another round?"
            : "Your training"}
      </h1>
      <div className="daily">
        <section className="spotlight">
          <div className="kicker">
            Challenge 01 · {pending ? "In progress" : "Today’s recommendation"}
          </div>
          <h2>{lesson.title}</h2>
          <p>Handle a supplier delay and a customer’s expectations in one workday.</p>
          <div className="row">{start}</div>
          <small>
            About {lesson.minutes} minutes · {lesson.exercises.length} activities · B2–C1
          </small>
        </section>
        <section className="quests">
          <h2>Today’s goals</h2>
          {(
            [
              ["Three different activities", practiced.size, 3],
              ["Listen and choose", listens, 1],
              [
                "Answer every activity",
                sessions.some((s) => s.kind === "lesson" && s.answered === lesson.exercises.length)
                  ? 1
                  : 0,
                1,
              ],
            ] as const
          ).map(([title, n, max]) => (
            <div key={title}>
              <div>
                {title}
                <b>{n >= max ? "✓" : n + " / " + max}</b>
              </div>
              <progress aria-label={title} max={max} value={Math.min(n, max)} />
            </div>
          ))}
          <small>
            <span className="reward">Earn 10 XP for three different activities. </span>Goals update
            after each session.
          </small>
          <div className="reward">
            {summary.xp} XP · {dayStreak(progress.events, today, weekdays)}-
            {weekdays ? "weekday" : "day"} streak
          </div>
          <label>
            <input
              type="checkbox"
              checked={weekdays}
              onChange={(e) => {
                setWeekdays(e.target.checked);
                remember("weekdays", e.target.checked);
              }}
            />{" "}
            Keep weekends free
          </label>
        </section>
      </div>
      <div className="row">
        <h2>Quick practice</h2>
        {disputes}
        {review}
        <Link to="/practice">
          Practice Center <Icon name="arrow" />
        </Link>
      </div>
      {choices}
    </section>
  );
}
