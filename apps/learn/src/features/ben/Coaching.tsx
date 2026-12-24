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
      {advice.strength && (
        <div>
          <strong>What worked</strong>
          <p>{advice.strength}</p>
        </div>
      )}
      {advice.focus && (
        <div>
          <strong>{advice.category === "Already strong" ? "Why it works" : advice.category}</strong>
          <p>{advice.focus}</p>
          {advice.corrected && <p className="ben-corrected">“{advice.corrected}”</p>}
        </div>
      )}
      {advice.upgrade && (
        <div className="ben-upgrade">
          <strong>Say it with more influence</strong>
          <blockquote>“{advice.upgrade}”</blockquote>
          <p>
            <b>{advice.technique}.</b> {advice.upgradeWhy}
          </p>
        </div>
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
