import { useEffect, useRef, useState, type MouseEvent } from "react";
import { preference, remember } from "../features/home/drills";
import { LESSON_1 } from "../features/lesson/lesson1";
import { readDraft } from "../features/lesson/session";
import { stopAudio } from "../features/studio/Sound";
import { Link, type RouteId } from "../router";
import { useSpanishHeader } from "../language";

const DESTINATIONS = [
  { id: "dashboard", label: "Home", icon: "M3 11l9-7 9 7v9h-6v-6H9v6H3z" },
  {
    id: "learn",
    label: "Learn",
    icon: "M3 5h6a3 3 0 0 1 3 3v12a3 3 0 0 0-3-2H3zM21 5h-6a3 3 0 0 0-3 3v12a3 3 0 0 1 3-2h6z",
  },
  { id: "practice", label: "Practice", icon: "M3 10a9 9 0 1 1 1 7M3 4v6h6" },
  { id: "simulate", label: "Simulate", icon: "M4 5h16v11H11l-5 4v-4H4z" },
  { id: "progress", label: "Progress", icon: "M5 20v-7M12 20V5M19 20V9" },
] as const;

const PREFERENCES = [
  { key: "large", label: "Larger text" },
  { key: "calm", label: "Reduce motion" },
  { key: "audio", label: "Reward sounds" },
  { key: "quiet", label: "Hide rewards" },
] as const;

/** Mexican Spanish, used only while the page under the header is in Spanish. */
const SPANISH: Record<string, string> = {
  Home: "Inicio",
  Learn: "Aprender",
  Practice: "Practicar",
  Simulate: "Simular",
  Progress: "Progreso",
  Menu: "Menú",
  "Close menu": "Cerrar menú",
  "Larger text": "Texto más grande",
  "Reduce motion": "Menos movimiento",
  "Reward sounds": "Sonidos de recompensa",
  "Hide rewards": "Ocultar recompensas",
  "You’re on a call with Ben": "Estás en una llamada con Ben",
  "The call is still on. If you leave, it ends and you won’t get your coaching.":
    "La llamada sigue activa. Si sales, se termina y no recibirás tu retroalimentación.",
  "Return to the call": "Volver a la llamada",
  "Leave and go to": "Salir e ir a",
  "All pages": "Todas las páginas",
  "Resume challenge": "Continuar el reto",
  "Start Challenge 1": "Empezar el Reto 1",
  "Talk with Ben": "Habla con Ben",
  Settings: "Ajustes",
  "Text size, motion, sounds": "Tamaño del texto, movimiento, sonidos",
  "Progress is saved only in this browser. Clearing site data erases it.":
    "Tu progreso se guarda solo en este navegador. Si borras los datos del sitio, se pierde.",
};

type Activity = "none" | "saved" | "unsaved" | "call";

const IN_PROGRESS = {
  saved: {
    title: "Your place is saved",
    detail: "Finished activities are saved. The one on your screen will start over.",
    back: "Keep practicing",
  },
  unsaved: {
    title: "You’re in the middle of a round",
    detail: "If you leave now, your answers in this round are lost.",
    back: "Keep practicing",
  },
  call: {
    title: "You’re on a call with Ben",
    detail: "The call is still on. If you leave, it ends and you won’t get your coaching.",
    back: "Return to the call",
  },
} as const;

/** What leaving this screen would cost, read from the page at the moment the learner asks. */
function currentActivity(): Activity {
  if (document.querySelector("main .ben-talk")) return "call";
  const track = document.querySelector<HTMLElement>("main .track");
  if (!track) return "none";
  return track.dataset.saved === "true" ? "saved" : "unsaved";
}

function Glyph({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  );
}

function Skyline() {
  return (
    <svg width="36" height="40" viewBox="0 0 746 817" fill="currentColor" aria-hidden="true">
      <path d="M31 761L31 469.5L143 404.5L143 761ZM172 761L172 351.2L269 283.8L269 761ZM476 761L476 290.2L574 352.8L574 761ZM603 761L603 441.3L715 509.7L715 761ZM294 761L294 234L312 234L312 185L332 185L332 154L350 154L350 115L361 115L361 2L386 2L386 115L397 115L397 154L416 154L416 185L435 185L435 234L453 234L453 761ZM1 777L745 777L745 816L1 816Z" />
    </svg>
  );
}

/**
 * The header stays mounted between pages. `place` is the path plus the query: when it changes,
 * including with the browser's Back button, an open menu closes.
 */
