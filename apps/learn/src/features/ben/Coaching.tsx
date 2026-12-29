import { Icon } from "../studio/Sound";

/** Coaching for one call. The server leaves out any part it could not verify. */
export type Advice = {
  success?: string;
  /** The coach looked and found nothing to change. */
  clean?: boolean;
  kind?: "correction" | "natural" | "refinement" | "communication";
  quote?: string;
  better?: string;
  why?: string;
  withheld?: boolean;
  clarify?: boolean;
};

const heading = {
  communication: "What to make clear",
  correction: "One thing to fix",
  natural: "Optional wording",
  refinement: "Optional wording",
};

/** What went well, one point at most, and no forced wording. Nothing is said twice. */
export function Coaching({
  advice,
  heard,
  disputed,
  onDispute,
}: {
  advice: Advice;
  heard?: boolean;
  disputed?: boolean;
  onDispute: () => void;
}) {
  if (disputed || advice.clarify)
    return <p role="status">Check the wording before reviewing feedback. No result recorded.</p>;
  if (advice.withheld)
    return <p role="status">Feedback could not be verified. No result recorded.</p>;
  const point = advice.better && advice.kind && !disputed;
  return (
    <section className="ben-coaching" aria-label="English coaching">
      {advice.success && (
        <div className="ben-success">
          <Icon name="check" size={24} />
          <p>{advice.success}</p>
        </div>
      )}
      {point && (
        <div className="ben-upgrade">
          <h3>{heading[advice.kind!]}</h3>
          <p className="ben-quote">Your wording: “{advice.quote}”</p>
          <blockquote>“{advice.better}”</blockquote>
          <p>{advice.why}</p>
        </div>
      )}
      {advice.clean && <p>No correction needed for this answer.</p>}
      {heard && (
        <button className="ben-quiet" onClick={onDispute}>
          I didn’t say that
        </button>
      )}
    </section>
  );
}
