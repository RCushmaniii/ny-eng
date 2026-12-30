import { checkRewrite, type Review } from "./rewrite";
import { useEffect, useState } from "react";
import { LESSON_1 } from "../lesson/lesson1";
import { gradeMessage, gradeFill, normalize } from "../lesson/grade";
import { ONE_WORD, READ_ALOUD } from "../lesson/speech";
import { Player, useVoice, stopAudio, Icon as Glyph } from "../studio/Sound";
import { Ben, Icon, title } from "./Presentation";
import dana from "../studio/dana.webp";
import "./practice.css";

const all = LESSON_1.exercises;
const words = all.find((e) => e.kind === "say-words")!.words;
const pattern = all.find((e) => e.kind === "say" && e.id === "l1-checked-updated");
if (!pattern || pattern.kind !== "say") throw Error("Missing drill recording");
const baseLine = pattern.text;
const groups = [
  {
    name: "Grammar & verb patterns",
    icon: "keyboard",
    info: "Complete an update with the right prepositions.",
    items: all.filter((e) => e.kind === "fill"),
  },
  {
    name: "Listening",
    icon: "sound",
    info: "Catch a change in a delivery date or approval.",
    items: all.filter((e) => e.kind === "listen-choose"),
  },
  {
    name: "Dictation",
    icon: "repeat",
    info: "Hear the words that blend together in fast speech.",
    items: all.filter((e) => e.kind === "listen-type"),
  },
  {
    name: "Read aloud",
    icon: "mic",
    info: "Practice past-tense endings and clear updates.",
    items: all.filter((e) => e.kind === "say"),
  },
  {
    name: "Word practice",
    icon: "bolt",
    info: "Listen, repeat and check what the microphone heard.",
    items: words.map((w) => ({ kind: "word" as const, ...w })),
  },
  {
    name: "Natural English",
    icon: "hint",
    info: "Rewrite common Spanish-to-English expressions for work.",
    items: all.filter((e) => e.kind === "say-better"),
  },
  {
    name: "Substitution",
    icon: "repeat",
    info: "Hear a sentence. Change one detail and say the whole sentence.",
    items: [
      ["the client", "the manager"],
      ["everything", "the figures"],
      ["the client", "our supplier"],
      ["everything", "the schedule"],
    ].map(([from, to]) => ({
      kind: "cue" as const,
      model: baseLine,
      cue: "Replace “" + from + "” with “" + to + "”.",
      text: baseLine.replace(from!, to!),
      tip: "Keep both verbs in the past. Change only the words in the cue.",
    })),
  },
  {
    name: "Transformations",
    icon: "mic",
    info: "Change a statement into a question, a negative or a future plan.",
    items: [
      {
        cue: "Ask a yes-or-no question. Start with “Did we”.",
        text: "Did we check everything and update the client?",
        tip: "After “did”, use the base forms “check” and “update”.",
      },
      {
        cue: "Deny both actions. Use “didn’t” and “or”.",
        text: "We didn’t check everything or update the client.",
        tip: "Use the base verbs after “didn’t”. Link the actions with “or”.",
      },
      {
        cue: "Make it a future plan. Start with “We’ll”.",
        text: "We’ll check everything and update the client.",
        tip: "Use both base verbs after “will”.",
      },
      {
        cue: "Ask for permission. Start with “Can we”.",
        text: "Can we check everything and update the client?",
        tip: "Put “can” before the subject. Use “check” and “update”.",
      },
    ].map((x) => ({ ...x, kind: "cue" as const, model: baseLine })),
  },
] as const;
export const isSpeaking = (i: number) =>
  ["say", "word", "cue"].includes(groups[i]?.items[0]?.kind ?? "");

