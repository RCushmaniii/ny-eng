/**
 * Values measured on the device during the voice test, and the one-line
 * markdown row the "Copy results" button produces. The row matches the
 * results table in the README.
 */

export type CapturePath = "AudioWorklet" | "ScriptProcessorNode";

export interface DeviceMeasurements {
  /** Milliseconds from pressing Start to the permission result. */
  permissionMs: number | null;
  /** "granted" or the safe error code. */
  permissionResult: string | null;
  capturePath: CapturePath | null;
  /** Sample rate of the device's audio context, in Hz. */
  deviceSampleRate: number | null;
  recordedSeconds: number | null;
  wavBytes: number | null;
  /** Milliseconds to resample to 16 kHz and encode the WAV. */
  encodeMs: number | null;
  /** Percentage of samples at or above the clipping level. */
  clippingPercent: number | null;
  rms: number | null;
}

export const EMPTY_MEASUREMENTS: DeviceMeasurements = {
  permissionMs: null,
  permissionResult: null,
  capturePath: null,
  deviceSampleRate: null,
  recordedSeconds: null,
  wavBytes: null,
  encodeMs: null,
  clippingPercent: null,
  rms: null,
};

export const NOT_MEASURED = "not measured";

export function hasMeasurements(measurements: DeviceMeasurements): boolean {
  return Object.values(measurements).some((value) => value !== null);
}

function fixed(value: number | null, digits: number): string {
  return value === null ? NOT_MEASURED : value.toFixed(digits);
}

export interface MeasurementRow {
  label: string;
  value: string;
}

/** Rows for the "Measured on this device" table. */
export function measurementRows(measurements: DeviceMeasurements): MeasurementRow[] {
  return [
    { label: "Tap to permission result (ms)", value: fixed(measurements.permissionMs, 0) },
    { label: "Permission result", value: measurements.permissionResult ?? NOT_MEASURED },
    { label: "Capture path", value: measurements.capturePath ?? NOT_MEASURED },
    { label: "Device sample rate (Hz)", value: fixed(measurements.deviceSampleRate, 0) },
    { label: "Recorded duration (s)", value: fixed(measurements.recordedSeconds, 2) },
    { label: "WAV size (bytes)", value: fixed(measurements.wavBytes, 0) },
    { label: "Resample and encode time (ms)", value: fixed(measurements.encodeMs, 1) },
    { label: "Clipping (%)", value: fixed(measurements.clippingPercent, 3) },
    { label: "RMS level", value: fixed(measurements.rms, 4) },
  ];
}

export const RESULTS_TABLE_HEADER =
  "| Device and browser | Tap to permission (ms) | Permission | Capture path | Sample rate (Hz) | Duration (s) | WAV bytes | Encode (ms) | Clipping (%) | RMS |";

export const RESULTS_TABLE_DIVIDER =
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |";

function cell(value: string): string {
  return value.replace(/\|/g, "/").replace(/\s+/g, " ").trim();
}

/** One markdown table row for the README results table. */
export function formatResultsRow(measurements: DeviceMeasurements, device: string): string {
  const cells = [
    device === "" ? "unknown device" : device,
    ...measurementRows(measurements).map((row) => row.value),
  ];
  return `| ${cells.map(cell).join(" | ")} |`;
}
