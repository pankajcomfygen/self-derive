"use client";

import type { ReactNode } from "react";
import { openBooking, type Enquiry } from "@/lib/enquiry";

/** Opens the booking dialog, optionally with parts of the enquiry filled in. */
export function BookButton({ prefill, className, children, label }: { prefill?: Partial<Enquiry>; className?: string; children: ReactNode; label?: string }) {
  return (
    <button type="button" aria-label={label} className={className} onClick={() => openBooking(prefill)}>
      {children}
    </button>
  );
}
