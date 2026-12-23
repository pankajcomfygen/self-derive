import { useSyncExternalStore } from "react";
import { todayInIndia } from "@/lib/enquiry";

const noopSubscribe = () => () => {};

/** Today's date in India (YYYY-MM-DD) on the client; undefined during prerender. */
export function useToday() {
  return useSyncExternalStore(noopSubscribe, todayInIndia, () => undefined);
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
