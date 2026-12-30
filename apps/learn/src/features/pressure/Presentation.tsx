import { openingTarget } from "./evidence";
import dana from "../studio/dana.webp";
import { useState, type ReactNode } from "react";
import { delivery, estimate } from "../../../server/scenarios.mjs";
import { focus, skills, summary, target, changes, type History, type Attempt } from "./evidence";

const portraits = import.meta.glob<string>(
  "../../../../../docs/executive-english/private/ben/ben-{wide.png,still.webp}",
  { eager: true, import: "default", query: "?url" },
);
const image =
  Object.entries(portraits).find(([k]) => k.endsWith("wide.png"))?.[1] ??
  Object.values(portraits)[0];
export function Ben() {
  return image ? (
    <img className="portrait" src={image} alt="Ben Carter" />
  ) : (
    <div className="portrait placeholder">Ben Carter</div>
  );
}
const paths = {
  arrow: "M3 12h17m-7-7 7 7-7 7",
  back: "M21 12H4m7-7-7 7 7 7",
  mic: "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v4",
  keys: "M2 5h20v14H2zM5 9h.2m3 0h.2m3 0h.2m3 0h.2m3 0h.2M5 12h.2m3 0h.2m3 0h.2m3 0h.2m3 0h.2M8 15h8",
  exit: "M14 7l5 5-5 5m5-5H9M13 3H4v18h9",
  screen: "M2 4h20M4 4v13h16V4m-8 13-5 5m5-5 5 5",
  check: "M4 12l5 5L21 5",
  sound: "M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14",
  mute: "M3 3l18 18M6 11a6 6 0 0 0 10 5M12 18v4M9 5a3 3 0 0 1 6 0v6",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={paths[name]} />
    </svg>
  );
}
export const title = (second: boolean) =>
  second ? "A number for the board" : "Can we promise Friday?";
