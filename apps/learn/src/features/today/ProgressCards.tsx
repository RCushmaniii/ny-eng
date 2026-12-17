/**
 * Three separate measures, each answering its own question. They are never
 * merged or summed: XP is not ability, and course progress is not ability.
 */

import type { LearnerSnapshot } from "../../domain/fixtures";
import { SKILL_IDS, SKILL_MINIMUM, type SkillSummary } from "../../domain/progress";

const DAY_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function formatDay(day: string): string {
  return DAY_FORMAT.format(new Date(`${day}T00:00:00Z`));
}

function skillStatus(summary: SkillSummary): string {
  if (summary.status === "collecting") {
    return `Collecting evidence (${summary.eligibleCount} of ${SKILL_MINIMUM})`;
  }
  const assessed = summary.lastAssessedOn
    ? ` · last assessed ${formatDay(summary.lastAssessedOn)}`
    : "";
  return `${summary.display}/100 · ${summary.usedCount} observations${assessed}`;
}

function SkillRow({ summary }: { summary: SkillSummary }) {
  return (
    <div className="skill-row">
      <dt>{summary.label}</dt>
      <dd>{skillStatus(summary)}</dd>
    </div>
  );
}

export function ProgressCards({ snapshot }: { snapshot: LearnerSnapshot }) {
  const { xp, practice, course, skills } = snapshot;
  const started = skills.skills.filter((summary) => summary.eligibleCount > 0);
  const courseText = `${course.completed} of ${course.total} required missions completed`;

  return (
    <section className="measures" aria-labelledby="measures-heading">
      <h2 id="measures-heading" className="section-title">
        Your progress, in three separate measures
      </h2>

      <article className="card measure" aria-labelledby="measure-practice">
        <h3 id="measure-practice" className="measure__name">
          Practice
        </h3>
        <p className="measure__question">How consistently am I showing up?</p>
        <p className="measure__value">
          <span className="numeral">{xp.total}</span> XP
        </p>
        <p className="measure__detail">
          {practice.activeDays} of {practice.goal} practice days this week
          {practice.goalMet ? " · weekly goal met" : ""}
        </p>
        <details className="disclosure">
          <summary>How these points were earned</summary>
          {xp.awards.length === 0 ? (
            <p>
              No points yet. You earn 20 XP the first time you complete a required mission and 5 XP
              for a due review you answer correctly.
            </p>
          ) : (
            <ul className="plain-list">
              {xp.awards.map((award) => (
                <li key={award.sourceKey}>
                  {award.points} XP · {award.label} ({formatDay(award.day)})
                </li>
              ))}
            </ul>
          )}
        </details>
        <p className="fine">XP counts practice. It is not a measure of ability.</p>
      </article>

      <article className="card measure" aria-labelledby="measure-course">
        <h3 id="measure-course" className="measure__name">
          Course
        </h3>
        <p className="measure__question">How far am I through this path?</p>
        <p className="measure__value">
          <span className="numeral">{course.completed}</span> of {course.total} required missions
        </p>
        <progress
          className="course-progress"
          max={course.total}
          value={course.completed}
          aria-label={`Course progress: ${courseText}`}
        >
          {courseText}
        </progress>
        <p className="measure__detail">
          {course.percent}% of the pilot path (M01 to M04). Only the first completion of a required
          mission moves this.
        </p>
      </article>

      <article className="card measure" aria-labelledby="measure-skills">
        <h3 id="measure-skills" className="measure__name">
          Professional skills
        </h3>
        <p className="measure__question">What can I do independently?</p>
        <p className="measure__value">
          {skills.overall === null ? (
            <span className="measure__status">Collecting evidence</span>
          ) : (
            <>
              <span className="numeral">{skills.overall}</span> / 100
            </>
          )}
        </p>
        <p className="measure__detail">
          {skills.assessedCount} of {SKILL_IDS.length} skills have enough evidence. A skill needs{" "}
          {SKILL_MINIMUM} unassisted observations before it shows a score. Coached practice does not
          count.
        </p>
        {started.length > 0 && (
          <dl className="skill-list">
            {started.map((summary) => (
              <SkillRow key={summary.skill} summary={summary} />
            ))}
          </dl>
        )}
        <details className="disclosure">
          <summary>All eight skills</summary>
          <dl className="skill-list">
            {skills.skills.map((summary) => (
              <SkillRow key={summary.skill} summary={summary} />
            ))}
          </dl>
        </details>
      </article>
    </section>
  );
}
