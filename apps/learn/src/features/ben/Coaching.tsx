/** Coaching for one reply. The server leaves out any part it could not verify. */
export type Advice = {
  evidence: string;
  clarification?: string;
  strength?: string;
  category?: string;
  focus?: string;
  corrected?: string;
  upgrade?: string;
  technique?: string;
  upgradeWhy?: string;
  retry?: string;
};

export function Coaching({ advice, heard }: { advice: Advice; heard?: boolean }) {
  return (
    <section className="ben-coaching" aria-label="English coaching">
      <div>
        <strong>{heard ? "What the mic heard" : "Your words"}</strong>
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
          <strong>{advice.category}</strong>
          <p className="ben-corrected">“{advice.corrected}”</p>
          <p>{advice.focus}</p>
        </div>
      )}
      {advice.upgrade && (
        <div className="ben-upgrade">
          <strong>Say it with more influence</strong>
          <blockquote>“{advice.upgrade}”</blockquote>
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
          <summary>Why it works</summary>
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
