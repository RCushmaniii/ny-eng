import { useEffect, useMemo, useRef, useState } from "react";
import { useAnnounce } from "../../components/LiveRegion";
import {
  answerDueReview,
  buildSnapshot,
  completeGuidedMission,
  EMPTY_SESSION,
  FIXTURE_IDS,
  FIXTURES,
  parseFixtureId,
  type FixtureId,
  type LearnerFixture,
  type SessionActivity,
} from "../../domain/fixtures";
import type { MissionState, ReviewItem } from "../../domain/today";
import { navigate, ROUTES } from "../../router";
import { DueReview } from "./DueReview";
import { M01Sample, M02Resume, type PracticeOutcome } from "./Missions";
import { ProgressCards } from "./ProgressCards";

/* ------------------------------------------------------------------ */
/* Screen                                                              */
/* ------------------------------------------------------------------ */

export function TodayScreen({ search }: { search: string }) {
  const fixtureId = parseFixtureId(search);
  const fixture = FIXTURES[fixtureId];
  const { learner } = fixture;

  return (
    <>
      <header className="page-header">
        <p className="eyebrow">Executive English · Unit 1</p>
        <h1 className="page-title" tabIndex={-1}>
          Today
        </h1>
        <p className="lede">
          {fixtureId === "new"
            ? `Welcome, ${learner.firstName}. One short mission is ready.`
            : `Welcome back, ${learner.firstName}. Pick up where you stopped.`}
        </p>
        <p className="fine">
          Fictional learner: {learner.name}, {learner.role.toLowerCase()} at {learner.company}.
        </p>
      </header>

      <FixtureSwitch current={fixtureId} />

      {/* A new key resets every piece of session state when the fixture changes. */}
      <TodaySession key={fixtureId} fixture={fixture} />
    </>
  );
}

