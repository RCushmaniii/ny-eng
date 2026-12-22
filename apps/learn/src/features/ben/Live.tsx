import { useState, useEffect, useRef } from "react";
import { Link } from "../../router";
import { useVoice } from "../studio/Sound";
import { task } from "../studio/practice";
import ben from "../studio/ben.webp";
import { usePlayback } from "./usePlayback";

type Feedback = Record<"strength" | "evidence" | "focus" | "alternative" | "why" | "retry", string>;
type Turn = { text: string; reply: string };
async function post(body: object) {
  const res = await fetch("/api/ben", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(16000),
    keepalive: true,
  });
  if (!res.ok) throw res.status;
  return res.json();
}
function release(id: string) {
  if (id) void post({ action: "end", id }).catch(() => {});
}
export default function Live() {
  const media = usePlayback();
  const [video, setVideo] = useState(false),
    [draft, setDraft] = useState(""),
    [busy, setBusy] = useState(""),
    [error, setError] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]),
    [feedback, setFeedback] = useState<Feedback>(),
    [dispute, setDispute] = useState(false);
  const [phase, setPhase] = useState<"intro" | "talk" | "review">("intro");
  const session = useRef(""),
    lock = useRef(false),
    epoch = useRef(0),
    heard = useRef(0);
  const input = useRef<HTMLTextAreaElement>(null);
  const voice = useVoice((text) => {
    heard.current = performance.now();
    setDraft((old) => [old, text].filter(Boolean).join(" "));
    input.current?.focus();
  });
  const latest = turns.at(-1)?.reply ?? task.question;
  const quiet = () => document.documentElement.classList.contains("quiet");
  function leave() {
    epoch.current++;
    media.close();
    release(session.current);
    session.current = "";
  }
  useEffect(() => {
    const hide = () => {
      if (document.hidden) media.stop();
    };
    window.addEventListener("pagehide", leave);
    document.addEventListener("visibilitychange", hide);
    return () => {
      window.removeEventListener("pagehide", leave);
      document.removeEventListener("visibilitychange", hide);
      leave();
    };
  }, []);
  async function read(index: number) {
    if (!quiet() && !document.hidden)
      await media.play(post({ action: "audio", id: session.current, index }));
  }
  async function review(count: number) {
    setPhase("review");
    if (count) {
      setBusy("Reviewing your English…");
      const version = epoch.current;
      try {
        const result = await post({ action: "coach", id: session.current });
        if (version === epoch.current) setFeedback(result);
      } catch {
        setError("Coaching unavailable. Your conversation is still here for review.");
      }
    }
    release(session.current);
    session.current = "";
  }
  async function act(action: "start" | "turn" | "finish") {
    if (lock.current) return;
    lock.current = true;
    const version = epoch.current;
    setError("");
    media.stop();
    voice.cancel();
    try {
      if (action === "finish") {
        await review(turns.length);
        return;
      }
      if (!quiet()) media.unlock();
      if (action === "start") {
        setBusy("Connecting…");
        const { id } = await post({
          action,
          mode: "live",
          consent: true,
          animated: video && !quiet(),
        });
        if (version !== epoch.current) {
          release(id);
          return;
        }
        session.current = id;
        setPhase("talk");
        setBusy("");
        if (video && !quiet()) await media.connect(post({ action: "avatar", id }));
        if (version === epoch.current) await read(0);
      } else {
        const text = draft.trim();
        if (!text || text.length > 800) return;
        setBusy("Ben is thinking…");
        const start = performance.now();
        const result = await post({ action, id: session.current, index: turns.length, text });
        if (version !== epoch.current) return;
        performance.measure("ben-turn", { start });
        setTurns((t) => [...t, { text, reply: result.reply }]);
        setDraft("");
        setBusy("");
        const count = turns.length + 1;
        await read(count);
        if (version !== epoch.current) return;
        if (heard.current) performance.measure("ben-transcript-to-ready", { start: heard.current });
        heard.current = 0;
        if (result.done || result.limited) await review(count);
      }
    } catch (e) {
      setError(
        e === 429
          ? "Practice limit reached. End this session or try again later."
          : e === 410
            ? "Session expired. Your transcript is still available. End to restart."
            : e === 409
              ? "Your previous reply was received. Retry the same wording to recover it."
              : "Connection interrupted. Your reply is safe. Retry the same wording.",
      );
    } finally {
      lock.current = false;
      setBusy("");
    }
  }
  function retry() {
    leave();
    setTurns([]);
    setFeedback(undefined);
    setError("");
    setDraft("");
    setDispute(false);
    setPhase("intro");
  }
  const talking = phase === "talk",
    intro = phase === "intro";
  useEffect(() => {
    if (phase === "review" && !media.status && media.connected) media.disconnect();
  }, [phase, media.status, media.connected]);
  const pending =
    !!busy || media.status.includes("Connecting") || media.status.includes("Preparing");
  return (
    <section className="ben-room">
      <aside>
        <img hidden={media.connected} src={ben} alt="" />
        <video ref={media.video} hidden={!media.connected} autoPlay muted playsInline />
        <audio ref={media.audio} autoPlay />
        <div>
          <small>Sales · {media.connected ? "Test avatar" : "4:45 PM"}</small>
          <h1>Ben Carter</h1>
        </div>
      </aside>
      <div className="ben-dialog">
        <header>
          <span>Challenge 01 · The delayed launch</span>
          <strong>AI practice · Unscored</strong>
        </header>
        {intro ? (
          <>
            <h2>What can Ben promise his customer?</h2>
            <p>{task.situation}</p>
            <label>
              <input
                type="checkbox"
                checked={video}
                onChange={(e) => setVideo(e.target.checked)}
                disabled={pending}
              />{" "}
              Try live video with a Simli test face
            </label>
            <small>
              Starting sends your reviewed replies to OpenAI for AI conversation, generated speech
              and coaching. Safety logs may last up to 30 days. Use fictional details. Video sends
              Ben’s generated audio to Simli. Quiet mode skips audio and video.
            </small>
            <button className="main-cta" onClick={() => act("start")} disabled={pending}>
              Start conversation
            </button>
          </>
        ) : (
          <>
            <details>
              <summary>Conversation transcript</summary>
              <p>Ben · {task.question}</p>
              {turns.map((t, i) => (
                <div key={i}>
                  <p>You · {t.text}</p>
                  <p>Ben · {t.reply}</p>
                </div>
              ))}
            </details>
            {turns.length > 0 && <p className="ben-you">You · {turns.at(-1)?.text}</p>}
            <h2 aria-live="polite">{latest}</h2>
            <div className="ben-actions">
              {media.status ? (
                <button disabled={media.status.includes("Connecting")} onClick={() => media.stop()}>
                  Stop playback
                </button>
              ) : (
                media.last.current && (
                  <>
                    <button
                      disabled={voice.busy || pending}
                      onClick={() => {
                        media.unlock();
                        void media.play();
                      }}
                    >
                      Repeat
                    </button>
                    <button
                      disabled={voice.busy || pending}
                      onClick={() => {
                        media.unlock();
                        void media.play(null, true);
                      }}
                    >
                      Slower · audio only
                    </button>
                  </>
                )
              )}
            </div>
            {talking && (
              <>
                <label>
                  Your reply
                  <textarea
                    ref={input}
                    rows={2}
                    readOnly={voice.busy || pending}
                    placeholder="Speak or type, then review and send"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                </label>
                {draft.length > 800 && <p>Shorten your reply to 800 characters.</p>}
                <div className="ben-actions">
                  {voice.busy ? (
                    <>
                      <button
                        disabled={voice.phase !== "live"}
                        className="main-cta"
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
                          className={!draft ? "main-cta" : ""}
                          disabled={pending}
                          onClick={() => {
                            media.stop();
                            voice.start();
                          }}
                        >
                          Use mic
                        </button>
                      )}
                      <button
                        className={draft || !voice.available ? "main-cta" : ""}
                        disabled={pending || !draft.trim() || draft.length > 800}
                        onClick={() => act("turn")}
                      >
                        Send reply
                      </button>
                    </>
                  )}
                  <button disabled={pending} onClick={() => act("finish")}>
                    End conversation
                  </button>
                </div>
                <small>
                  {voice.available
                    ? "Your browser may send audio to its recognition service. Check what it heard before sending."
                    : "Microphone recognition unavailable here. Type instead."}
                </small>
                <details>
                  <summary>Need a hint?</summary>What remains uncertain? When can you contact Ben?
                  <p lang="es-MX">
                    ¿Qué falta por confirmar? ¿Cuándo le puedes dar una actualización a Ben?
                  </p>
                </details>
              </>
            )}
            {phase === "review" && (
              <>
                <h3>English coaching</h3>
                {feedback && !dispute && (
                  <>
                    <blockquote>“{feedback.evidence}”</blockquote>
                    <p>{feedback.strength}</p>
                    <p>{feedback.focus}</p>
                    <strong>Try saying</strong>
                    <p>{feedback.alternative}</p>
                    <p>{feedback.why}</p>
                    <p>Next time · {feedback.retry}</p>
                  </>
                )}
                {feedback && (
                  <button onClick={() => setDispute(!dispute)}>
                    {dispute ? "Restore feedback" : "Set aside inaccurate feedback"}
                  </button>
                )}
                <button disabled={pending} className="main-cta" onClick={retry}>
                  Try again
                </button>
              </>
            )}
          </>
        )}
        <div role="status">
          {voice.busy
            ? voice.phase === "live"
              ? "Listening… " + voice.partial
              : voice.phase === "starting"
                ? "Starting microphone…"
                : "Finishing…"
            : voice.problem || busy || media.status}
        </div>
        {media.warning && !intro && <small>{media.warning}</small>}
        {error && <p role="alert">{error}</p>}
        <footer>
          <Link to="/sample">Original exercise →</Link>
          <span>Private · 5 minutes · Up to 6 replies</span>
        </footer>
      </div>
    </section>
  );
}
