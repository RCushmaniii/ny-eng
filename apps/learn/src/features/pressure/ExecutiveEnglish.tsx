import { flushSync } from "react-dom";
import { useState, useRef, useEffect } from "react";
import { usePlayback } from "../ben/usePlayback";
import {
  type Attempt,
  type Review,
  type Turn,
  type History,
  save,
  recent,
  forget,
  target,
} from "./evidence";
import {
  LearningDashboard,
  ChallengeBriefing,
  CoachingReview,
  AttemptComparison,
  Progress,
  tasks,
} from "./Presentation";
import { ConversationStudio } from "./ConversationStudio";
import "./pressure.css";

import {
  readCounts,
  storeCounts,
  isSpeaking,
  Library,
  Drill,
  SpeakingList,
  Results,
  groupName,
  type Completions,
} from "./Practice";
import { title, Icon, SkillRecord } from "./Presentation";
import { openingTarget } from "./evidence";
const menu = {
  home: "Home",
  drills: "Drills",
  "speaking-drills": "Speaking drills",
  speaking: "Impromptu Speaking",
  progress: "Progress",
} as const;
type Page =
  | "drills"
  | "speaking-drills"
  | "drill"
  | "speaking"
  | "progress"
  | "home"
  | "brief"
  | "studio"
  | "confirm"
  | "coach"
  | "compare"
  | "summary"
  | "return";