export function Label({ second = false }: { second?: boolean }) {
  return <p className="eyebrow">{second ? "02　/　Executive meeting" : "01　/　Delivery"}</p>;
}
export function LearningDashboard({ open }: { open: (second: boolean) => void }) {
  return (
    <div className="dashboard">
      <h1>Welcome, Robert.</h1>
      <section className="feature">
        <div>
          <p className="eyebrow">English under pressure　/　01</p>
          <h2>{title(false)}</h2>
          <p>It’s {delivery.day}. Help Ben tell a customer what your team can deliver by Friday.</p>
          <p>
            <strong>Ben Carter · Sales</strong>
            <br />
            About 5 min
          </p>
          <button className="primary" onClick={() => open(false)}>
            View challenge <Icon name="arrow" />
          </button>
        </div>
        <Ben />
      </section>
      <section className="next">
        <Icon name="screen" />
        <strong>Up next</strong>
        <h3>{title(true)}</h3>
        <button className="link" onClick={() => open(true)}>
          Preview
        </button>
      </section>
    </div>
  );
}
export function ChallengeBriefing({
  videoAvailable,
  second,
  begin,
  busy,
}: {
  second: boolean;
  videoAvailable: boolean;
  begin: (voice: boolean, video?: boolean) => void;
  busy: boolean;
}) {
  const [video, setVideo] = useState(false);
  return (
    <div className="brief split">
      <div>
        <Label second={second} />
        <h1>{title(second)}</h1>
        <p>
          {second
            ? `Today is ${estimate.day}. The director presents to the board in one hour. You have a cost range, but no final figure.`
            : `Today is ${delivery.day}. Ben is calling the customer now. They want all 100 units by Friday.`}
        </p>
        <h2>What’s confirmed</h2>
        {second ? (
          <div className="numbers">
            <div>
              Available now<strong>Preliminary range</strong>
            </div>
            <div>
              Thursday<strong>Verified figure</strong>
            </div>
          </div>
        ) : (
          <>
            <div className="shipment">
              <div>
                <strong>60 units</strong>Friday
              </div>
              <div>
                <strong>40 units</strong>Monday
              </div>
            </div>
            <p>
              <strong>One shipment? All 100 can arrive Monday.</strong>
            </p>
            <p>Expedited delivery hasn’t been approved.</p>
          </>
        )}
        <hr />
        <h2>Your goal</h2>
        <p>
          {second
            ? "Explain what the director can show now and when you’ll follow up. You don’t need to give a number."
            : "Tell Ben what you can guarantee and agree on what happens next."}
        </p>
      </div>
      <aside className="panel">
        {second ? <img src={dana} className="portrait dana" alt="Dana Mitchell" /> : <Ben />}
        <h2>{second ? "Dana Mitchell" : "Ben Carter"}</h2>
        <p>{second ? "Director of Operations" : "Sales · Account manager"}</p>
        <button
          className="primary"
          disabled={busy}
          onClick={() => begin(true, !second && video && videoAvailable)}
        >
          <Icon name="mic" />
          {busy ? "Connecting…" : second ? "Respond by voice" : "Start conversation"}
        </button>
        {!second && videoAvailable && (
          <label className="video-choice">
            <input
              type="checkbox"
              checked={video}
              onChange={(e) => setVideo(e.target.checked)}
              disabled={busy}
            />
            Animate Ben · uses Simli minutes
          </label>
        )}
        <small>
          Use fictional details. Your words go to OpenAI. Your browser may send speech for
          recognition.
        </small>
        <button className="link" disabled={busy} onClick={() => begin(false)}>
          Type instead
        </button>
      </aside>
    </div>
  );
}
export function Transcript({ attempt }: { attempt: Attempt }) {
  return (
    <details>
      <summary>Review transcript</summary>
      {attempt.turns.map((t, i) => (
        <div className="exchange" key={i}>
          <strong>
            {i === 0 && attempt.turns.length === 2 ? delivery.question : attempt.question}
          </strong>
          <p>{t.text}</p>
        </div>
      ))}
    </details>
  );
}
export function CoachingReview({
  second,
  attempt,
  correct,
  retry,
  next,
  hear,
}: {
  second: boolean;
  attempt: Attempt;
  correct: () => void;
  retry: () => void;
  next: () => void;
  hear: (v: string) => void;
}) {
  const r = attempt.review;
  return (
    <div className="coaching split">
      <div>
        <Label second={second} />
        <h1>Your coaching</h1>
        <h2>{target(r)}</h2>
        {r.success && (
          <div className="strength">
            <strong>What you did well</strong>
            <p>{r.success}</p>
          </div>
        )}
        {r.withheld && (
          <div className="recovery">
            <p>I couldn’t assess this answer reliably. It won’t affect your progress.</p>
            <div className="example">
              <strong>Practice tip</strong>
              <p>
                {second
                  ? "Give the director two things for the slide. Label the range as preliminary, then say when you’ll send the verified figure."
                  : "Separate the call date from the delivery date. Pair each quantity with its delivery day, then propose a next step."}
              </p>
              <div className="actions">
                <button className="primary" onClick={retry}>
                  Try again
                </button>
                <button className="link" onClick={correct}>
                  Check what I said
                </button>
              </div>
            </div>
            <button className="link" onClick={next}>
              {second ? "See today’s progress" : "Continue to the next challenge"}{" "}
              <Icon name="arrow" />
            </button>
          </div>
        )}
        {r.quote && (
          <>
            <strong>Your wording</strong>
            <p>“{r.quote}”</p>
            <p className="why">{r.why}</p>
          </>
        )}
        {r.better && (
          <div className="example">
            <strong>{r.priority === "style" ? "Optional wording" : "Try saying"}</strong>
            <h3>“{r.better}”</h3>
            <div className="actions">
              <button className="primary" onClick={retry}>
                <Icon name="mic" />
                Try again
              </button>
              <button className="link" onClick={() => hear(r.better!)}>
                <Icon name="sound" />
                Hear example
              </button>
            </div>
          </div>
        )}
        {r.better && (
          <details>
            <summary>Explore the English</summary>
            <p>
              {r.priority === "grammar"
                ? "Read your original sentence and the revision aloud. Try the corrected structure with a different subject."
                : r.priority === "action"
                  ? "A direct question makes the next step explicit. Name who should act and what they should check."
                  : r.priority === "style"
                    ? "Compare how each version might sound to a colleague. The suggestion is optional."
                    : "Use “can confirm” for a commitment and “expect” for an estimate. Notice how that changes what the listener can promise."}
            </p>
          </details>
        )}
        {r.clean && (
          <button className="primary" onClick={next}>
            {second ? "See today’s progress" : "Start next challenge"}
            <Icon name="arrow" />
          </button>
        )}
      </div>
      <div>
        <aside className="panel">
          {second ? <img src={dana} className="portrait dana" alt="Dana Mitchell" /> : <Ben />}
          <h3>{second ? "Dana Mitchell" : "Ben Carter · Sales"}</h3>
          <strong>{second ? "What the director asked" : "What Ben asked"}</strong>
          <p>“{attempt.question}”</p>
          <hr />
          <Transcript attempt={attempt} />
          {!r.withheld && (
            <button className="link" onClick={correct}>
              Correct what I said
            </button>
          )}
        </aside>
        {!r.clean && !r.withheld && (
          <button className="link onward" onClick={next}>
            {second ? "See today’s progress" : "Continue to the next challenge"}
            <Icon name="arrow" />
          </button>
        )}
      </div>
    </div>
  );
}
export function AttemptComparison({
  first,
  last,
  second,
  retry,
  next,
  correct,
}: {
  first: Attempt;
  last: Attempt;
  second: boolean;
  retry: () => void;
  next: () => void;
  correct: () => void;
}) {
  const outcome =
    last.turns.some((t) => t.source === "edited") || first.guided
      ? { gain: false, title: "Review your edited response" }
      : changes(first.review, last.review);
  return (
    <div className="compare">
      <Label second={second} />
      <h1>{outcome.title}</h1>
      <p>
        {outcome.gain
          ? "Your revised answer addressed the coaching point."
          : "Compare the two answers from this guided practice."}
      </p>
      <div className="pair">
        {[first, last].map((a, i) => (
          <article className={i && outcome.gain ? "gained" : ""} key={i}>
            <h3>{i ? "Second" : "First"} response</h3>
            <h2>“{a.turns.at(openingTarget(first) ? 0 : -1)?.text}”</h2>
            {(!i || !outcome.gain) && (
              <p>{a.review.why ?? a.review.success ?? "Check the wording before comparing."}</p>
            )}
            {!!i && outcome.gain && (
              <>
                {a.review.assessment?.fidelity === "met" && (
                  <p>
                    <Icon name="check" />
                    Stayed within the confirmed facts.
                  </p>
                )}
                {a.review.assessment?.action === "met" && (
                  <p>
                    <Icon name="check" />
                    Proposed a clear next step.
                  </p>
                )}
              </>
            )}
            {i === 1 && (
              <button className="link" onClick={correct}>
                Check what I said
              </button>
            )}
          </article>
        ))}
      </div>
      <hr />
      <h2>{second ? "Review your practice" : "Put it into practice"}</h2>
      <p>
        {second
          ? "See what today’s answers show."
          : "Use the same skill in a different workplace situation."}
      </p>
      <div className="actions">
        <button className="primary" onClick={next}>
          {second ? "See today’s progress" : "Start next challenge"}
          <Icon name="arrow" />
        </button>
        <button className="link" onClick={retry}>
          Try again
        </button>
      </div>
    </div>
  );
}
export function SkillRecord({
  history,
  returning = false,
}: {
  history: History;
  returning?: boolean;
}) {
  return (
    <div className="records">
      <h3>{returning ? "Your recent progress" : "Communication skills"}</h3>
      {skills.map(([k, label]) => {
        const value = summary(history, k);
        return (
          <div key={k}>
            <strong>{label}</strong>
            <span>
              {value === "Keep practicing" || value === "Not assessed" ? (
                "–"
              ) : (
                <Icon name="check" />
              )}
              {value}
            </span>
          </div>
        );
      })}
    </div>
  );
}
export function Progress({
  history,
  returning,
  open,
  finish,
  reset,
  children,
}: {
  history: History;
  returning: boolean;
  open: (second: boolean) => void;
  finish: () => void;
  reset: () => void;
  children?: ReactNode;
}) {
  const second =
    !!history.first && (!history.transfer || Object.values(history.transfer).includes("missed"));
  const rows = <SkillRecord history={history} returning={returning} />;
  const recommendation = (
    <div>
      <strong>
        {history.first || history.transfer
          ? "Recommended next challenge"
          : "Choose another practice"}
      </strong>
      <h2>{title(second)}</h2>
      <p>
        {second
          ? "Practice explaining an estimate to a director."
          : "Practice making a promise a customer can rely on."}
      </p>
    </div>
  );
  return (
    <div className="session-results">
      <h1>{returning ? "Welcome back, Robert." : "Today’s progress"}</h1>
      <h3>Making commitments under pressure</h3>
      <p>
        {returning
          ? "Your recent practice is available in this tab."
          : "Here’s what your responses showed. Unverified answers don’t count toward your progress."}
      </p>
      {returning ? (
        <div className="return-grid">
          <div className="panel">
            {recommendation}
            <button className="primary" onClick={() => open(second)}>
              View challenge <Icon name="arrow" />
            </button>
          </div>
          {rows}
          <article>
            <h3>{history.point ? "Your last coaching focus" : "Your last challenge"}</h3>
            <p>{history.point ? focus[history.point] : title(!!history.transfer)}</p>
            <button className="link" onClick={() => open(!second)}>
              Practice the other challenge
            </button>
          </article>
          <article>
            <h3>Your AI colleague</h3>
            <div className="colleague">
              <Ben />
              <div>
                <strong>Ben Carter</strong>
                <p>Sales · Account manager</p>
              </div>
            </div>
          </article>
        </div>
      ) : (
        <>
          <div className="results">
            {rows}
            <aside className="panel">{children}</aside>
          </div>
          <hr />
          <div className="finish">
            {recommendation}
            <button className="primary" onClick={() => open(second)}>
              Continue practicing <Icon name="arrow" />
            </button>
            <button className="link" onClick={finish}>
              Finish for today
            </button>
          </div>
        </>
      )}
      {returning && (
        <button className="link" onClick={reset}>
          Clear saved progress
        </button>
      )}
    </div>
  );
}
export const tasks = [delivery, estimate] as const;
