import { Icon } from "../studio/Sound";

/** Coaching for one call. The server leaves out any part it could not verify. */
export type Advice = {
  success?: string;
  /** The coach looked and found nothing to change. */
  clean?: boolean;
  kind?: "correction" | "natural" | "refinement";
  quote?: string;
  better?: string;
  why?: string;
  expression?: string;
  examples?: string[];
};

const heading = {
  correction: "One thing to fix",
  natural: "A more natural way to say it",
  refinement: "Good English. This is even stronger.",
};

/** What went well, one point at most, and one expression to keep. Nothing is said twice. */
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
          <p className="ben-quote">You said: “{advice.quote}”</p>
          <blockquote>“{advice.better}”</blockquote>
          <p>{advice.why}</p>
          {heard && (
            <button className="ben-quiet" onClick={onDispute}>
              I didn’t say that
            </button>
          )}
        </div>
      )}
      {disputed && (
        <p role="status">Thanks. The microphone sometimes mishears, so that point is removed.</p>
      )}
      {advice.clean && <p>There is nothing to correct in this call.</p>}
      {advice.expression && (
        <div>
          <h3>{point ? "Keep this expression" : "An expression to add"}</h3>
          <p className="ben-keep">{advice.expression}</p>
          <ul>
            {advice.examples?.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
