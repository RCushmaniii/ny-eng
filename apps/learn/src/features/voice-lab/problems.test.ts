import { describe, expect, it } from "vitest";
import {
  EMPTY_MEASUREMENTS,
  formatResultsRow,
  hasMeasurements,
  measurementRows,
  RESULTS_TABLE_DIVIDER,
  RESULTS_TABLE_HEADER,
  type DeviceMeasurements,
} from "./measurements";
import {
  classifyCaptureError,
  describeFailure,
  describeRejection,
  safeErrorName,
  type FailureCode,
} from "./problems";

function domError(name: string): { name: string; message: string } {
  return { name, message: "browser text that must never be shown" };
}

describe("classifyCaptureError", () => {
  it.each<[string, FailureCode]>([
    ["NotAllowedError", "permission_denied"],
    ["SecurityError", "permission_denied"],
    ["NotFoundError", "no_device"],
    ["OverconstrainedError", "no_device"],
    ["NotReadableError", "device_busy"],
    ["AbortError", "device_busy"],
    ["NotSupportedError", "unsupported"],
  ])("maps %s to %s", (name, expected) => {
    expect(classifyCaptureError(domError(name))).toBe(expected);
  });

  it("treats anything unrecognized as a generic capture failure", () => {
    expect(classifyCaptureError(domError("SomethingNew"))).toBe("capture_failed");
    expect(classifyCaptureError("a string")).toBe("capture_failed");
    expect(classifyCaptureError(null)).toBe("capture_failed");
  });
});

describe("safeErrorName", () => {
  it("passes known DOM error names through and hides everything else", () => {
    expect(safeErrorName(domError("NotAllowedError"))).toBe("NotAllowedError");
    expect(safeErrorName(domError("<img src=x>"))).toBe("UnknownError");
    expect(safeErrorName(undefined)).toBe("UnknownError");
  });
});

describe("problem descriptions", () => {
  const failures: FailureCode[] = [
    "permission_denied",
    "no_device",
    "device_busy",
    "insecure_context",
    "unsupported",
    "interrupted",
    "capture_failed",
  ];

  it("gives every failure a distinct title and message", () => {
    const problems = failures.map((code) => describeFailure(code));
    expect(new Set(problems.map((problem) => problem.title)).size).toBe(failures.length);
    expect(new Set(problems.map((problem) => problem.message)).size).toBe(failures.length);
  });

  it("offers the typed path in every failure and every rejection", () => {
    const all = [
      ...failures.map((code) => describeFailure(code)),
      describeRejection("too_short"),
      describeRejection("silent"),
      describeRejection("too_large"),
    ];
    for (const problem of all) expect(problem.message).toMatch(/continue with text/i);
  });

  it("points phones to HTTPS and dev:phone when the context is insecure", () => {
    const problem = describeFailure("insecure_context");
    expect(problem.message).toContain("HTTPS");
    expect(problem.message).toContain("npm run dev:phone");
    expect(problem.safeCode).toBe("InsecureContext");
  });

  it("uses the agreed wording for an interrupted recording", () => {
    expect(describeFailure("interrupted").message).toBe(
      "Your recording was interrupted and has been discarded. Record again or continue with text.",
    );
  });

  it("says a rejected recording carries no penalty", () => {
    for (const reason of ["too_short", "silent", "too_large"] as const) {
      const problem = describeRejection(reason);
      expect(problem.severity).toBe("retry");
      expect(problem.message).toContain("Nothing is counted against you.");
    }
  });
});

describe("measurements", () => {
  const measured: DeviceMeasurements = {
    permissionMs: 1234.4,
    permissionResult: "granted",
    capturePath: "AudioWorklet",
    deviceSampleRate: 48_000,
    recordedSeconds: 12.3456,
    wavBytes: 395_104,
    encodeMs: 8.26,
    clippingPercent: 0,
    rms: 0.08123,
  };

  it("reports nothing measured before the first attempt", () => {
    expect(hasMeasurements(EMPTY_MEASUREMENTS)).toBe(false);
    expect(measurementRows(EMPTY_MEASUREMENTS).every((row) => row.value === "not measured")).toBe(
      true,
    );
    expect(hasMeasurements(measured)).toBe(true);
  });

  it("formats one markdown row that lines up with the README table", () => {
    const row = formatResultsRow(measured, "Test phone | Test browser 1.0");
    expect(row).toBe(
      "| Test phone / Test browser 1.0 | 1234 | granted | AudioWorklet | 48000 | 12.35 | 395104 | 8.3 | 0.000 | 0.0812 |",
    );
    const columns = (line: string): number => line.split("|").length;
    expect(columns(row)).toBe(columns(RESULTS_TABLE_HEADER));
    expect(columns(row)).toBe(columns(RESULTS_TABLE_DIVIDER));
    expect(row).not.toContain("\n");
  });
});
