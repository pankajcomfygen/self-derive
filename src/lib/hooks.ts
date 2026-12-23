import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

/** Today's date (YYYY-MM-DD, local time) on the client; undefined during prerender. */
export function useToday() {
  return useSyncExternalStore(noopSubscribe, todayISO, () => undefined);
}

const REDUCED = "(prefers-reduced-motion: reduce)";

/** True when the visitor prefers reduced motion (assumed true while prerendering). */
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(REDUCED);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(REDUCED).matches,
    () => true,
  );
}
