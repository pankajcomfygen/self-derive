"use client";

import { useEffect, useRef, useState } from "react";
import { BookingForm } from "@/components/BookingForm";
import { Icon } from "@/components/Icon";
import { OPEN_BOOKING, type Enquiry } from "@/lib/enquiry";

/** Booking dialog, opened from anywhere with openBooking(). */
export function BookingModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [prefill, setPrefill] = useState<Partial<Enquiry>>({});
  const [openCount, setOpenCount] = useState(0);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setPrefill((e as CustomEvent<Partial<Enquiry>>).detail ?? {});
      setOpenCount((n) => n + 1);
      if (!ref.current?.open) ref.current?.showModal();
      document.documentElement.style.overflow = "hidden";
    };
    window.addEventListener(OPEN_BOOKING, onOpen);
    return () => window.removeEventListener(OPEN_BOOKING, onOpen);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="booking-modal-title"
      onClose={() => (document.documentElement.style.overflow = "")}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className="m-auto max-h-[92dvh] w-[min(100%-1rem,46rem)] max-w-none overflow-y-auto overscroll-contain rounded-[1.75rem] bg-white p-0 text-ink shadow-lift backdrop:bg-navy-950/70 backdrop:backdrop-blur-sm open:animate-[modal-in_.35s_var(--ease-snappy)] max-sm:mb-2 max-sm:rounded-[1.5rem]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-white px-5 py-4 sm:px-8 sm:py-5">
        <div>
          <h2 id="booking-modal-title" className="font-display text-2xl leading-tight font-semibold tracking-[-0.03em] text-navy-950 sm:text-3xl">
            Plan your rental
          </h2>
          <p className="mt-1 text-sm text-muted">We reply with availability, the rate and the deposit.</p>
        </div>
        <button type="button" onClick={close} aria-label="Close booking form" className="icon-btn bg-paper text-navy-950 ring-1 ring-line hover:ring-navy-950/30">
          <Icon name="close" />
        </button>
      </div>
      <div className="relative px-5 py-6 sm:px-8">{openCount > 0 && <BookingForm key={openCount} prefill={prefill} />}</div>
    </dialog>
  );
}