function FixtureSwitch({ current }: { current: FixtureId }) {
  const announce = useAnnounce();

  const choose = (id: FixtureId): void => {
    if (id === current) return;
    navigate(`${ROUTES.today.path}?learner=${id}`);
    announce(`Showing the ${FIXTURES[id].label.toLowerCase()}. Session state was reset.`);
  };

  return (
    <div className="fixture-switch" role="group" aria-labelledby="fixture-switch-label">
      <p className="fixture-switch__label" id="fixture-switch-label">
        Preview fixture
      </p>
      <div className="segmented">
        {FIXTURE_IDS.map((id) => (
          <button
            key={id}
            type="button"
            className="segmented__button"
            aria-pressed={id === current}
            onClick={() => choose(id)}
          >
            {FIXTURES[id].label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Session                                                             */
/* ------------------------------------------------------------------ */

type ActionView = "offer" | "practice" | "result";

function missionName(mission: MissionState): string {
  return mission.title ? `${mission.id} · ${mission.title}` : mission.id;
}

function TodaySession({ fixture }: { fixture: LearnerFixture }) {
  const announce = useAnnounce();
  const [session, setSession] = useState<SessionActivity>(EMPTY_SESSION);
  const [view, setView] = useState<ActionView>("offer");
  const [outcome, setOutcome] = useState<PracticeOutcome | null>(null);
  const [reviewResults, setReviewResults] = useState<Readonly<Record<string, boolean>>>({});
  const [run, setRun] = useState(0);
  const [focusRequest, setFocusRequest] = useState(0);

  const actionHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);

  // What the fixture offered before this session, and where things stand now.
  const offered = useMemo(() => buildSnapshot(fixture), [fixture]);
  const snapshot = useMemo(() => buildSnapshot(fixture, session), [fixture, session]);

  const primary = offered.today.primary;
  const mission =
    primary.kind === "start_mission" || primary.kind === "resume_mission" ? primary.mission : null;
  const resuming = primary.kind === "resume_mission";

  useEffect(() => {
    if (view === "result") resultHeadingRef.current?.focus();
  }, [view]);

  useEffect(() => {
    if (focusRequest > 0) actionHeadingRef.current?.focus();
  }, [focusRequest]);

  const finishMission = (result: PracticeOutcome): void => {
    if (!mission) return;
    setSession((previous) => completeGuidedMission(previous, mission.id, fixture.today));
    setOutcome(result);
    setView("result");
    announce(`${mission.id} complete. Practice and course progress updated. Skills unchanged.`);
  };

  const restart = (): void => {
    setSession(EMPTY_SESSION);
    setOutcome(null);
    setReviewResults({});
    setView("offer");
    setRun((value) => value + 1);
    setFocusRequest((value) => value + 1);
    announce("Session reset.");
  };

  const exitPractice = (): void => {
    setView("offer");
    setFocusRequest((value) => value + 1);
  };

  const answerReview = (item: ReviewItem, correct: boolean): void => {
    if (item.id in reviewResults) return;
    setSession((previous) => answerDueReview(previous, item, correct, fixture.today));
    setReviewResults((previous) => ({ ...previous, [item.id]: correct }));
  };

  const missionAward = mission
    ? snapshot.xp.awards.find((award) => award.sourceKey === `mission:${mission.id}`)
    : undefined;
  const next = snapshot.today.primary;

  return (
    <div className="layout">
      <div className="layout__main">
        {mission && (
          <section className="card card--action" aria-labelledby="action-heading">
            <p className="eyebrow">{resuming ? "Pick up where you stopped" : "Recommended now"}</p>
            <h2 id="action-heading" className="card-title" tabIndex={-1} ref={actionHeadingRef}>
              {resuming ? `Resume ${missionName(mission)}` : missionName(mission)}
            </h2>
            <p className="meta">
              Unit {mission.unit} ·{" "}
              {resuming
                ? `Saved at step ${mission.savedStep ?? 1} of ${mission.totalSteps}`
                : "Sample of the 8-minute mission (about 2 minutes)"}
            </p>

            {view === "offer" && (
              <>
                <p>
                  {resuming
                    ? "Two steps are left: choose the sentence that names an owner and a deadline, then say your update aloud."
                    : "Read a rambling shift report, choose the sentence that should open your update, repair one verb pattern and say the update aloud."}
                </p>
                <div className="actions">
                  <button
                    type="button"
                    className="btn btn--primary"
                    aria-describedby={resuming ? "action-heading" : undefined}
                    onClick={() => setView("practice")}
                  >
                    {resuming ? "Resume" : `Start ${mission.id} sample`}
                  </button>
                </div>
                <p className="fine">
                  Guided practice. Your progress here is kept in memory only and resets when you
                  reload the page.
                </p>
              </>
            )}

            {view === "practice" && (
              <>
                {mission.id === "M01" && <M01Sample key={run} onComplete={finishMission} />}
                {mission.id === "M02" && <M02Resume key={run} onComplete={finishMission} />}
                <div className="actions actions--quiet">
                  <button type="button" className="btn btn--quiet" onClick={exitPractice}>
                    Exit practice without finishing
                  </button>
                </div>
              </>
            )}

            {view === "result" && outcome && (
              <div className="result">
                <h3 className="step-heading" tabIndex={-1} ref={resultHeadingRef}>
                  {resuming ? `${mission.id} complete` : "Sample complete"}
                </h3>
                <ul className="plain-list">
                  {outcome.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>

                <dl className="changes">
                  <div className="changes__row">
                    <dt>Practice</dt>
                    <dd>
                      +{missionAward?.points ?? 0} XP (first completion of a required mission).
                      Total: {snapshot.xp.total} XP. Practice days this week:{" "}
                      {snapshot.practice.activeDays} of {snapshot.practice.goal}.
                    </dd>
                  </div>
                  <div className="changes__row">
                    <dt>Course</dt>
                    <dd>
                      {snapshot.course.completed} of {snapshot.course.total} required missions
                      completed.
                    </dd>
                  </div>
                  <div className="changes__row">
                    <dt>Professional skills</dt>
                    <dd>
                      This was guided practice, so your skills score did not change. A fresh task on
                      another day is what counts.
                    </dd>
                  </div>
                </dl>

                {next.kind === "start_mission" && (
                  <p className="fine">
                    Next in your path: {missionName(next.mission)}. It is not part of this preview.
                  </p>
                )}

                <div className="actions">
                  <button type="button" className="btn btn--secondary" onClick={restart}>
                    Restart sample
                  </button>
                </div>
                <p className="fine">
                  Restarting clears this session
                  {offered.today.dueReviews.length > 0 ? ", including the review below" : ""}.
                  Nothing is saved, so reloading the page does the same.
                </p>
              </div>
            )}
          </section>
        )}

        {offered.today.dueReviews.length > 0 && (
          <section className="card" aria-labelledby="review-heading">
            <p className="eyebrow eyebrow--due">Due for review</p>
            <h2 id="review-heading" className="card-title">
              From “My mistakes”
            </h2>
            <p className="meta">
              {offered.today.dueReviews.length === 1
                ? "1 item · about 1 minute"
                : `${offered.today.dueReviews.length} items`}
            </p>
            {offered.today.dueReviews.map((item) => {
              const correct = reviewResults[item.id];
              const award = snapshot.xp.awards.find(
                (candidate) => candidate.sourceKey === `review:${item.id}:${fixture.today}`,
              );
              return (
                <DueReview
                  key={`${item.id}:${run}`}
                  item={item}
                  outcome={correct === undefined ? null : { correct, xpEarned: award?.points ?? 0 }}
                  onAnswer={(isCorrect) => answerReview(item, isCorrect)}
                />
              );
            })}
          </section>
        )}
      </div>

      <aside className="layout__aside" aria-label="Progress">
        <ProgressCards snapshot={snapshot} />
      </aside>
    </div>
  );
}
