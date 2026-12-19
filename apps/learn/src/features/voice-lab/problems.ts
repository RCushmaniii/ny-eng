/**
 * Recorder problems: what went wrong, in words the learner can act on, plus
 * a short code that is safe to show and to paste into a bug report. The code
 * never contains browser-supplied message text.
 */

import { MAX_RECORDING_SECONDS, MIN_RECORDING_SECONDS, type RejectionReason } from "./wav";

export type FailureCode =
  | "permission_denied"
  | "no_device"
  | "device_busy"
  | "insecure_context"
  | "unsupported"
  | "interrupted"
  | "capture_failed";

export type ProblemCode = FailureCode | RejectionReason;

export interface RecorderProblem {
  /** `failure`: recording could not happen. `retry`: it happened but cannot be used. */
  severity: "failure" | "retry";
  code: ProblemCode;
  /** Shown in small text. */
  safeCode: string;
  title: string;
  message: string;
}

const KNOWN_ERROR_NAMES = new Set([
  "AbortError",
  "InvalidStateError",
  "NotAllowedError",
  "NotFoundError",
  "NotReadableError",
  "NotSupportedError",
  "OverconstrainedError",
  "SecurityError",
  "TypeError",
]);

/** The error's `name` when it is a known DOM error name, otherwise "UnknownError". */
export function safeErrorName(error: unknown): string {
  if (typeof error === "object" && error !== null && "name" in error) {
    const name = (error as { name?: unknown }).name;
    if (typeof name === "string" && KNOWN_ERROR_NAMES.has(name)) return name;
  }
  return "UnknownError";
}

/** Maps a `getUserMedia` or Web Audio error to a failure code. */
export function classifyCaptureError(error: unknown): FailureCode {
  switch (safeErrorName(error)) {
    case "NotAllowedError":
    case "SecurityError":
      return "permission_denied";
    case "NotFoundError":
    case "OverconstrainedError":
      return "no_device";
    case "NotReadableError":
    case "AbortError":
      return "device_busy";
    case "NotSupportedError":
    case "TypeError":
      return "unsupported";
    default:
      return "capture_failed";
  }
}

const TEXT_PATH = "You can also continue with text.";

export function describeFailure(code: FailureCode, errorName?: string): RecorderProblem {
  switch (code) {
    case "permission_denied":
      return {
        severity: "failure",
        code,
        safeCode: errorName ?? "NotAllowedError",
        title: "Microphone access was not allowed",
        message:
          "Nothing was recorded. To record, allow the microphone for this site in your browser’s " +
          `site settings, then press Start recording again. ${TEXT_PATH}`,
      };
    case "no_device":
      return {
        severity: "failure",
        code,
        safeCode: errorName ?? "NotFoundError",
        title: "No microphone was found",
        message: `Connect a microphone or headset, then press Start recording again. ${TEXT_PATH}`,
      };
    case "device_busy":
      return {
        severity: "failure",
        code,
        safeCode: errorName ?? "NotReadableError",
        title: "The microphone is in use or not responding",
        message:
          "Another app or tab may be using it. Close the other app, then press Start recording " +
          `again. ${TEXT_PATH}`,
      };
    case "insecure_context":
      return {
        severity: "failure",
        code,
        safeCode: "InsecureContext",
        title: "This page is not on a secure connection",
        message:
          "Browsers only allow the microphone over HTTPS or on localhost. On a phone, open the " +
          `HTTPS address printed by “npm run dev:phone” on the development computer. ${TEXT_PATH}`,
      };
    case "unsupported":
      return {
        severity: "failure",
        code,
        safeCode: errorName ?? "MediaDevicesUnavailable",
        title: "This browser cannot record here",
        message:
          "Microphone capture is not available in this browser or on this connection. Phones " +
          `need HTTPS: use the address printed by “npm run dev:phone”. ${TEXT_PATH}`,
      };
    case "interrupted":
      return {
        severity: "failure",
        code,
        safeCode: "CaptureInterrupted",
        title: "Recording interrupted",
        message:
          "Your recording was interrupted and has been discarded. Record again or continue with text.",
      };
    case "capture_failed":
      return {
        severity: "failure",
        code,
        safeCode: errorName ?? "UnknownError",
        title: "Recording could not start",
        message: `Nothing was recorded. Press Start recording to try again. ${TEXT_PATH}`,
      };
  }
}

const NO_PENALTY = "Nothing is counted against you.";

export function describeRejection(reason: RejectionReason): RecorderProblem {
  switch (reason) {
    case "too_short":
      return {
        severity: "retry",
        code: reason,
        safeCode: "RecordingTooShort",
        title: "That recording was too short",
        message:
          `It was under ${MIN_RECORDING_SECONDS} second, so it has been discarded. ${NO_PENALTY} ` +
          "Record again or continue with text.",
      };
    case "silent":
      return {
        severity: "retry",
        code: reason,
        safeCode: "RecordingSilent",
        title: "We could not hear anything",
        message:
          `The recording was silent or very quiet, so it has been discarded. ${NO_PENALTY} ` +
          "Check that the right microphone is selected and not muted, then record again or continue with text.",
      };
    case "too_large":
      return {
        severity: "retry",
        code: reason,
        safeCode: "RecordingTooLarge",
        title: "That recording was too large",
        message:
          `It was over the size limit for one turn (${MAX_RECORDING_SECONDS} seconds), so it has ` +
          `been discarded. ${NO_PENALTY} Record again or continue with text.`,
      };
  }
}
