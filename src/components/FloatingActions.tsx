"use client";

import { useEffect, useState } from "react";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { telHref, waHref } from "@/lib/site";

/** Floating WhatsApp, call and back-to-top buttons on desktop; a sticky action bar on phones and tablets. */
export function FloatingActions() {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const late = past ? "" : "pointer-events-none invisible translate-y-3 opacity-0";

  return (
    <>
      <div className="fixed right-6 bottom-6 z-30 hidden flex-col items-end gap-3 lg:flex">
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })} className={`icon-btn size-12 bg-white text-navy-950 shadow-lift ring-1 ring-line hover:bg-navy-950 hover:text-white ${late}`}>
          <Icon name="chevronLeft" className="size-5 rotate-90" />
        </button>
        <a href={telHref} aria-label="Call us" className={`icon-btn size-14 bg-navy-950 text-white shadow-lift ring-1 ring-white/20 hover:-translate-y-0.5 hover:bg-navy-800 ${late}`}>
          <Icon name="phone" className="size-6" />
        </a>
        <a href={waHref()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`relative icon-btn size-14 bg-wa text-navy-950 shadow-lift hover:-translate-y-0.5 ${late}`}>
          <span aria-hidden="true" className="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-wa motion-reduce:hidden" />
          <Icon name="whatsapp" className="size-7" />
        </a>
      </div>

      <nav aria-label="Quick actions" className="fixed inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-30 rounded-[1.5rem] bg-navy-950 p-1.5 text-white shadow-lift ring-1 ring-white/10 lg:hidden">
        <ul className="grid grid-cols-[1fr_1fr_1.5fr] gap-1.5">
          <li>
            <a href={telHref} className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-[1.125rem] text-xs font-semibold transition active:bg-white/10">
              <Icon name="phone" className="size-5" /> Call
            </a>
          </li>
          <li>
            <a href={waHref()} target="_blank" rel="noopener noreferrer" className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-[1.125rem] text-xs font-semibold text-wa transition active:bg-white/10">
              <Icon name="whatsapp" className="size-5" /> WhatsApp
            </a>
          </li>
          <li>
            <BookButton className="btn-flame min-h-12 w-full rounded-[1.125rem] px-4 text-sm">Book Now</BookButton>
          </li>
        </ul>
      </nav>
    </>
  );
}
