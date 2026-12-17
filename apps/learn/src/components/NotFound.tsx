import { Link, ROUTES } from "../router";

export function NotFound() {
  return (
    <div className="not-found">
      <p className="eyebrow">Not found</p>
      <h1 className="page-title" tabIndex={-1}>
        This page is not part of the preview
      </h1>
      <p>The preview is one challenge and your training screen.</p>
      <p>
        <Link to={ROUTES.home.path} className="text-link">
          Go to your training
        </Link>
      </p>
    </div>
  );
}
