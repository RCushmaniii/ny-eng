import { preference, remember } from "../features/home/drills";
import type { RouteId } from "../router";
import { useState, useEffect, useRef } from "react";
import { Link } from "../router";
export function SiteHeader({ route }: { route?: RouteId | null }) {
  const destinations = [
    ["dashboard", "Home"],
    ["learn", "Learn"],
    ["practice", "Practice"],
    ["simulate", "Simulate"],
    ["progress", "Progress"],
  ];
  const show = destinations.some(([id]) => route === id);
  const [sounds, setSounds] = useState(() => preference("audio")),
    [quiet, setQuiet] = useState(() => preference("quiet"));
  const [large, setLarge] = useState(() => preference("large")),
    [calm, setCalm] = useState(() => preference("calm"));
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const el = menu.current!;
    const outside = (event: Event) => {
      if (el.open && event.target instanceof Node && !el.contains(event.target)) el.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (el.open && event.key === "Escape") {
        el.open = false;
        el.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", outside, true);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", outside, true);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className={show ? "mast with-tabs" : "mast"}>
      <Link className="signature" to="/">
        <svg width="34" height="40" viewBox="0 0 38 42" fill="currentColor" aria-hidden="true">
          <path d="M2 38V19l5-3v22zm8 0V12l5-3v29zm8 0V5l2-2V0h1v3l2 2v33zm8 0V11l5 3v24zm8 0V21l3 2v15zM1 40h36v2H1z" />
        </svg>
        <span>
          New York English<small>Executive Learning Course</small>
        </span>
      </Link>
      {show && (
        <nav className="destinations" aria-label="Main">
          {destinations.map(([id, label]) => (
            <Link to={"/" + id} key={id} aria-current={route === id ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      )}
      <nav aria-label="Course">
        {!show && <Link to="/dashboard">Home</Link>}
        <details ref={menu}>
          <summary aria-label="Accessibility settings">Aa</summary>
          <div>
            <label>
              <input
                type="checkbox"
                checked={large}
                onChange={(e) => {
                  setLarge(e.target.checked);
                  remember("large", e.target.checked);
                  document.documentElement.classList.toggle("large", e.target.checked);
                }}
              />{" "}
              Larger text
            </label>
            <label>
              <input
                type="checkbox"
                checked={calm}
                onChange={(e) => {
                  setCalm(e.target.checked);
                  remember("calm", e.target.checked);
                  document.documentElement.classList.toggle("calm", e.target.checked);
                }}
              />{" "}
              Reduce motion
            </label>
            <label>
              <input
                type="checkbox"
                checked={sounds}
                onChange={(e) => {
                  setSounds(e.target.checked);
                  remember("audio", e.target.checked);
                }}
              />{" "}
              Reward sounds
            </label>
            <label>
              <input
                type="checkbox"
                checked={quiet}
                onChange={(e) => {
                  setQuiet(e.target.checked);
                  remember("quiet", e.target.checked);
                  document.documentElement.classList.toggle("quiet", e.target.checked);
                }}
              />{" "}
              Hide rewards
            </label>
            <p>Progress is saved only in this browser. Clearing site data erases it.</p>
          </div>
        </details>
      </nav>
    </header>
  );
}