async function api<T>(payload: object): Promise<T> {
  const r = await fetch("/api/ben", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
    signal: AbortSignal.timeout(49000),
  });
  if (!r.ok) throw r.status;
  return r.json();
}
function entryPage(): Page {
  const hash = window.location.hash.slice(1);
  return hash === "speaking-drills" ||
    hash === "drills" ||
    hash === "speaking" ||
    hash === "progress"
    ? hash
    : recent()
      ? "return"
      : "home";
}
export default function ExecutiveEnglish() {
  const [drill, choose] = useState(0),
    [done, record] = useState<Completions>(readCounts);
  useEffect(() => storeCounts(done), [done]);
  const [narrating, narrate] = useState(false);
  const [history, setHistory] = useState<History>(() => recent() ?? {});
  const [page, setPage] = useState<Page>(entryPage);
  const [second, setSecond] = useState(false),
    [voice, setVoice] = useState(false),
    [busy, setBusy] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]),
    [question, setQuestion] = useState("");
  const [first, setFirst] = useState<Attempt>(),
    [last, setLast] = useState<Attempt>(),
    [error, setError] = useState("");
  const [editing, setEditing] = useState(false),
    [tips, setTips] = useState<string[]>([]);
  const [guided, setGuided] = useState(false);
  const session = useRef(""),
    epoch = useRef(0),
    lock = useRef(false),
    closing = useRef(Promise.resolve());
  const media = usePlayback();
  const [videoAvailable, setVideoAvailable] = useState(false);
  useEffect(() => {
    void api<{ video: boolean }>({ action: "mode" })
      .then((r) => setVideoAvailable(r.video === true))
      .catch(() => {});
  }, []);
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.getVoices();
    if (page === "coach" && voice && last && !document.hidden) {
      const r = last.review;
      const text = r.withheld
        ? second
          ? "I couldn’t assess that answer reliably. For the slide, label the range as preliminary and say when you’ll confirm it."
          : "I couldn’t assess that answer reliably. Pair each quantity with a delivery day and propose a next step."
        : [r.success, r.why, r.better && "For example, " + r.better].filter(Boolean).join(" ");
      const v = synth.getVoices().find((v) => v.localService && v.lang === "en-US");
      if (v && text) hear(text);
    }
    return () => {
      synth.cancel();
      narrate(false);
    };
  }, [page, last, voice, second]);
  const task = tasks[second ? 1 : 0];
  function leave() {
    epoch.current++;
    lock.current = false;
    setBusy(false);
    setError("");
    media.close();
    window.speechSynthesis?.cancel();
    const id = session.current;
    session.current = "";
    if (id)
      closing.current = api({ action: "end", id }).then(
        () => {},
        () => {},
      );
  }
  useEffect(() => {
    document.title = "Executive English · English Under Pressure";
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector<HTMLElement>(".pressure main")?.focus({ preventScroll: true });
  }, [page]);
  function clear() {
    setTurns([]);
    setFirst(undefined);
    setLast(undefined);
    setEditing(false);
    setGuided(false);
  }
  function home() {
    leave();
    clear();
    setTips([]);
    const saved = recent();
    setHistory(saved ?? {});
    setPage(saved ? "return" : "home");
  }
  useEffect(() => {
    function restore() {
      home();
      setPage(entryPage());
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  useEffect(() => {
    if (
      page === "return" ||
      page === "home" ||
      page === "progress" ||
      page === "speaking" ||
      page === "speaking-drills" ||
      page === "drills"
    ) {
      const hash = page === "return" || page === "home" ? "" : "#" + page;
      if (window.location.hash !== hash)
        window.history.pushState(
          null,
          "",
          window.location.pathname + window.location.search + hash,
        );
    }
  }, [page]);
  function navigate(to: keyof typeof menu) {
    home();
    if (to !== "home") setPage(to);
  }
  function open(next: boolean, continueSession = false) {
    leave();
    clear();
    setSecond(next);
    setQuestion(tasks[next ? 1 : 0].question);
    if (!continueSession) {
      setHistory(
        next
          ? {
              first: history.first,
              retry: history.retry,
              revised: history.revised,
              point: history.point,
            }
          : {},
      );
      setTips([]);
    }
    setPage("brief");
  }
  function run(job: (ticket: number) => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    const ticket = ++epoch.current;
    job(ticket)
      .catch((e) => {
        if (ticket !== epoch.current) return;
        setError(
          e === 429
            ? "A call is already open or the practice allowance has been reached. Close any other conversation before restarting."
            : e === 410
              ? "This session has expired. Start the challenge again."
              : "The connection was interrupted. Your response hasn’t been scored. Please try again.",
        );
      })
      .finally(() => {
        if (epoch.current === ticket) {
          lock.current = false;
          setBusy(false);
        }
      });
  }
  function play(index: number, id: string) {
    return media.play(api({ action: "audio", index, id }));
  }
  function begin(speak: boolean, animated = false) {
    if (speak) media.unlock();
    run(async (ticket) => {
      await closing.current;
      if (epoch.current !== ticket) return;
      const { id } = await api<{ id: string }>({
        action: "start",
        mode: "live",
        lesson: task.id,
        consent: true,
        quiet: !speak,
        animated: animated && speak && !second,
      });
      if (epoch.current !== ticket) {
        void api({ action: "end", id }).catch(() => {});
        return;
      }
      session.current = id;
      setVoice(speak);
      flushSync(() => setPage("studio"));
      if (speak) {
        const opening = api<{ pcm: string; first: number; ms: number }>({
          action: "audio",
          index: 0,
          id,
        });
        if (animated && !second) {
          void opening.catch(() => {});
          await media.connect(api({ action: "avatar", id }));
        }
        if (epoch.current === ticket && !document.hidden) void media.play(opening);
        else void opening.catch(() => {});
      }
    });
  }
  function submit(t: Turn) {
    if (lock.current) return;
    setVoice(voice && t.source === "recognition");
    media.stop();
    if (!second && !turns.length) {
      setTurns([t]);
      follow(t);
    } else {
      media.disconnect();
      setTurns([...turns, t]);
      setEditing(false);
      setPage("confirm");
    }
  }
  function follow(t: Turn) {
    run(async (ticket) => {
      const id = session.current;
      const result = await api<{ question: string }>({ action: "follow", id, text: t.text });
      if (epoch.current !== ticket) return;
      setQuestion(result.question);
      if (voice && t.source === "recognition" && !document.hidden) void play(1, id);
    });
  }
  function assess() {
    run(async (ticket) => {
      const adjusted = turns.some((t) => t.source === "edited");
      const review = await api<Review>({
        action: "review",
        id: session.current,
        turns: turns.map(({ text, source }) => ({ text, source })),
        guided,
        confirmed: true,
      });
      if (ticket !== epoch.current) return;
      const attempt = { review, turns, question, guided: guided || adjusted };
      setLast(attempt);
      if (!guided) setFirst(attempt);
      setPage(guided && first && !first.review.withheld && !review.withheld ? "compare" : "coach");
    });
  }
  function correct() {
    ++epoch.current;
    lock.current = false;
    setBusy(false);
    setError("");
    setLast(undefined);
    if (!guided) setFirst(undefined);
    setEditing(true);
    setPage("confirm");
  }
  function retry() {
    if (first && openingTarget(first)) {
      leave();
      setGuided(true);
      setTurns([]);
      setQuestion(task.question);
      setPage("brief");
      return;
    }
    setGuided(true);
    setTurns(turns.slice(0, -1));
    setPage("studio");
    setError("");
    if (voice) {
      media.unlock();
      void play(second ? 0 : 1, session.current);
    }
  }
  function next() {
    if (!last) return;
    const h: History = second
      ? {
          ...history,
          transfer: first?.review.assessment,
          transferRetry: guided ? last.review.assessment : undefined,
          point: first?.review.priority ?? history.point,
          edited: first?.turns.some((t) => t.source === "edited"),
          typed: first?.turns.at(-1)?.source === "typed",
        }
      : {
          first: first?.review.assessment,
          retry: guided ? last.review.assessment : undefined,
          revised: first?.guided || last.turns.some((t) => t.source === "edited"),
          point: first?.review.priority,
        };
    setHistory(h);
    const example = last.review.better ?? first?.review.better;
    if (example) setTips((old) => [...old, example]);
    if (h.first || h.retry || h.transfer || h.transferRetry) save(h);
    if (!second) open(true, true);
    else {
      leave();
      clear();
      setPage("summary");
    }
  }
  function hear(text: string) {
    const synth = window.speechSynthesis;
    const v = synth?.getVoices().find((v) => v.localService && v.lang === "en-US");
    if (!v) {
      setError("An English voice isn’t available on this device. The example is above.");
      return;
    }
    synth.cancel();
    const line = new SpeechSynthesisUtterance(text);
    line.voice = v;
    line.onend = line.onerror = () => narrate(false);
    narrate(true);
    synth.speak(line);
  }
  const studio = page === "studio";
  const section =
    page === "speaking-drills" || (page === "drill" && isSpeaking(drill))
      ? "speaking-drills"
      : page === "drill" || page === "drills"
        ? "drills"
        : page === "home" || page === "return"
          ? "home"
          : page === "progress" || page === "summary"
            ? "progress"
            : "speaking";
  const hasSpeech = !!(history.first || history.retry || history.transfer || history.transferRetry);
  const step =
    page === "brief"
      ? title(second)
      : page === "confirm"
        ? "Transcript"
        : page === "coach"
          ? "Coaching"
          : page === "compare"
            ? "Compare attempts"
            : page === "summary"
              ? "Session summary"
              : page === "drill"
                ? groupName(drill)
                : undefined;

  return (
    <div className="pressure">
      <header className="brand">
        <button onClick={home}>
          <img src="/favicon.svg" alt="" />
          Executive English
        </button>
        {studio ? (
          <button onClick={home}>
            End conversation <Icon name="exit" />
          </button>
        ) : (
          <>
            <nav aria-label="Main">
              {(Object.keys(menu) as (keyof typeof menu)[]).map((k) => (
                <button
                  key={k}
                  aria-current={section === k ? "page" : undefined}
                  onClick={() => navigate(k)}
                >
                  {menu[k]}
                </button>
              ))}
            </nav>
            <span aria-label="Robert Cushman">RC</span>
          </>
        )}
      </header>
      <main id="main" tabIndex={-1} className={studio ? "in-call" : ""}>
        {page !== "home" && page !== "return" && !studio && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <button onClick={home}>Home</button>
            <span>›</span>
            {step ? (
              <>
                <button onClick={() => navigate(section)}>{menu[section]}</button>
                <span>›</span>
                <strong>{step}</strong>
              </>
            ) : (
              <strong>{menu[section]}</strong>
            )}
          </nav>
        )}
        {error && (
          <div role="alert">
            {error}{" "}
            <button className="link" onClick={() => open(second)}>
              Restart challenge
            </button>
          </div>
        )}
        {(page === "drills" || page === "speaking-drills") && (
          <Library
            spoken={page === "speaking-drills"}
            done={done}
            choose={(n) => {
              choose(n);
              setPage("drill");
            }}
          />
        )}
        {page === "drill" && (
          <Drill
            index={drill}
            back={() => navigate(isSpeaking(drill) ? "speaking-drills" : "drills")}
            complete={() => {
              const n = groupName(drill)!;
              record((old) => ({ ...old, [n]: (old[n] ?? 0) + 1 }));
            }}
          />
        )}
        {page === "speaking" && <SpeakingList open={open} />}
        {page === "progress" && (
          <section className="library">
            <h1>Progress</h1>
            {Object.keys(done).length > 0 && (
              <>
                <Results done={done} />
                <button className="link clear-drills" onClick={() => record({})}>
                  Clear drill history
                </button>
              </>
            )}
            {hasSpeech ? (
              <div className="session-results">
                <SkillRecord history={history} />
                <div className="actions">
                  <button className="primary" onClick={() => navigate("speaking")}>
                    Choose a challenge
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p>
                  Complete a speaking challenge to see feedback here. Drill practice stays separate.
                </p>
                <div className="actions">
                  <button className="primary" onClick={() => navigate("drills")}>
                    Choose a drill
                  </button>
                  <button className="link" onClick={() => navigate("speaking")}>
                    Try a conversation
                  </button>
                </div>
              </>
            )}
          </section>
        )}
        {narrating && (
          <button
            className="link"
            onClick={() => {
              window.speechSynthesis.cancel();
              narrate(false);
            }}
          >
            Stop coaching audio
          </button>
        )}
        {page === "home" && <LearningDashboard open={open} />}
        {page === "brief" && (
          <ChallengeBriefing
            videoAvailable={videoAvailable}
            second={second}
            busy={busy}
            begin={begin}
          />
        )}
        {studio && (
          <ConversationStudio
            video={
              !second && (
                <>
                  <video
                    aria-hidden
                    className="portrait live-video"
                    style={{ opacity: media.connected ? 1 : 0 }}
                    ref={media.video}
                    autoPlay
                    muted
                    playsInline
                  />
                  <audio ref={media.audio} autoPlay />
                </>
              )
            }
            second={second}
            voice={voice}
            question={question}
            focus={guided && first ? target(first.review) : undefined}
            review={
              first && openingTarget(first)
                ? undefined
                : () => {
                    if (first && openingTarget(first)) {
                      home();
                      return;
                    }
                    media.stop();
                    setQuestion(first!.question);
                    setTurns(first!.turns);
                    setLast(first);
                    setGuided(false);
                    setPage("coach");
                  }
            }
            previous={turns[0]?.text}
            submit={submit}
            interrupt={media.stop}
            busy={busy || !!error}
            status={media.status}
            warning={second ? media.warning.replaceAll("Ben", "Dana") : media.warning}
          />
        )}
        {studio && error && turns[0] && (
          <button className="primary" onClick={() => follow(turns[0]!)}>
            Retry connection
          </button>
        )}
        {page === "confirm" && (
          <div className="confirm">
            <h1>{busy ? "Reviewing your answer…" : "Check what I said"}</h1>
            <p>
              {busy
                ? "Your coach is reviewing the whole exchange."
                : "Make sure the wording is right before you ask for coaching."}
            </p>
            {turns.map((t, i) => (
              <div key={i} className="panel">
                <strong>{i === 0 ? task.question : question}</strong>
                {editing ? (
                  <label>
                    Your answer
                    <textarea
                      rows={3}
                      maxLength={800}
                      disabled={busy}
                      value={t.text}
                      onChange={(e) =>
                        setTurns(
                          turns.map((v, j) =>
                            i === j ? { ...v, text: e.target.value, source: "edited" } : v,
                          ),
                        )
                      }
                    />
                  </label>
                ) : (
                  <p>{t.text}</p>
                )}
              </div>
            ))}
            <div className="actions">
              <button
                className="primary"
                disabled={busy || turns.some((t) => !t.text.trim())}
                onClick={assess}
              >
                {busy ? "Reviewing…" : "Confirm and get coaching"}
              </button>
              {(!editing || busy) && (
                <button className="link" onClick={correct}>
                  Correct what I said
                </button>
              )}
              <button className="link" onClick={() => open(second)}>
                Start over
              </button>
            </div>
          </div>
        )}
        {page === "coach" && last && (
          <CoachingReview
            second={second}
            attempt={last}
            correct={correct}
            retry={retry}
            next={next}
            hear={hear}
          />
        )}
        {page === "compare" && first && last && (
          <AttemptComparison
            first={first}
            last={last}
            second={second}
            correct={correct}
            retry={retry}
            next={next}
          />
        )}
        {(page === "summary" || page === "return") && (
          <Progress
            returning={page === "return"}
            history={history}
            open={open}
            finish={home}
            reset={() => {
              forget();
              record({});
              setHistory({});
              setPage("home");
            }}
          >
            <h3>{tips.length ? "Today’s useful expressions" : "For your next conversation"}</h3>
            {tips.length ? (
              tips.map((tip, i) => <p key={i}>{tip}</p>)
            ) : (
              <p>What can you confirm now? What still needs checking? Who will follow up?</p>
            )}
          </Progress>
        )}
      </main>
    </div>
  );
}
