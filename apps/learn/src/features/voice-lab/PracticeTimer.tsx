import { useEffect, useRef, useState } from "react";
import { useAnnounce } from "../../components/LiveRegion";

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/**
 * An optional countdown the learner starts, pauses and resets. Practice is
 * untimed until they start it. The readout is visible but not announced
 * each second: only start, pause, reset and the end are announced.
 */
export function PracticeTimer({ seconds }: { seconds: number }) {
  const announce = useAnnounce();
  const totalMs = seconds * 1000;
  const [remainingMs, setRemainingMs] = useState(totalMs);
  const [running, setRunning] = useState(false);
  const deadlineRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      const left = Math.max(0, deadlineRef.current - performance.now());
      setRemainingMs(left);
      if (left === 0) {
        setRunning(false);
        announce("Time is up.");
      }
    }, 200);
    return () => window.clearInterval(interval);
  }, [announce, running]);

  const pristine = remainingMs === totalMs && !running;
  const finished = remainingMs === 0;
  const secondsLeft = Math.ceil(remainingMs / 1000);

  const start = (): void => {
    deadlineRef.current = performance.now() + remainingMs;
    setRunning(true);
    announce(pristine ? `${seconds}-second timer started` : "Timer resumed");
  };

  const pause = (): void => {
    setRemainingMs(Math.max(0, deadlineRef.current - performance.now()));
    setRunning(false);
    announce("Timer paused");
  };

  const reset = (): void => {
    setRunning(false);
    setRemainingMs(totalMs);
    announce("Timer reset. Practice is untimed.");
  };

  let status = "Untimed. The timer is optional.";
  if (finished) status = "Time is up. Finish your sentence.";
  else if (running) status = "Timer running";
  else if (!pristine) status = "Timer paused";

  return (
    <div className="timer">
      <p className="timer__readout" role="timer" aria-live="off">
        <span className="numeral numeral--small">{formatClock(secondsLeft)}</span>
        <span className="timer__status">{status}</span>
      </p>
      <div className="actions">
        {running ? (
          <button type="button" className="btn btn--secondary" onClick={pause}>
            Pause timer
          </button>
        ) : (
          !finished && (
            <button type="button" className="btn btn--secondary" onClick={start}>
              {pristine ? `Start ${seconds}-second timer` : "Resume timer"}
            </button>
          )
        )}
        {!pristine && (
          <button type="button" className="btn btn--quiet" onClick={reset}>
            Reset timer
          </button>
        )}
      </div>
    </div>
  );
}
