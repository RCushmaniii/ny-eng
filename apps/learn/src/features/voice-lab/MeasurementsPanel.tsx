import { useId, useRef, useState } from "react";
import { useAnnounce } from "../../components/LiveRegion";
import {
  formatResultsRow,
  hasMeasurements,
  measurementRows,
  type DeviceMeasurements,
} from "./measurements";

/** Real values from the last attempt on this device, plus a copyable results row. */
export function MeasurementsPanel({ measurements }: { measurements: DeviceMeasurements }) {
  const announce = useAnnounce();
  const fieldId = useId();
  const fieldRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<string | null>(null);

  const measured = hasMeasurements(measurements);
  const row = formatResultsRow(measurements, navigator.userAgent);

  const report = (text: string): void => {
    setStatus(text);
    announce(text);
  };

  const copy = async (): Promise<void> => {
    if (!measured) {
      report("Nothing has been measured yet. Press Start recording first.");
      return;
    }
    try {
      if (typeof navigator.clipboard?.writeText !== "function") {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(row);
      report("Results row copied.");
    } catch {
      fieldRef.current?.focus();
      fieldRef.current?.select();
      report(
        "Copying is not available here. The row is selected: copy it with Ctrl+C or your device’s Copy command.",
      );
    }
  };

  return (
    <section className="card measured" aria-labelledby="measured-heading">
      <h2 id="measured-heading" className="card-title">
        Measured on this device
      </h2>
      <p className="fine">
        Real values from your most recent attempt in this tab. Nothing in this table is simulated.
      </p>
      <table className="figures">
        <caption className="visually-hidden">Capture measurements</caption>
        <thead className="visually-hidden">
          <tr>
            <th scope="col">Measurement</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {measurementRows(measurements).map((entry) => (
            <tr key={entry.label}>
              <th scope="row">{entry.label}</th>
              <td>{entry.value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="field">
        <label htmlFor={fieldId}>Results row (markdown)</label>
        <input
          id={fieldId}
          ref={fieldRef}
          type="text"
          readOnly
          value={measured ? row : ""}
          placeholder="Appears after the first attempt"
          onFocus={(event) => event.currentTarget.select()}
        />
      </div>
      <div className="actions">
        <button type="button" className="btn btn--secondary" onClick={() => void copy()}>
          Copy results
        </button>
      </div>
      {status !== null && <p className="status-line">{status}</p>}
    </section>
  );
}
