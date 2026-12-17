import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useAnnounce } from "../../components/LiveRegion";
import { isFollowUpWithAnswer } from "../../domain/fixtures";
import { SKILL_LABELS } from "../../domain/progress";
import type { ReviewItem } from "../../domain/today";
import { REVIEW_COPY } from "./content";

interface DueReviewProps {
  item: ReviewItem;
  /** XP this item earned in the session, read from the ledger. Null until answered. */
  outcome: { correct: boolean; xpEarned: number } | null;
  onAnswer: (correct: boolean) => void;
}

/** One item from "My mistakes". It can be answered once per session. */
export function DueReview({ item, outcome, onAnswer }: DueReviewProps) {
  const announce = useAnnounce();
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLParagraphElement>(null);
  const answered = outcome !== null;

  useEffect(() => {
    if (answered) resultRef.current?.focus();
  }, [answered]);

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (answered) return;
    if (answer.trim() === "") {
      const text = "Type your answer first.";
      setError(text);
      announce(text);
      return;
    }
    setError(null);
    const correct = isFollowUpWithAnswer(answer);
    onAnswer(correct);
    announce(correct ? "Correct. Review complete." : "Not yet. The correction is shown.");
  };

  return (
    <div className="review-item">
      <p className="review-item__original">
        <span className="review-item__label">You wrote</span>
        <q>{item.original}</q>
      </p>

      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor={inputId}>{item.prompt}</label>
          <p className="hint" id={hintId}>
            {REVIEW_COPY.instruction}
          </p>
          <input
            id={inputId}
            type="text"
            value={answer}
            readOnly={answered}
            autoComplete="off"
            autoCapitalize="sentences"
            spellCheck={false}
            aria-describedby={error ? `${hintId} ${errorId}` : hintId}
            aria-invalid={error ? true : undefined}
            onChange={(event) => {
              setAnswer(event.target.value);
              if (error) setError(null);
            }}
          />
          {error && (
            <p className="field__error" id={errorId}>
              {error}
            </p>
          )}
        </div>
        {!answered && (
          <div className="actions">
            <button type="submit" className="btn btn--secondary">
              Check answer
            </button>
          </div>
        )}
      </form>

      {outcome && (
        <p
          className={`feedback ${outcome.correct ? "feedback--good" : "feedback--retry"}`}
          tabIndex={-1}
          ref={resultRef}
        >
          {outcome.correct ? (
            <>
              <strong>Correct.</strong> +{outcome.xpEarned} XP · {REVIEW_COPY.correct}.
            </>
          ) : (
            <>
              <strong>Not yet.</strong> A correct answer:{" "}
              <span className="feedback__example">“{REVIEW_COPY.correction}”</span> No XP this time.
              This item {REVIEW_COPY.missed}.
            </>
          )}{" "}
          You answered without help on a later day, so this also counts as evidence for{" "}
          {SKILL_LABELS[item.skill]}.
        </p>
      )}
    </div>
  );
}
