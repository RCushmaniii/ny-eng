import { Link, ROUTES } from "../router";

export function NotFound() {
  return (
    <div className="not-found">
      <p className="eyebrow">Not found</p>
      <h1 className="page-title" tabIndex={-1}>
        This page is not part of the preview
      </h1>
      <p>The preview has two screens: Today and the M19 voice test.</p>
      <p>
        <Link to={ROUTES.today.path} className="text-link">
          Go to Today
        </Link>
      </p>
    </div>
  );
}
