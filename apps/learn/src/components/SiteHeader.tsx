import { Link, ROUTES } from "../router";

export function SiteHeader() {
  return (
    <header className="site-header">
      <p className="preview-strip">Development preview · nothing is saved · no account</p>
      <div className="site-header__inner">
        <p className="brand">
          <Link to={ROUTES.lesson.path} className="brand__link">
            <span className="brand__wordmark">Executive English</span>
            <span className="brand__course">Business Manager</span>
          </Link>
        </p>
      </div>
    </header>
  );
}
