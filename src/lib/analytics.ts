type Gtag = (command: "event", name: string, params?: Record<string, string>) => void;

/** Sends a GA4 event. Does nothing until NEXT_PUBLIC_GA_ID is configured. */
export function track(name: string, params?: Record<string, string>) {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", name, params);
}
