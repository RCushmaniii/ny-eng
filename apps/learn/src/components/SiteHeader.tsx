import { Link, ROUTES, type RouteId } from "../router";

const NAV: ReadonlyArray<{ id: RouteId; label: string }> = [
  { id: "today", label: "Today" },
  { id: "lesson", label: "Lesson 1" },
  { id: "voiceLab", label: "Voice test" },
];

export function SiteHeader({ current }: { current: RouteId | null }) {
  return (
    <header className="site-header">
      <p className="preview-strip">
        Development preview · fictional learner · nothing is saved · no account
      </p>
      <div className="site-header__inner">
        <p className="brand">
          <span className="brand__wordmark">Executive English</span>
          <span className="brand__course">Business Manager</span>
        </p>
        <nav aria-label="Main">
          <ul className="site-nav">
            {NAV.map((item) => (
              <li key={item.id}>
                <Link
                  to={ROUTES[item.id].path}
                  className="site-nav__link"
                  aria-current={current === item.id ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
