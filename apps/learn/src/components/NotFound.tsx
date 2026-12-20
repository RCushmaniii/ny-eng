import { Link, ROUTES } from "../router";

export function NotFound() {
  return (
    <div className="not-found">
      <p className="eyebrow">Not found</p>
      <h1 className="page-title" tabIndex={-1}>
        We couldn’t find that page
      </h1>
      <p>The address may be mistyped, or the page may have moved.</p>
      <p>
        <Link to={ROUTES.dashboard.path} className="text-link">
          Go to Home
        </Link>
      </p>
    </div>
  );
}
