import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Coaching } from "../src/features/ben/Coaching";
import { delivery, estimate } from "../server/scenarios.mjs";
import {
  repaired,
  mistake,
  split,
  promise,
  alternative,
  range,
  scripts,
  speaker,
  ben,
  pressure,
  revise,
  reviewGate,
  simulatedReview,
} from "./rehearsal.mjs";
import "../src/styles/theme.css";
import "../src/features/ben/ben.css";
import "./pressure.css";

// Never send words to a remote voice. Only scripted coaching can be read.
function Takeaway({ advice }) {
  const [message, setMessage] = useState("");
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  function listen() {
    const synth = window.speechSynthesis;
    const voice = synth?.getVoices().find((v) => v.localService && v.lang === "en-US");
    const unavailable = () => setMessage("No offline voice available. Read the coaching above.");
    if (!voice) return unavailable();
    synth.cancel();
    const line = new SpeechSynthesisUtterance(
      [advice.success, advice.why, advice.better].filter(Boolean).join(" "),
    );
    line.voice = voice;
    line.lang = voice.lang;
    line.onerror = unavailable;
    synth.speak(line);
  }
  return (
    <>
      <button className="link" onClick={listen}>
        Hear the takeaway
      </button>
      {message && <p role="status">{message}</p>}
    </>
  );
}
function Rehearsal() {
  const [scene, setScene] = useState(delivery);
  const [turns, setTurns] = useState([]);
  const [phase, setPhase] = useState("reply");
  const [draft, setDraft] = useState("");
  const [sample, setSample] = useState(0);
  const [advice, setAdvice] = useState(null);
  const [previous, setPrevious] = useState("");
  const [guided, setGuided] = useState(false);
  const [editing, setEditing] = useState(-1);
  const [notice, setNotice] = useState("");
  const gate = useRef(reviewGate());
  const checking = useRef(false);
  const heading = useRef(null);
  const field = useRef(null);
  const transfer = scene === estimate;
  const second = turns.length >= 2;
  const prompt = second ? turns[1].content : scene.question;
  const options = transfer
    ? [range]
    : second
      ? [split, promise, alternative, mistake, repaired]
      : scripts;
  const assisted = guided || !!previous || turns.some((t) => t.source !== "typed");
  useEffect(() => {
    if (phase === "edit") field.current?.focus();
    else if (phase !== "thinking" && phase !== "listening") heading.current?.focus();
  }, [phase, prompt]);
  function clear() {
    checking.current = false;
    gate.current.invalidate();
    setNotice("");
    setDraft("");
    setAdvice(null);
    setEditing(-1);
  }
  function reset(next) {
    clear();
    setGuided(false);
    setScene(next);
    setPhase("reply");
    setSample(0);
    setPrevious("");
    setTurns([]);
  }
  function submit(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    const content = draft.trim();
    const updated = editing >= 0 ? revise(turns[editing], content) : speaker(content, "typed");
    accept(updated);
  }
  function accept(turn) {
    const i = editing >= 0 ? editing : turns.length;
    const next = turns.slice(0, i).concat(turn);
    clear();
    setSample(0);
    if (!transfer && i === 0) {
      setTurns([...next, ben(pressure(turn.content))]);
      setPhase("reply");
      setNotice("One follow-up from Ben. Answer in your own words.");
    } else {
      setTurns(next);
      setPhase("confirm");
    }
  }
  function edit(i) {
    clear();
    setGuided(true);
    setPrevious("");
    setTurns(turns.map((t, j) => (j === i ? { ...t, disputed: true } : t)));
    setEditing(i);
    setDraft(turns[i].content);
    setPhase("edit");
  }
  function review() {
    if (checking.current) return;
    checking.current = true;
    setPhase("thinking");
    gate.current.run(
      async () => {
        await new Promise((resolve) => setTimeout(resolve, 550));
        return simulatedReview(scene, turns, assisted ? "assisted" : "independent").catch(() => ({
          withheld: true,
        }));
      },
      (result) => {
        checking.current = false;
        setAdvice(result);
        setPhase("result");
      },
    );
  }
  function replay() {
    setGuided(true);
    setPhase("listening");
    gate.current.run(
      () => new Promise((resolve) => setTimeout(() => resolve(options[sample]), 850)),
      (text) => accept(speaker(text)),
    );
  }
  const composing = phase === "reply" || phase === "edit";
  return (
    <main>
      <header>
        Executive English <span>Offline · Scripted examples only</span>
      </header>
      <article>
        <p className="step">{transfer ? "02 / Executive presentation" : "01 / The delivery"}</p>
        <h1 tabIndex={-1} ref={heading}>
          {phase === "result"
            ? "Your coach"
            : phase === "edit"
              ? "Check what I said"
              : phase === "confirm"
                ? "Review your words"
                : scene.goal}
        </h1>
        {phase === "result" && (
          <>
            <small>
              {assisted ? "Guided or edited practice" : "Independent typed attempt"} · Simulated
              feedback
            </small>
            <Coaching advice={advice} onDispute={() => edit(turns.length - 1)} />
            {!advice.withheld && !advice.clarify && <Takeaway advice={advice} />}
            {previous === mistake && advice.clean && turns.at(-1).content === repaired && (
              <p>
                On this guided retry, you changed “I am agree” to “I agree.” Try the verb again in a
                new situation.
              </p>
            )}
            {previous === mistake && advice.clean && turns.at(-1).content !== repaired && (
              <p>
                The revised plan is clear. You did not use “agree” again, so that grammar point is
                still open.
              </p>
            )}
            {previous === promise && advice.clean && (
              <p>
                On this guided retry, you changed “{previous}” to “{turns.at(-1).content}” The new
                promise fits the confirmed schedule.
              </p>
            )}
            {advice.kind && (
              <button
                onClick={() => {
                  setGuided(true);
                  setPrevious(turns.at(-1).content);
                  setTurns(turns.slice(0, -1));
                  clear();
                  setPhase("reply");
                }}
              >
                Try that answer again
              </button>
            )}
            {!transfer && (
              <button className={advice.kind ? "link" : ""} onClick={() => reset(estimate)}>
                Try the presentation challenge
              </button>
            )}
            {transfer && (
              <>
                <p>
                  {advice.clean
                    ? "Next, practice distinguishing estimates from confirmed figures in another conversation."
                    : "You can practice again at any time."}
                </p>
                <button onClick={() => reset(delivery)}>Start a new rehearsal</button>
              </>
            )}
          </>
        )}
        {phase !== "reply" && <p>{scene.goal}</p>}
        <p>{[...scene.facts, ...scene.constraints].join(" ")}</p>
        <section className="question">
          <strong>{transfer ? "Director" : "Ben · Account manager"}</strong>
          <p>{editing === 0 ? scene.question : prompt}</p>
        </section>
        {turns.length > 0 && phase !== "edit" && phase !== "listening" && (
          <section>
            {turns.map(
              (t, i) =>
                t.role === "user" && (
                  <div key={i} className="turn">
                    <strong>
                      {i === 0 ? "First response" : "Follow-up response"} · {t.source}
                    </strong>
                    <p>{t.content}</p>
                    <button className="link" onClick={() => edit(i)}>
                      Check what I said{second && i === 0 ? " first" : ""}
                    </button>
                  </div>
                ),
            )}
          </section>
        )}
        {notice && <p role="status">{notice}</p>}
        {composing && (
          <form onSubmit={submit}>
            {editing >= 0 && (
              <p>Original wording: {turns[editing].original ?? turns[editing].content}</p>
            )}
            <label htmlFor="reply">
              {editing >= 0 ? "Confirm or correct the wording" : "Your reply in English"}
            </label>
            <textarea
              id="reply"
              ref={field}
              value={draft}
              maxLength={800}
              rows={3}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button disabled={!draft.trim()}>
              {editing >= 0 ? "Use this wording" : "Send reply"}
            </button>
            {editing >= 0 && (
              <button
                type="button"
                className="link"
                onClick={() => {
                  setAdvice({ clarify: true });
                  setPhase("result");
                }}
              >
                I’m not sure
              </button>
            )}
          </form>
        )}
        {phase === "reply" && (
          <details>
            <summary>Replay a simulated response</summary>
            <label>
              Text simulation{" "}
              <select value={sample} onChange={(e) => setSample(Number(e.target.value))}>
                {options.map((_, i) => (
                  <option key={i} value={i}>
                    Take {i + 1}
                  </option>
                ))}
              </select>
            </label>
            <button onClick={replay}>Use simulated turn</button>
            <button
              className="link"
              onClick={() => {
                setNotice("Microphone access denied (simulation). Type your reply below.");
                field.current.focus();
              }}
            >
              Simulate denied access
            </button>
          </details>
        )}
        {phase === "listening" && (
          <>
            <p role="status">Listening · simulation only</p>
            <button
              onClick={() => {
                clear();
                setPhase("reply");
                setNotice("Interrupted. Type or replay your response.");
              }}
            >
              Stop
            </button>
          </>
        )}
        {phase === "confirm" && <button onClick={review}>Confirm and review</button>}
        {phase === "thinking" && <p role="status">Checking your answer…</p>}
        {phase === "result" && advice.withheld && !advice.clarify && (
          <p>
            Self-review:{" "}
            {transfer
              ? "Did you separate a preliminary estimate from a verified figure and name a next step?"
              : "Could Ben repeat your promise accurately and tell the customer what happens next?"}
          </p>
        )}
        <footer>
          Offline review only. No microphone or AI. Feedback is simulated for scripted examples
          only. Other replies stay unscored. Use fictional details. Nothing is saved.
        </footer>
        <button className="link" onClick={() => reset(delivery)}>
          Restart practice
        </button>
      </article>
    </main>
  );
}
if (import.meta.env.DEV) createRoot(document.getElementById("root")).render(<Rehearsal />);
