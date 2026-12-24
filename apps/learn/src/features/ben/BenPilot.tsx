import { useEffect, useRef, useState } from "react";
import { Link } from "../../router";
import { LESSON_1 } from "../lesson/lesson1";
import { Player, stopAudio, useVoice } from "../studio/Sound";
import { task } from "../studio/practice";
import ben from "../studio/ben.webp";
import "./ben.css";
import { Prepare } from "./Prepare";
import Live from "./Live";

type Mode = "demo" | "live";
type Exchange = { text: string; reply: string };
async function api(body: object) {
  const res = await fetch("/api/ben", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(14000),
    keepalive: true,
  });
  if (!res.ok) throw res.status;
  return res.json();
}
function release(id: string) {
  if (id) void api({ action: "end", id }).catch(() => {});
}
export default function BenPilot() {
  const [videoAvailable, setVideoAvailable] = useState(false);
  const [preparing, setPreparing] = useState(location.hash === "#cycle");
  const [mode, setMode] = useState<Mode>();
  const [access, setAccess] = useState("");
  const [consent, setConsent] = useState(false);
  const [draft, setDraft] = useState("");
  const [examples, setExamples] = useState<string[]>([]);
  const [turns, setTurns] = useState<Exchange[]>([]);
  const [state, setState] = useState<"intro" | "active" | "done" | "limited" | "ended">("intro");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceName, setVoiceName] = useState<SpeechSynthesisVoice>();
  const id = useRef("");
  const lock = useRef(false);
  const alive = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const voice = useVoice((words) => setDraft((old) => [old, words].filter(Boolean).join(" ")));
  const demo = mode === "demo",
    active = state === "active",
    intro = state === "intro";
  const latest = turns.at(-1)?.reply ?? task.question;
  const current = LESSON_1.cast.ben!;
  function silence() {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    stopAudio();
  }
  useEffect(() => {
    alive.current = true;
    let disposed = false;
    api({ action: "mode" })
      .then((r) => {
        if (!disposed) {
          setVideoAvailable(r.video === true);
          setMode(r.mode);
        }
      })
      .catch((error) => {
        if (!disposed)
          setError(
            error === 429
              ? "Too many requests. Wait one minute, then reload this page."
              : "Practice is offline. Reload this page to reconnect.",
          );
      });
    const synth = window.speechSynthesis;
    const voices = () =>
      setVoiceName(synth?.getVoices().find((v) => v.localService && v.lang === "en-US"));
    voices();
    synth?.addEventListener("voiceschanged", voices);
    const leave = () => {
      release(id.current);
      id.current = "";
      silence();
    };
    window.addEventListener("pagehide", leave);
    return () => {
      alive.current = false;
      disposed = true;
      leave();
      synth?.removeEventListener("voiceschanged", voices);
      window.removeEventListener("pagehide", leave);
    };
  }, []);
  function play() {
    silence();
    if (!voiceName) return;
    const line = new SpeechSynthesisUtterance(latest);
    line.voice = voiceName;
    line.onend = () => setSpeaking(false);
    line.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(line);
  }
  async function submit() {
    if (lock.current || voice.busy || !mode) return;
    silence();
    voice.cancel();
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      if (intro) {
        const result = await api({ action: "start", mode, consent, access });
        if (!alive.current) {
          release(result.id);
          return;
        }
        id.current = result.id;
        setExamples(result.examples);
        setAccess("");
        setState("active");
      } else {
        const text = draft.trim();
        const result = await api({ action: "turn", id: id.current, index: turns.length, text });
        if (!alive.current) return;
        setTurns((t) => [...t, { text, reply: result.reply }]);
        setDraft("");
        setExamples(result.examples);
        if (result.done || result.limited) {
          release(id.current);
          id.current = "";
          setState(result.done ? "done" : "limited");
        }
      }
      requestAnimationFrame(() => heading.current?.focus());
    } catch (e) {
      setError(
        e === 422
          ? "This demo only plays the sample lines. Choose one below to continue."
          : e === 410
            ? "This session expired. Your words are still here. End practice to restart."
            : e === 403
              ? "Check your pilot access code and consent."
              : e === 429
                ? "Practice limit reached. Try again later or use the original exercise."
                : e === 409
                  ? "That turn was already sent. Retry the original wording or end practice."
                  : intro
                    ? "Couldn’t start practice. Check your connection and try again."
                    : "Connection interrupted. Retry the same reply or end practice. A live retry may incur usage.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  function finish() {
    silence();
    voice.cancel();
    release(id.current);
    id.current = "";
    setState("ended");
    setError("");
  }
  function reset() {
    silence();
    setDraft("");
    setTurns([]);
    setState("intro");
    setError("");
    setConsent(false);
  }
  if (mode === "live" && preparing) return <Prepare finish={() => setPreparing(false)} />;
  if (mode === "live") return <Live videoAvailable={videoAvailable} />;
  return (
    <section className="ben-room">
      <aside>
        <img src={ben} alt="" />
        <div>
          <small>Sales · 4:45 PM</small>
          <h1 tabIndex={-1}>{current.name}</h1>
        </div>
      </aside>
      <div className="ben-dialog">
        <header>
          <span>Challenge 01 · The delayed launch</span>
          <strong>{!mode ? "Connecting" : demo ? "Scripted demo" : "AI pilot"} · Unscored</strong>
        </header>
        {intro && <p>{task.situation} Help Ben decide what he can tell his customer.</p>}
        {turns.length > 0 && (
          <details>
            <summary>Review the conversation</summary>
            <p>Ben · {task.question}</p>
            {turns.map((t, i) => (
              <div key={i}>
                <p>You · {t.text}</p>
                <p>Ben · {t.reply}</p>
              </div>
            ))}
          </details>
        )}
        {turns.length > 0 && <p className="ben-you">You · {turns.at(-1)?.text}</p>}
        <h2 ref={heading} tabIndex={-1}>
          {latest}
        </h2>
        {!turns.length ? (
          <Player text={task.question} label="Hear Ben’s question" disabled={busy} />
        ) : (
          voiceName && (
            <button disabled={voice.busy || busy} onClick={speaking ? silence : play}>
              {speaking ? "Stop audio" : "Listen · device voice"}
            </button>
          )
        )}
        {intro && mode && (
          <>
            {demo ? (
              <p>
                Try a sample path. Ben’s replies are scripted. This demo can’t interpret your own
                words.
              </p>
            ) : (
              <>
                <label>
                  Pilot code
                  <input
                    type="password"
                    autoComplete="off"
                    value={access}
                    onChange={(e) => setAccess(e.target.value)}
                  />
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />{" "}
                  Send my edited text and conversation history to OpenAI for AI replies. Safety logs
                  may retain content for up to 30 days. Use fictional details only.
                </label>
              </>
            )}
            <button
              className="main-cta"
              disabled={busy || (!demo && (!consent || !access))}
              onClick={submit}
            >
              {demo ? "Try a sample path" : "Start conversation"}
            </button>
          </>
        )}
        {active && (
          <>
            {examples.length > 0 && (
              <div className="ben-examples">
                <small>Choose a scripted reply to try</small>
                {examples.map((line) => (
                  <button
                    key={line}
                    disabled={busy || voice.busy}
                    onClick={() => {
                      setError("");
                      setDraft(line);
                      voice.cancel();
                    }}
                  >
                    {line}
                  </button>
                ))}
              </div>
            )}
            <label>
              Your reply
              <textarea
                rows={2}
                placeholder={demo ? "Choose a sample above" : "What would you tell Ben?"}
                readOnly={busy || voice.busy}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
            </label>
            {draft.length > 800 && (
              <p>Shorten your reply to 800 characters. Your transcript is editable.</p>
            )}
            {voice.available && (
              <small>
                Your browser may send audio to its speech service when you use the mic. Review the
                transcript before sending.
              </small>
            )}
            <div className="ben-actions">
              {voice.busy ? (
                <>
                  <button
                    className="main-cta"
                    disabled={voice.phase !== "live"}
                    onClick={voice.finish}
                  >
                    Finish speaking
                  </button>
                  <button onClick={voice.cancel}>Cancel</button>
                </>
              ) : (
                <>
                  {voice.available && (
                    <button
                      disabled={busy}
                      onClick={() => {
                        silence();
                        voice.start();
                      }}
                    >
                      Use mic
                    </button>
                  )}
                  <button
                    className="main-cta"
                    disabled={busy || !draft.trim() || draft.length > 800}
                    onClick={submit}
                  >
                    Send reply
                  </button>
                </>
              )}
              <button disabled={busy} onClick={finish}>
                End practice
              </button>
            </div>
            <details>
              <summary>Need a hint?</summary>What is still uncertain? When will you update Ben?
              <p lang="es-MX">
                ¿Qué falta por confirmar? ¿Cuándo le vas a dar una actualización a Ben?
              </p>
            </details>
          </>
        )}
        <div role="status">
          {busy
            ? intro
              ? "Starting…"
              : demo
                ? "Loading sample…"
                : "Ben is thinking…"
            : voice.busy
              ? voice.phase === "live"
                ? "Listening… " + voice.partial
                : voice.phase === "starting"
                  ? "Starting microphone…"
                  : "Finishing…"
              : voice.problem || (speaking ? "Playing device voice…" : "")}
        </div>
        {error && <p role="alert">{error}</p>}
        {!intro && !active && (
          <>
            <h3>
              {state === "done"
                ? "Conversation complete"
                : state === "limited"
                  ? "Practice limit reached"
                  : "Practice ended"}
            </h3>
            <p>
              Self-review · Did you explain what’s uncertain and say when you’ll update Ben? No
              score or coaching was recorded.
            </p>
            <button className="main-cta" onClick={reset}>
              Try again
            </button>
          </>
        )}
        <footer>
          <Link to="/sample">Original exercise →</Link>
          <span>Private practice · 6 replies max</span>
        </footer>
      </div>
    </section>
  );
}
