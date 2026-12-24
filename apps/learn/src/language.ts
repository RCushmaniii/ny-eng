import { useSyncExternalStore } from "react";

// Which language the header and menu use. A page turns Spanish on while it is showing Spanish, and
// off again when it leaves, so the header never disagrees with the page under it.
let spanish = false;
const listeners = new Set<() => void>();

export function setSpanishHeader(on: boolean) {
  if (spanish === on) return;
  spanish = on;
  listeners.forEach((tell) => tell());
}
export function useSpanishHeader() {
  return useSyncExternalStore(
    (tell) => {
      listeners.add(tell);
      return () => listeners.delete(tell);
    },
    () => spanish,
    () => false,
  );
}
