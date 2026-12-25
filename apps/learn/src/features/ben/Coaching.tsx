/** Coaching for one reply. The server leaves out any part it could not verify. */
export type Advice = {
  evidence: string;
  clarification?: string;
  english?: string;
  engagement?: string;
  strength?: string;
  category?: string;
  focus?: string;
  corrected?: string;
  upgrade?: string;
  technique?: string;
  upgradeWhy?: string;
  retry?: string;
};

/** A line for Ben to repeat is a quotation inside a quotation, so it takes single marks. */
const inner = (text: string) => text.replace(/[“"]([^“”"]*)[”"]/g, "‘$1’");

export function Coaching({ advice, heard }: { advice: Advice; heard?: boolean }) {
  return (
    <section className="ben-coaching" aria-label="English coaching">
      {advice.english && (
        <div>
          <h3>Your English</h3>
          <p>{advice.english}</p>
        </div>
      )}
      <div>
        <strong>{heard ? "You said (as the mic heard it)" : "You said"}</strong>
        <blockquote>“{advice.evidence}”</blockquote>
      </div>
      {advice.clarification && (
        <div>
          <strong>What did you mean?</strong>
          <p>{advice.clarification}</p>
          <p>Say it again so your meaning is clear.</p>
        </div>
      )}
      {advice.focus && advice.corrected && (
        <div>
          <strong>Correct sentence</strong>
          <blockquote>“{advice.corrected}”</blockquote>
          <p>{advice.focus}</p>
        </div>
      )}
      {advice.engagement && (
        <div>
          <h3>How you worked with Ben</h3>
          <p>{advice.engagement}</p>
        </div>
      )}
      {advice.upgrade && (
        <div className="ben-upgrade">
          <h3>Say it with more influence</h3>
          <blockquote>“{inner(advice.upgrade)}”</blockquote>
          <p>{advice.upgradeWhy}</p>
        </div>
      )}
      {!advice.corrected && advice.focus && !advice.upgrade && (
        <div>
          <strong>{advice.category === "Already strong" ? "Why it works" : advice.category}</strong>
          <p>{advice.focus}</p>
        </div>
      )}
      {(advice.strength || (advice.upgrade && !advice.corrected && advice.focus)) && (
        <details>
          <summary>{advice.upgrade ? "Why it works" : "What worked"}</summary>
          {advice.strength && <p>{advice.strength}</p>}
          {advice.upgrade && !advice.corrected && <p>{advice.focus}</p>}
          {advice.upgrade && (
            <p>
              <b>Technique:</b> {advice.technique}
            </p>
          )}
        </details>
      )}
      {advice.retry && (
        <div>
          <strong>Your turn</strong>
          <p>{advice.retry}</p>
        </div>
      )}
    </section>
  );
}