type Item = (typeof groups)[number]["items"][number];
export const groupName = (i: number) => groups[i]?.name;
export type Completions = Record<string, number>;
const countKey = "ee.drills.tab.v1";
export function readCounts(): Completions {
  try {
    const saved = JSON.parse(sessionStorage.getItem(countKey) ?? "{}");
    return Object.fromEntries(
      groups
        .filter((g) => Number.isSafeInteger(saved?.[g.name]) && saved[g.name] > 0)
        .map((g) => [g.name, saved[g.name]]),
    );
  } catch {
    return {};
  }
}
export function storeCounts(done: Completions) {
  try {
    if (Object.keys(done).length) sessionStorage.setItem(countKey, JSON.stringify(done));
    else sessionStorage.removeItem(countKey);
  } catch {
    /* in-memory progress only */
  }
}
export function Results({ done }: { done: Completions }) {
  return (
    <section className="practice-list">
      <h2>Drills this session</h2>
      {Object.entries(done).map(([name, n]) => (
        <div className="practice-result" key={name}>
          <strong>{name}</strong>
          <span>
            {n} {n === 1 ? "set" : "sets"} completed
          </span>
        </div>
      ))}
    </section>
  );
}
export function SpeakingList({ open }: { open: (second: boolean) => void }) {
  return (
    <section className="library">
      <h1>Impromptu Speaking</h1>
      <p>Take a moment to read the facts. Answer in your own words.</p>
      <div className="practice-grid">
        {[false, true].map((second) => (
          <button key={String(second)} onClick={() => open(second)}>
            {second ? <img className="portrait" src={dana} alt="Dana Mitchell" /> : <Ben />}
            <span className="eyebrow">
              {second ? "Dana Mitchell · Operations" : "Ben Carter · Sales"}
            </span>
            <strong>{title(second)}</strong>
            <span>
              {second
                ? "Explain an estimate under time pressure."
                : "Make a commitment you can keep."}
            </span>
            <span className="go">
              View challenge <Icon name="arrow" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
export function Library({
  choose,
  done,
  spoken,
}: {
  spoken: boolean;
  choose: (n: number) => void;
  done: Completions;
}) {
  return (
    <section className="library">
      <h1>{spoken ? "Speaking drills" : "Drills"}</h1>
      <p>
        {spoken
          ? "Listen, speak, then compare what the microphone heard."
          : "Choose one skill for a short practice session."}
      </p>
      <div className="practice-grid">
        {groups.map(
          (g, i) =>
            isSpeaking(i) === spoken && (
              <button key={g.name} onClick={() => choose(i)}>
                <span className="tile-icon">
                  <Glyph name={g.icon} size={29} />
                </span>
                <strong>{g.name}</strong>
                <span>{g.info}</span>
                <span className="go">
                  {done[g.name] ? "Practice again" : "Start"} · {g.items.length}{" "}
                  {i === 4 ? "words" : "activities"}
                  <Icon name="arrow" />
                </span>
              </button>
            ),
        )}
      </div>
    </section>
  );
}
type Report = Review;
function Activity({ item, finish }: { item: Item; finish: () => void }) {
  const [report, set] = useState<Report>(),
    [answer, type] = useState(""),
    [picks, pick] = useState<string[]>([]);
  const [pending, busy] = useState(false);
  const [needsAI, offer] = useState(false);
  const [failed, fail] = useState(false);
  async function assess() {
    if (item.kind !== "say-better" || pending) return;
    busy(true);
    try {
      const response = await fetch("/api/ben", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "rewrite", id: item.id, text: answer, consent: true }),
      });
      if (!response.ok) throw Error();
      const result = await response.json();
      if (!result.title || !result.why) throw Error();
      set(result);
    } catch {
      fail(true);
    } finally {
      busy(false);
    }
  }
  const read =
    item.kind === "word" ? item.word : item.kind === "say" || item.kind === "cue" ? item.text : "";
  const [reveal, show] = useState(false);
  const mic = useVoice((text) => type(text), item.kind === "word" ? ONE_WORD : READ_ALOUD);
  useEffect(() => () => stopAudio(), []);
  function fill(word: string) {
    if (item.kind !== "fill") return;
    const next = [...picks, word];
    pick(next);
    if (next.length === item.gaps.length) {
      const ok = gradeFill(next, item.gaps).every(Boolean);
      set({ title: ok ? "That fits." : "Check the pattern.", why: item.note });
    }
  }
  return (
    <div className="work">
      {item.kind === "fill" && (
        <>
          <h2>{item.prompt}</h2>
          <p className="sentence">
            {item.parts.map((part, i) => (
              <span key={i}>
                {part} {i < item.gaps.length && <b>{picks[i] ?? "____"}</b>}{" "}
              </span>
            ))}
          </p>
          {!report && (
            <div className="options">
              {item.choices.map((c) => (
                <button key={c} onClick={() => fill(c)}>
                  {c}
                </button>
              ))}
              {!!picks.length && <button onClick={() => pick(picks.slice(0, -1))}>Undo</button>}
            </div>
          )}
        </>
      )}
      {item.kind === "say-better" && (
        <>
          <h2>{item.instruction}</h2>
          <p className="sentence">{item.flawed}</p>
          <label>
            Your version
            <textarea
              maxLength={500}
              rows={2}
              value={answer}
              onChange={(e) => {
                type(e.target.value);
                offer(false);
                fail(false);
              }}
              readOnly={!!report || pending}
            />
          </label>
          {!report &&
            (!needsAI ? (
              <button
                className="primary"
                disabled={!answer.trim()}
                onClick={() => {
                  const local = checkRewrite(item.id, answer);
                  if (local) set(local);
                  else offer(true);
                }}
              >
                Check my answer
              </button>
            ) : (
              <>
                <p role="status">
                  {pending
                    ? "Reviewing your wording…"
                    : failed
                      ? "I couldn’t verify this answer. It’s unscored. Edit it or continue."
                      : "This wording needs a closer look. AI review sends your answer to OpenAI and uses your testing allowance. Leave out private details."}
                </p>
                {!pending && (
                  <div className="actions">
                    {!failed && (
                      <button className="primary" onClick={assess}>
                        Send for AI review
                      </button>
                    )}
                    <button className="link" onClick={finish}>
                      Continue without review
                    </button>
                  </div>
                )}
              </>
            ))}
        </>
      )}
      {(item.kind === "listen-choose" || item.kind === "listen-type") && (
        <>
          <h2>{item.kind === "listen-choose" ? item.question : "Type the sentence you hear."}</h2>
          <p>{item.scene}</p>
          {"context" in item && <p>{item.context}</p>}
          <Player text={item.audio} />
          <details>
            <summary>Read transcript</summary>
            <p>{item.audio}</p>
          </details>
          {item.kind === "listen-choose" ? (
            <div className="options">
              {item.options.map((o) => (
                <button
                  disabled={!!report}
                  aria-pressed={answer === o.text}
                  key={o.text}
                  onClick={() => {
                    type(o.text);
                    set({
                      title: o.correct ? "That’s right." : "Listen for the difference.",
                      why: o.why,
                    });
                  }}
                >
                  {o.text}
                </button>
              ))}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (answer.trim())
                  set({
                    title: gradeMessage({ ...item, excerpt: undefined }, answer).correct
                      ? "That matches."
                      : "Compare the wording.",
                    why: item.audio + " " + item.note,
                  });
              }}
            >
              <textarea
                aria-label="Your dictation"
                value={answer}
                disabled={!!report}
                onChange={(e) => type(e.target.value)}
                rows={2}
              />
              {!report && (
                <button className="primary" disabled={!answer.trim()}>
                  Check answer
                </button>
              )}
            </form>
          )}
        </>
      )}
      {(item.kind === "word" || item.kind === "say" || item.kind === "cue") && (
        <>
          {item.kind === "cue" ? (
            <>
              <h2>{item.cue}</h2>
              <p className="sentence">{item.model}</p>
              <Player text={item.model} label="Play original sentence" />
              <p>Say the whole sentence with the change.</p>
            </>
          ) : (
            <>
              <h2>{read}</h2>
              <Player text={read} />
              <p>{item.kind === "word" ? item.tip : item.note}</p>
            </>
          )}
          <small>
            Recognition checks words only. Your browser may send speech for recognition.
          </small>
          {mic.available ? (
            <button
              className="primary"
              disabled={mic.phase === "ending"}
              onClick={() => {
                if (mic.busy) mic.finish();
                else {
                  stopAudio();
                  type("");
                  show(false);
                  mic.start();
                }
              }}
            >
              <Icon name="mic" />
              {mic.phase === "live" ? "Listening · Finish" : mic.busy ? "One moment…" : "Speak"}
            </button>
          ) : (
            <p>Practice aloud with the recording. Recognition is unavailable.</p>
          )}
          <p role="status">{mic.problem || mic.partial || (answer && "Heard “" + answer + "”")}</p>
          {answer && (
            <p>
              {normalize(read) === normalize(answer)
                ? "The words were recognized."
                : "The transcript differs. Replay the audio or try again."}
            </p>
          )}
          {item.kind === "cue" &&
            !mic.busy &&
            (!answer && !reveal ? (
              <button className="link" onClick={() => show(true)}>
                Show practice version
              </button>
            ) : (
              <div className="example">
                <strong>Practice version</strong>
                <h3>{item.text}</h3>
                <p>{item.tip}</p>
              </div>
            ))}
          {!mic.busy && (
            <button className="link" onClick={finish}>
              Continue
            </button>
          )}
        </>
      )}
      {report && item.kind !== "cue" && (
        <div className="example" role="status">
          <h3>{report.title}</h3>
          <p>{report.why}</p>
          {item.kind === "say-better" && (
            <>
              {report.focus && (
                <p>
                  <strong>Try this</strong> {report.focus}
                </p>
              )}
              {report.optional && (
                <p>
                  <strong>Optional alternative</strong> {report.optional}
                </p>
              )}
              <details>
                <summary>Explore the English</summary>
                <p>
                  {item.id === "l1-doubt"
                    ? "Explain + topic + to someone. For example, “She explained the changes to our supplier.” “Walk me through” asks for the steps in order."
                    : "“Actually” often introduces a correction. “Currently” means now. For example, “We’re currently working on the new release.”"}
                </p>
                {report.practice && (
                  <p>
                    <strong>Practice aloud</strong> {report.practice}
                  </p>
                )}
              </details>
              <details>
                <summary>En español</summary>
                <p lang="es-MX">{item.spanish}</p>
              </details>
            </>
          )}
          <div className="actions">
            <button className="primary" onClick={finish}>
              Continue <Icon name="arrow" />
            </button>
            <button
              className="link"
              onClick={() => {
                offer(false);
                fail(false);
                set(undefined);
                pick([]);
                type("");
              }}
            >
              Try again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export function Drill({
  index,
  complete,
  back,
}: {
  index: number;
  complete: () => void;
  back: () => void;
}) {
  const group = groups[index]!,
    [pos, move] = useState(0);
  const item = group.items[pos];
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>(".work h2")?.setAttribute("tabindex", "-1");
    document.querySelector<HTMLElement>(".work h2")?.focus();
  }, [pos]);
  return (
    <section className="library single">
      <p className="eyebrow">
        {group.name} · {Math.min(pos + 1, group.items.length)} of {group.items.length}
      </p>
      <progress
        aria-label="Current activity"
        value={Math.min(pos + 1, group.items.length)}
        max={group.items.length}
      />
      {item ? (
        <Activity
          key={pos}
          item={item}
          finish={() => {
            if (pos + 1 === group.items.length) complete();
            move(pos + 1);
          }}
        />
      ) : (
        <>
          <h1>Practice complete</h1>
          <p>You reached the end of this set.</p>
          <div className="actions">
            <button className="primary" onClick={back}>
              Choose another drill
            </button>
            <button className="link" onClick={() => move(0)}>
              Repeat set
            </button>
          </div>
        </>
      )}
    </section>
  );
}
