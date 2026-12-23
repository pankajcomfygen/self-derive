"use client";

import type { ReactNode } from "react";
import { EVENTS, type FleetFilterDetail, type OpenBookingDetail } from "@/lib/site";

/** Opens the booking modal, optionally with a car pre-selected. */
export function BookButton({ car, className, children, label }: { car?: string; className?: string; children: ReactNode; label?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent<OpenBookingDetail>(EVENTS.openBooking, { detail: { car } }))}
    >
      {children}
    </button>
  );
}

/** Applies a fleet filter and scrolls to the fleet section. */
export function FilterButton({ filter, className, children, label }: { filter: string; className?: string; children: ReactNode; label?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent<FleetFilterDetail>(EVENTS.setFleetFilter, { detail: { filter } }));
        document.getElementById("fleet")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </button>
  );
}
