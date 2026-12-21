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
        <svg width="36" height="40" viewBox="0 0 746 817" fill="currentColor" aria-hidden="true">
          <path d="M31 761L31 469.5L143 404.5L143 761ZM172 761L172 351.2L269 283.8L269 761ZM476 761L476 290.2L574 352.8L574 761ZM603 761L603 441.3L715 509.7L715 761ZM294 761L294 234L312 234L312 185L332 185L332 154L350 154L350 115L361 115L361 2L386 2L386 115L397 115L397 154L416 154L416 185L435 185L435 234L453 234L453 761ZM1 777L745 777L745 816L1 816Z" />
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