export function SiteHeader({ route, place }: { route?: RouteId | null; place?: string }) {
  const tabs = DESTINATIONS.some(({ id }) => id === route);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [activity, setActivity] = useState<Activity>("none");
  const [finished, setFinished] = useState(0);
  const [preferences, setPreferences] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PREFERENCES.map(({ key }) => [key, preference(key)])),
  );

  useEffect(() => {
    dialog.current?.close();
  }, [place]);

  function open() {
    const menu = dialog.current;
    if (!menu || menu.open) return;
    // The menu covers the audio controls, so a recording must not keep playing under it.
    stopAudio();
    setActivity(currentActivity());
    setFinished(Object.keys(readDraft()).length);
    // Keeps a desktop page from shifting sideways when its scrollbar is hidden.
    menu.toggleAttribute("data-gutter", window.innerWidth > document.documentElement.clientWidth);
    // Safari does not focus a tapped button. The dialog returns focus to whatever had it.
    opener.current?.focus();
    menu.showModal();
  }
  // Must run before the page changes: everything behind an open dialog refuses focus.
  const close = () => dialog.current?.close();

  /** One stray tap on the logo must not end a call or throw away a round. */
  function guard(event: MouseEvent<HTMLAnchorElement>) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (currentActivity() === "none") return;
    event.preventDefault();
    open();
  }

  function choose(key: string, on: boolean) {
    setPreferences((old) => ({ ...old, [key]: on }));
    remember(key, on);
    if (key !== "audio") document.documentElement.classList.toggle(key, on);
  }

  const spanish = useSpanishHeader();
  const say = (text: string) => (spanish && SPANISH[text]) || text;
  const lang = spanish ? "es-MX" : undefined;
  const notice = activity === "none" ? null : IN_PROGRESS[activity];

  return (
    <>
      {/* Before the header: studio.css spaces the page with ".with-tabs + .sim-main". */}
      <dialog
        ref={dialog}
        className="menu"
        id="site-menu"
        lang={lang}
        aria-labelledby="menu-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="menu__inner">
          <div className="menu__head">
            <h2 className="menu__title" id="menu-title">
              {say("Menu")}
            </h2>
            <button
              type="button"
              className="menu__close"
              aria-label={say("Close menu")}
              onClick={close}
            >
              <Glyph path="M6 6l12 12M6 18L18 6" />
            </button>
          </div>

          {notice ? (
            <div className="menu__now">
              <p className="menu__now-title">{say(notice.title)}</p>
              <p className="menu__now-detail">{say(notice.detail)}</p>
              <button type="button" className="menu__back" onClick={close}>
                {say(notice.back)}
              </button>
            </div>
          ) : (
            route !== "lesson" && (
              <Link
                className="menu__resume"
                to={finished ? "/lesson?resume" : "/lesson"}
                onClick={close}
              >
                <span>
                  <b>{say(finished ? "Resume challenge" : "Start Challenge 1")}</b>
                  <span className="menu__resume-detail">
                    {finished
                      ? `${finished} ${spanish ? "de" : "of"} ${LESSON_1.exercises.length} ${spanish ? "listas" : "done"}`
                      : `${spanish ? "Unos" : "About"} ${LESSON_1.minutes} ${spanish ? "minutos" : "minutes"}`}
                  </span>
                </span>
                <Glyph path="M4 12h16m-6-6 6 6-6 6" />
              </Link>
            )
          )}

          <nav className="menu__places" aria-label={say(notice ? "Leave and go to" : "All pages")}>
            {notice && <p className="menu__leave">{say("Leave and go to")}</p>}
            {DESTINATIONS.map(({ id, label, icon }) => (
              <Link
                key={id}
                to={"/" + id}
                aria-current={route === id ? "page" : undefined}
                onClick={close}
              >
                <Glyph path={icon} />
                {say(label)}
              </Link>
            ))}
            {import.meta.env.MODE === "ben-pilot" && (
              <Link
                to="/sample?ben"
                aria-current={place === "/sample?ben" ? "page" : undefined}
                onClick={close}
              >
                <Glyph path="M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11v1a7 7 0 0 0 14 0v-1M12 19v3" />
                {say("Talk with Ben")}
              </Link>
            )}
          </nav>

          <details className="menu__settings">
            <summary>
              {say("Settings")}
              <span>{say("Text size, motion, sounds")}</span>
            </summary>
            {PREFERENCES.map(({ key, label }) => (
              <label key={key}>
                {say(label)}
                <input
                  type="checkbox"
                  role="switch"
                  checked={preferences[key] ?? false}
                  onChange={(event) => choose(key, event.target.checked)}
                />
              </label>
            ))}
            <p>{say("Progress is saved only in this browser. Clearing site data erases it.")}</p>
          </details>
        </div>
      </dialog>

      <header className={tabs ? "mast with-tabs" : "mast"}>
        <Link className="signature" to="/" onClick={guard}>
          <Skyline />
          <span>
            New York English<small>Executive Learning Course</small>
          </span>
        </Link>
        {tabs && (
          <nav className="destinations" aria-label="Main">
            {DESTINATIONS.map(({ id, label }) => (
              <Link to={"/" + id} key={id} aria-current={route === id ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        )}
        <div className="mast__end">
          {!tabs && (
            <Link className="mast__home" to="/dashboard" onClick={guard} lang={lang}>
              {say("Home")}
            </Link>
          )}
          <button
            ref={opener}
            type="button"
            lang={lang}
            className="menu-open"
            aria-haspopup="dialog"
            aria-controls="site-menu"
            onClick={open}
          >
            <Glyph path="M4 8h16M4 16h16" />
            {say("Menu")}
          </button>
        </div>
      </header>
    </>
  );
}
