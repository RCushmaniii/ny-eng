import { PatternLine } from "./exercises";
import { ListeningFocus } from "./ListeningFocus";
import { computeXp } from "../../domain/progress";
import { reward } from "../home/drills";
import { useEffect, useRef, useState } from "react";
import { Link } from "../../router";
import { Icon, Player, stopAudio } from "../studio/Sound";
import { ExerciseView, environment, photos } from "../studio/Studio";
import { task } from "../studio/practice";
import { LESSON_1 as lesson } from "./lesson1";
import { load, localDay, recordSession, reviewQueue, save, summarize } from "../progress/store";
import { lessonStats, percent, SKILL_LABEL } from "./results";
import { asSession, readDraft, record, saveDraft, type Log } from "./session";
import { solution, evaluateReply } from "./evaluate";
import { findRisks } from "./grade";
import type { Exercise, Outcome } from "./types";

type Mode = "practice" | "lesson" | "review" | "sample";
const cast = Object.entries(lesson.cast);
function CastVoice({ person, name }: { person: string; name: string }) {
  const line = lesson.exercises.find((item) => "speaker" in item && item.speaker === person);
  if (!line || !("speaker" in line)) return null;
  return (
    <Player
      compact
      text={line.kind === "respond" ? line.question : line.audio}
      label={"Hear " + name}
    />
  );
}
function Intro({ start, draft }: { start: (resume: boolean) => void; draft: number }) {
  const [brief, setBrief] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
  }, [brief]);
  useEffect(() => {
    if (confirming) keep.current?.focus();
  }, [confirming]);
  if (brief)
    return (
      <section className="cinema intro" style={{ backgroundImage: "url(" + photos.office + ")" }}>
        <div className="story">
          <div className="kicker">Wednesday · Guadalajara · 8:15 AM</div>
          <h1 tabIndex={-1}>The delayed launch</h1>
          <p>
            You coordinate the launch for Dana, your operations director. Chicago expects a Monday
            launch, but the test results won’t be in until Thursday afternoon.
          </p>
          <p>
            Your mission is to explain the delay, give a clear next step and keep a tentative date
            from turning into a promise.
          </p>
          <div className="row">
            <button className="main-cta" onClick={() => start(false)}>
              Begin simulation <Icon name="arrow" />
            </button>
            <button onClick={() => setBrief(false)}>Meet the team</button>
          </div>
          <p className="fine">
            {lesson.exercises.length} activities · About {lesson.minutes} minutes · B2–C1
          </p>
          <details>
            <summary>Voice and privacy</summary>Your browser may send speech to its recognition
            service. We keep scores on this device, never audio or transcripts. You can type or skip
            any task.
          </details>
        </div>
      </section>
    );
  return (
    <section className="wrap team">
      <div className="kicker">Challenge 01 · {lesson.title}</div>
      <h1 tabIndex={-1}>Meet your colleagues</h1>
      <p>
        Who you’ll hear on Wednesday at the Guadalajara plant. Play a message from each colleague.
      </p>
      <div className="team-grid">
        {cast.map(([id, member]) => (
          <figure key={id}>
            <img src={photos[id]} alt="" />
            <figcaption>
              <CastVoice person={id} name={member.name} />
              {member.name}
              <span>{member.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="row">
        {draft > 0 && (
          <button className="main-cta" onClick={() => start(true)}>
            Resume challenge · {draft} of {lesson.exercises.length}
          </button>
        )}
        {!confirming && (
          <button
            className={draft ? "" : "main-cta"}
            onClick={() => (draft ? setConfirming(true) : setBrief(true))}
          >
            {draft ? "Start over" : "Start challenge"} <Icon name="arrow" />
          </button>
        )}
        {!confirming && <span className="fine">Up next · Your briefing</span>}
        {confirming && (
          <div className="confirm-restart" role="alertdialog" aria-labelledby="restart-question">
            <p id="restart-question">
              <strong>Start over?</strong> Your place in this round ({draft} of{" "}
              {lesson.exercises.length}) will be replaced when you begin the simulation. Results
              from rounds you finished stay saved.
            </p>
            <div className="row">
              <button ref={keep} onClick={() => setConfirming(false)}>
                Keep my place
              </button>
              <button
                onClick={() => {
                  setConfirming(false);
                  setBrief(true);
                }}
              >
                Start over
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
interface Award {
  xp: number;
  best: boolean;
  saved: boolean;
  count: number;
}
function Report({
  items,
  log,
  mode,
  award,
  again,
}: {
  items: readonly Exercise[];
  log: Log;
  mode: Mode;
  award: Award;
  again: () => void;
}) {
  const stats = lessonStats(items, log);
  const sample = mode === "sample";
  const priority = stats.priority?.focuses[0];
  const answered = Object.values(log).filter(
    (r) => !r.assisted && (r.first !== "unchecked" || r.selfReview),
  ).length;
  const [library, setLibrary] = useState(false);
  return (
    <section className="wrap results">
      <div className="kicker">
        {answered > 0 && (
          <>
            <Icon name="check" />{" "}
          </>
        )}
        {answered === 0
          ? "Round ended"
          : mode === "lesson"
            ? "Challenge complete"
            : sample
              ? items[0]?.kind !== "respond"
                ? "Preview complete"
                : "Conversation complete"
              : mode === "practice"
                ? "Practice complete"
                : "Review complete"}
        {award.xp > 0 && <b className="reward">+{award.xp} XP</b>}
      </div>
      <h1 tabIndex={-1}>Your performance report</h1>
      <p>
        {award.best
          ? "A new personal best on your first attempts. "
          : stats.corrected
            ? "You came back and corrected " +
              stats.corrected +
              (stats.corrected === 1 ? " activity. " : " activities. ")
            : ""}
        {answered === 0
          ? "You skipped every activity, so there’s nothing to score yet. Try it again when you have a few minutes."
          : stats.checked === 0
            ? "Nothing was scored this round. Open replies are for your own review."
            : priority
              ? (stats.strongest
                  ? "Your strongest area was " +
                    SKILL_LABEL[stats.strongest.skill].toLowerCase() +
                    ". "
                  : "") +
                "Practice next · " +
                priority
              : stats.unchecked
                ? "Revisit the activities you skipped when you’re ready."
                : "Every scored first attempt met its goals."}
      </p>
      <div className="metrics">
        {[
          ["Answered", answered + " / " + items.length],
          ["First try", stats.checked ? stats.firstTry + " / " + stats.checked : "—"],
          ["Recovered", stats.corrected],
          ["Skipped", stats.unchecked],
        ].map(([label, n]) => (
          <div key={label}>
            <strong>{n}</strong>
            {label}
          </div>
        ))}
      </div>
      <div className="report-grid">
        <section hidden={answered === 0}>
          <h2>First try by skill</h2>
          {stats.skills.map((s) => (
            <div className="skill-line" key={s.skill}>
              <span>{SKILL_LABEL[s.skill]}</span>
              <progress value={s.right} max={s.total} aria-label={s.skill} />
              <b>
                {s.right}/{s.total}
              </b>
            </div>
          ))}
          {stats.checked > 0 && (
            <p className="fine">
              First try {percent(stats.firstTry, stats.checked)}% · With corrections{" "}
              {percent(stats.afterReview, stats.checked)}%
            </p>
          )}
          {stats.reassessed > 0 && (
            <p>
              After self-review · {stats.reassessedRight}/{stats.reassessed} correct on retry.
              Excluded from first attempts.
            </p>
          )}
          {stats.selfReviewed > 0 && <p>Self-review · {stats.selfReviewed} unscored</p>}
          {stats.disputed > 0 && (
            <p>
              Disputed · {stats.disputed} excluded from scoring.{" "}
              {!sample && award.saved && globalThis.location?.search !== "?disputed" && (
                <Link to="/review?disputed">Reassess with a new reply</Link>
              )}
            </p>
          )}
          {stats.unchecked > 0 && <p className="fine">Skipped activities don’t affect accuracy.</p>}
        </section>
        <section>
          <h2>Take it to work</h2>
          {lesson.takeaways.map((t) => (
            <div className="take" key={t}>
              <Player text={t} compact label={"Play " + t} />
              {t}
            </div>
          ))}
        </section>
      </div>
      <div className="row">
        {sample ? (
          <Link className="main-cta" to="/lesson">
            Try the full challenge <Icon name="arrow" />
          </Link>
        ) : award.count > 0 && award.saved ? (
          mode !== "review" ? (
            <Link className="main-cta" to="/review">
              Review mistakes · {award.count}
            </Link>
          ) : (
            <button className="main-cta" onClick={again}>
              Practice again
            </button>
          )
        ) : null}
        <Link className={sample || (award.count && award.saved) ? "" : "main-cta"} to="/dashboard">
          Continue training
        </Link>
        <Link to="/progress">See progress</Link>
      </div>
      {!award.saved && <p role="alert">Your browser could not save these results.</p>}
      {sample && <p className="fine">This sample doesn’t change your training record.</p>}
      <details>
        <summary>More options</summary>
        <div className="row">
          <Link to="/membership">Explore membership</Link>
          <button onClick={again}>
            <Icon name="repeat" />{" "}
            {sample
              ? "Replay scene"
              : mode === "lesson"
                ? "Repeat challenge"
                : mode === "practice"
                  ? "Repeat drill"
                  : "Restart review"}
          </button>
          <button onClick={() => setLibrary(!library)} aria-expanded={library}>
            Phrase library {library ? "−" : "+"}
          </button>
        </div>
        {library && (
          <dl>
            {lesson.phrases.map((p) => (
              <div key={p.phrase}>
                <dt>{p.phrase}</dt>
                <dd>{p.meaning}</dd>
              </div>
            ))}
          </dl>
        )}
      </details>
      {stats.missed.length > 0 && (
        <details>
          <summary>Review first attempts</summary>
          {stats.missed.map((e) => (
            <p key={e.id}>
              <strong>{e.focus}</strong>
              <br />
              {solution(e)}
            </p>
          ))}
        </details>
      )}
    </section>
  );
}

const pendingLabel = "Unscored · AI check pending";
function Feedback({
  e,
  outcome,
  next,
  retry,
  last,
  source,
  recovered,
  flagged,
  flag,
  attempts,
}: {
  e: Exercise;
  outcome: Outcome;
  next: () => void;
  retry: () => void;
  last: boolean;
  source: string;
  recovered: boolean;
  flagged: boolean;
  flag: () => void;
  attempts: number;
}) {
  const good = outcome.status === "correct",
    skip =
      outcome.status === "unchecked" &&
      !outcome.selfReview &&
      outcome.headline !== "Answer revealed",
    open = e.kind === "respond";
  const points = outcome.points ?? [];
  const summary = points.filter((p) => p.tone !== "tip");
  const partial = !good && summary.some((p) => p.tone === "good");
  const fixes = summary.filter((p) => p.tone === "fix");
  const example = outcome.answer ?? solution(e);
  const recording = e.kind === "listen-choose" || e.kind === "listen-type" ? e.audio : example;
  const pattern = e.kind === "fill" && !skip;
  const waiting = source === pendingLabel;
  const wrong = !waiting && outcome.status === "incorrect" && !flagged;
  const risks =
    e.kind === "respond" && outcome.selfReview
      ? findRisks(outcome.said ?? outcome.given ?? "", e.risks ?? [])
      : [];
  const title = waiting
    ? "Checking your reply…"
    : outcome.selfReview
      ? "Compare your response"
      : skip
        ? "Activity skipped"
        : good && recovered
          ? "Nicely recovered"
          : good
            ? (outcome.headline ?? "Well done")
            : outcome.status === "unchecked"
              ? "Answer revealed"
              : partial
                ? "Partly right"
                : "Not quite";
  const useModel = !waiting && !pattern && !skip && !good && (!open || !partial || attempts > 1);
  return (
    <div className="coach">
      <div className="kicker" role="status">
        {flagged ? "Disputed · Excluded from accuracy and mistakes" : source}
        {good && !flagged && <Icon name="check" />}
      </div>
      {pattern ? (
        <>
          <PatternLine
            exercise={e}
            chosen={e.gaps.map((gap, i) =>
              points[i]?.tone === "good" ? (points[i]?.said ?? gap.accept[0]!) : gap.accept[0]!,
            )}
            complete
          />
          <p className="pattern-result" role="status">
            <strong>{title}</strong> {fixes[0]?.title}
          </p>
        </>
      ) : (
        <h1 tabIndex={-1}>{title}</h1>
      )}
      {(outcome.said || outcome.given) && (
        <p className="submitted-reply">
          <b>{outcome.said ? "What the browser heard" : "Your reply"}</b>
          <br />
          {outcome.said ?? outcome.given}
        </p>
      )}
      {e.kind === "say-words" && points.length > 0 && (
        <p className="submitted-reply">{points.map((p) => p.said).join(" · ")}</p>
      )}
      {!waiting &&
        outcome.selfReview &&
        outcome.open &&
        (e.kind === "respond" || e.kind === "say-better") && (
          <fieldset className="self-goals">
            <legend>Check your reply · Unscored</legend>
            {(e.kind === "respond"
              ? [...e.goals, ...e.avoid].map((g) => g.label)
              : [e.instruction]
            ).map((label) => (
              <label key={label}>
                <input type="checkbox" />
                {label}
              </label>
            ))}
            {e.kind === "respond" && e.facts && <p>{e.facts}</p>}
          </fieldset>
        )}
      {!waiting &&
        risks.map((risk) => (
          <p className="reply-risk" key={risk.said} role="status">
            <strong>Look again at “{risk.said}”.</strong> {risk.advice}
          </p>
        ))}
      {!waiting && outcome.selfReview && (
        <strong>{outcome.open ? "One natural response" : "Practice model"}</strong>
      )}
      {open && !skip && summary.length > 0 && (
        <ul className="checklist">
          {summary.slice(0, 4).map((p, i) => (
            <li key={i} className={p.tone}>
              <Icon name={p.tone === "good" ? "check" : "arrow"} />
              <span>
                <span className="visually-hidden">{p.tone === "good" ? "Met" : "Try"}</span>
                {p.title}
                {p.better && " → " + p.better}
              </span>
            </li>
          ))}
        </ul>
      )}
      {!pattern && !open && fixes[0] && <p>{fixes[0].detail ?? fixes[0].title}</p>}
      {e.kind === "build" &&
        !good &&
        summary.map((p, i) =>
          p.tone === "fix" && p.said ? (
            <p key={i}>
              <del>{p.said}</del> <strong>{p.better}</strong>
            </p>
          ) : null,
        )}
      {useModel && (
        <div className="model">
          <Player
            compact
            text={recording}
            label={e.kind === "listen-choose" ? "Replay original message" : "Hear the example"}
          />
          <span>{example}</span>
        </div>
      )}
      {open && partial && !useModel && (
        <div className="take">
          <Player compact text={e.model} label="Listen to example" />
          {e.model}
        </div>
      )}
      {outcome.explanation && source === "AI assessment" && (
        <p role="status">{outcome.explanation}</p>
      )}
      {wrong ? (
        <div className="row">
          <button className="main-cta" onClick={retry}>
            <Icon name="repeat" />
            Try again
          </button>
          <button onClick={next}>
            {last ? "Finish challenge" : "Continue"} <Icon name="arrow" />
          </button>
        </div>
      ) : (
        <div className="row">
          <button className="main-cta" onClick={next}>
            {last ? "Finish challenge" : "Continue"} <Icon name="arrow" />
          </button>
          <button onClick={retry}>
            <Icon name="repeat" />
            Try again
          </button>
        </div>
      )}
      {!waiting && !skip && (
        <details>
          <summary>View detailed coaching</summary>
          {outcome.transcript && <p>Transcript · {outcome.transcript}</p>}
          {points.map((p, i) => (
            <p key={i}>
              <strong>{p.title}</strong> {p.said && <q>{p.said}</q>} {p.better && " → " + p.better}{" "}
              {p.detail}
            </p>
          ))}
          {outcome.explanation && source !== "AI assessment" && (
            <p>
              <b>{outcome.noteLabel ?? (open ? "Business coaching" : "Language tip")} · </b>
              {outcome.explanation}
            </p>
          )}
          {pattern && e.spokenExample && (
            <div className="take">
              <Player compact text={e.spokenExample} label="Hear a longer example" />
              {e.spokenExample}
            </div>
          )}
          {!(pattern && e.spokenExample) &&
            !useModel &&
            (!open || !partial || e.model !== example) && (
              <div className="model">
                <Player
                  compact
                  text={recording}
                  label={e.kind === "listen-choose" ? "Replay original message" : "Play model"}
                />
                {example}
              </div>
            )}
          {open && e.model !== example && !partial && (
            <div className="take">
              <Player compact text={e.model} label="Play course recording" />
              {e.model}
            </div>
          )}
          {outcome.practice && <p>Try next · {outcome.practice}</p>}
          {e.kind === "say" &&
            e.watch.slice(0, 2).map((word) => (
              <div className="take" key={word}>
                <Player compact label={"Hear " + word} text={word} />
                {word}
              </div>
            ))}
          {outcome.spanish && (
            <details>
              <summary>Explicación en español</summary>
              <p lang="es-MX">{outcome.spanish}</p>
            </details>
          )}
        </details>
      )}
      {!waiting &&
        (flagged || (!skip && !outcome.selfReview && outcome.headline !== "Answer revealed")) && (
          <button className="dispute" aria-pressed={flagged} onClick={flag}>
            {flagged ? "Disputed · Undo" : "I disagree with this check"}
          </button>
        )}
    </div>
  );
}

function Session({
  mode,
  again,
  exercises,
}: {
  mode: Mode;
  again: () => void;
  exercises?: readonly Exercise[];
}) {
  const full = mode === "lesson";
  const [items] = useState<readonly Exercise[]>(() =>
    exercises
      ? exercises
      : full
        ? lesson.exercises
        : mode === "sample"
          ? [task]
          : (globalThis.location?.search === "?disputed"
              ? (load().disputes ?? [])
              : reviewQueue(load())
            ).flatMap((id) => lesson.exercises.filter((e) => e.id === id)),
  );
  const [draft] = useState(() => (full ? readDraft() : {}));
  const [intro, setIntro] = useState(full);
  const resumeRequested = useRef(false);
  useEffect(() => {
    if (
      full &&
      !resumeRequested.current &&
      location.search === "?resume" &&
      Object.keys(draft).length
    ) {
      resumeRequested.current = true;
      start(true);
    }
  }, []);
  const [index, setIndex] = useState(0),
    [turn, setTurn] = useState(0);
  const [log, setLog] = useState<Log>({});
  const [result, setResult] = useState<Outcome | null>(null);
  const [award, setAward] = useState<Award>();
  const [source, setSource] = useState("");
  const [practice, setPractice] = useState("");
  const [freeRewrite, setFreeRewrite] = useState(false);
  const [ai, setAI] = useState("local"),
    [consent, setConsent] = useState(false);
  const pending = useRef<AbortController | null>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [canSave, setCanSave] = useState(true);
  const finished = useRef(false);
  const e = items[index];
  const done = Object.keys(log).length;
  const last = index === items.length - 1;
  useEffect(() => {
    const ac = new AbortController();
    fetch("/api/mode", { signal: ac.signal })
      .then((r) => r.json())
      .then((data) => {
        if (data.mode === "live" || data.mode === "mock") setAI(data.mode);
      })
      .catch(() => {});
    return () => {
      ac.abort();
      pending.current?.abort();
      stopAudio();
    };
  }, []);
  useEffect(() => {
    if (e?.kind === "listen-choose" && result && !award) return;
    window.scrollTo(0, 0);
    screen.current?.querySelector("h1")?.focus({ preventScroll: true });
  }, [index, turn, !!result, intro, award]);
  function update(value: Log) {
    setLog(value);
    if (full) setCanSave(saveDraft(value));
  }
  function finish(value: Log) {
    if (finished.current) return;
    finished.current = true;
    if (mode === "sample") {
      setAward({ xp: 0, best: false, saved: true, count: 0 });
      return;
    }
    const before = load(),
      after = recordSession(before, asSession(items, value, mode));
    const saved = save(after);
    if (full && saved) saveDraft();
    const old = summarize(before, localDay(), [lesson.id]),
      now = summarize(after, localDay(), [lesson.id]);
    setAward({
      saved,
      xp: now.xp - old.xp,
      best: full && old.best !== null && now.best !== null && now.best > old.best,
      count: reviewQueue(after).length,
    });
  }
  function next() {
    advance(log);
  }
  function advance(completed: Log) {
    pending.current?.abort();
    stopAudio();
    if (last) {
      finish(completed);
      return;
    }
    setFreeRewrite(false);
    setIndex(index + 1);
    setResult(null);
    setPractice("");
  }
  function submit(r: Outcome, autoAdvance = false) {
    if (!e || result) return;
    stopAudio();
    const open = r.open && (r.said || r.given);
    if (r.status === "correct" && !log[e.id]?.flagged) reward();
    const baseline = record(log, e, r);
    update(baseline);
    if (
      autoAdvance &&
      (r.status === "correct" || (r.selfReview && e.kind === "say-words")) &&
      (e.kind === "say" || e.kind === "say-words")
    ) {
      advance(baseline);
      return;
    }
    setResult(r);
    setSource(
      r.audioUnavailable
        ? "Audio unavailable · Unscored"
        : r.selfReview
          ? ai === "mock" && open
            ? "Mock mode · Unscored"
            : open
              ? "Self-review · No AI score"
              : "Recognition uncertain · Unscored"
          : r.status === "unchecked"
            ? "Unscored"
            : "Feedback",
    );
    if (!open || ai !== "live" || !consent) return;
    const ac = new AbortController();
    pending.current = ac;
    setSource(pendingLabel);
    const timer = setTimeout(() => {
      if (ac.signal.aborted) return;
      ac.abort();
      setSource("Unscored · AI timed out");
    }, 9000);
    void evaluateReply(e, r, ac.signal)
      .catch(() => null)
      .then((assessed) => {
        clearTimeout(timer);
        if (ac.signal.aborted) return;
        if (!assessed) {
          setSource("Unscored · AI unavailable");
          return;
        }
        if (assessed.status === "correct" && !log[e.id]?.flagged) reward();
        setSource("AI assessment");
        setResult(assessed);
        update(record(log, e, assessed));
      });
  }
  function start(resume: boolean) {
    const state = resume ? draft : {};
    const count = Object.keys(state).length;
    update(state);
    setIntro(false);
    if (count === items.length) finish(state);
    else setIndex(count);
  }
  if (intro)
    return (
      <div ref={screen}>
        <Intro start={start} draft={Object.keys(draft).length} />
      </div>
    );
  if (award)
    return (
      <div ref={screen}>
        <Report items={items} mode={mode} log={log} award={award} again={again} />
      </div>
    );
  if (!e)
    return (
      <div className="wrap">
        <h1 tabIndex={-1}>Nothing to practice yet</h1>
        <p>Missed activities appear here after a challenge or a quick practice.</p>
        <Link className="main-cta" to="/dashboard">
          Go to Home
        </Link>
      </div>
    );
  const { time, person, channel } = environment(e);
  const member = lesson.cast[person];
  const entry = log[e.id];
  const guided = e.kind === "say-better" && !!e.repair && !freeRewrite && !practice;
  const open = e.kind === "respond" || (e.kind === "say-better" && !guided);
  const track = (
    <div className="track" data-saved={full && canSave}>
      <span>
        {full
          ? "Challenge 01"
          : mode === "sample"
            ? "Free preview"
            : mode === "practice"
              ? "Quick practice"
              : "Personal review"}
      </span>
      <progress aria-label="Round progress" value={done} max={items.length} />
      <span>
        {done} / {items.length}
      </span>
      <Link to="/dashboard">{full && canSave ? "Save & exit" : "Exit"}</Link>
    </div>
  );
  if (e.kind === "listen-choose") {
    // Project only an eligible recovery. The session ledger remains the sole award writer.
    let recoveryXp = 0;
    if (
      mode !== "sample" &&
      result?.status === "correct" &&
      entry?.first === "incorrect" &&
      canSave
    ) {
      const previous = load();
      const session = asSession(items, log, mode);
      const projected = recordSession(previous, session);
      const key = "review:ex:" + e.id + ":" + session.day;
      const paid = previous.events.some(
        (event) =>
          event.kind === "review_succeeded" &&
          event.itemId === "ex:" + e.id &&
          event.day === session.day,
      );
      if (!paid)
        recoveryXp =
          computeXp(projected.events, [lesson.id]).awards.find((award) => award.sourceKey === key)
            ?.points ?? 0;
    }
    return (
      <div ref={screen}>
        <ListeningFocus
          key={e.id + turn}
          retrying={!!entry}
          track={track}
          exercise={e}
          name={lesson.cast[e.speaker]!.name}
          portrait={photos[e.speaker]!}
          result={result}
          submit={submit}
          next={next}
          retry={() => {
            stopAudio();
            setResult(null);
            setTurn(turn + 1);
          }}
          recovered={entry?.first === "incorrect"}
          recoveryXp={recoveryXp}
          flagged={!!entry?.flagged}
          flag={() => {
            if (entry) update({ ...log, [e.id]: { ...entry, flagged: !entry.flagged } });
          }}
          last={last}
          canSave={canSave}
        />
      </div>
    );
  }
  return (
    <div
      ref={screen}
      className={"cinema session " + e.kind + " " + person + (result ? " scored" : "")}
      style={{ backgroundImage: "url(" + photos[person] + ")" }}
    >
      {track}
      <div className="story" key={e.id}>
        <div className="place">
          <Icon name={e.kind === "respond" ? "pin" : "time"} size={17} />
          {channel} · {time}
        </div>
        {member && (
          <div className="who">
            {member.name}
            <span>{member.role.split(",")[0]}</span>
          </div>
        )}
        {result ? (
          <Feedback
            e={e}
            outcome={result}
            attempts={entry?.attempts ?? 1}
            source={source}
            last={last}
            recovered={entry?.first === "incorrect"}
            flagged={!!entry?.flagged}
            flag={() => {
              if (entry) update({ ...log, [e.id]: { ...entry, flagged: !entry.flagged } });
            }}
            next={next}
            retry={() => {
              pending.current?.abort();
              stopAudio();
              setPractice(result.practice ?? "");
              setResult(null);
              setTurn(turn + 1);
            }}
          />
        ) : (
          <>
            <ExerciseView
              key={turn}
              e={e}
              submit={submit}
              practice={practice}
              guided={guided}
              write={() => {
                setFreeRewrite(true);
                setTurn(turn + 1);
              }}
            />
            <div className="row assist">
              {e.kind !== "say" && e.kind !== "say-words" && (
                <button
                  onClick={() =>
                    submit({
                      status: "unchecked",
                      headline: "Answer revealed",
                      answer: solution(e),
                      explanation: "note" in e ? e.note : undefined,
                    })
                  }
                >
                  Show answer
                </button>
              )}
              {!entry && <button onClick={() => submit({ status: "unchecked" })}>Skip</button>}
              {entry && (
                <button onClick={next}>
                  {last ? "Finish challenge" : "Continue"} <Icon name="arrow" />
                </button>
              )}
            </div>
            {open && ai === "live" && (
              <label className="consent">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(ev) => setConsent(ev.target.checked)}
                />{" "}
                Send replies to OpenAI for assessment this session (otherwise unscored)
              </label>
            )}
            {open && ai !== "live" && (
              <small>{ai === "mock" ? "Mock mode · " : ""}Self-review · No AI assessment</small>
            )}
          </>
        )}
        {!canSave && (
          <p role="alert">Browser storage unavailable. Stay on this page to keep your place.</p>
        )}
      </div>
    </div>
  );
}
export function LessonScreen({
  mode = "lesson",
  exercises,
}: {
  mode?: Mode;
  exercises?: readonly Exercise[];
}) {
  const [run, setRun] = useState(0);
  return <Session exercises={exercises} key={run} mode={mode} again={() => setRun(run + 1)} />;
}
