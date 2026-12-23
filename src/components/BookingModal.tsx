"use client";

import { useEffect, useRef, useState } from "react";
import { BookingForm } from "@/components/BookingForm";
import { Icon } from "@/components/Icon";
import { EVENTS, site, telHref, waHref, type OpenBookingDetail } from "@/lib/site";

/** "Reserve Your Car" dialog. Opened from anywhere via the ksd:open-booking event. */
export function BookingModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const [car, setCar] = useState("");
  const [openCount, setOpenCount] = useState(0);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<OpenBookingDetail>).detail;
      setCar(detail?.car ?? "");
      setOpenCount((n) => n + 1);
      const dialog = ref.current;
      if (dialog && !dialog.open) dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    };
    window.addEventListener(EVENTS.openBooking, onOpen);
    return () => window.removeEventListener(EVENTS.openBooking, onOpen);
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
      className="m-auto w-[min(100%-1rem,44rem)] max-h-[92dvh] overflow-y-auto rounded-[2rem] bg-white p-0 text-ink shadow-lift backdrop:bg-navy-950/60 backdrop:backdrop-blur-sm open:animate-[modal-in_.3s_var(--ease-snappy)]"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-white/95 px-6 py-6 backdrop-blur sm:px-8">
        <div>
          <p className="eyebrow">{site.ui.modal.eyebrow}</p>
          <h2 id="booking-modal-title" className="mt-2.5 font-display text-3xl leading-none font-semibold tracking-[-0.03em] text-navy-950">
            {site.ui.modal.title}
          </h2>
          <p className="mt-2 text-sm text-muted">{site.ui.modal.text}</p>
        </div>
        <button type="button" onClick={close} aria-label="Close booking form" className="icon-btn bg-paper text-navy-950 ring-1 ring-line hover:ring-navy-950/30">
          <Icon name="close" />
        </button>
      </div>
      <div className="px-6 py-6 sm:px-8">
        <BookingForm key={`${openCount}-${car}`} defaultCar={car} compact />
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5 text-sm">
          <span className="text-muted">{site.ui.modal.faster}</span>
          <a href={telHref} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-4 font-semibold text-navy-950 ring-1 ring-line transition hover:ring-navy-950/30">
            <Icon name="phone" className="size-4" /> {site.brand.phoneDisplay}
          </a>
          <a href={waHref(site.ui.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-wa/15 px-4 font-semibold text-wa-dark transition hover:bg-wa/25">
            <Icon name="whatsapp" className="size-4" /> WhatsApp
          </a>
        </div>
      </div>
    </dialog>
  );
}
