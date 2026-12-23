"use client";

import { useEffect, useState } from "react";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { site, telHref, waHref } from "@/lib/site";

const WA_MSG = site.ui.whatsappGreeting;

/** Floating WhatsApp/Call/back-to-top on desktop, floating action bar on mobile. */
export function FloatingActions() {
  // The hero already carries call + WhatsApp buttons, so the desktop stack waits until it's scrolled past.
  const [showDesktop, setShowDesktop] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowDesktop(window.scrollY > 600);
      setShowTop(window.scrollY > 900);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hidden = "pointer-events-none translate-y-3 opacity-0";

  return (
    <>
      {/* Desktop */}
      <div className="fixed right-6 bottom-6 z-30 hidden flex-col items-end gap-3 lg:flex">
        <button
          type="button"
          aria-label="Back to top"
          tabIndex={showTop ? 0 : -1}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`icon-btn size-12 bg-white text-navy-950 shadow-lift ring-1 ring-line hover:bg-navy-950 hover:text-white ${showTop ? "" : hidden}`}
        >
          <Icon name="chevronLeft" className="size-5 rotate-90" />
        </button>
        <a
          href={telHref}
          aria-label="Call King Self Drive"
          tabIndex={showDesktop ? 0 : -1}
          className={`icon-btn size-14 bg-navy-950 text-white shadow-lift ring-1 ring-white/20 hover:-translate-y-0.5 hover:bg-navy-800 ${showDesktop ? "" : hidden}`}
        >
          <Icon name="phone" className="size-6" />
        </a>
        <a
          href={waHref(WA_MSG)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          tabIndex={showDesktop ? 0 : -1}
          className={`relative icon-btn size-14 bg-wa text-white shadow-lift hover:-translate-y-0.5 ${showDesktop ? "" : hidden}`}
        >
          <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-wa motion-reduce:hidden" />
          <Icon name="whatsapp" className="relative size-7" />
        </a>
      </div>

      {/* Mobile bar */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-30 rounded-[1.5rem] bg-navy-950/95 p-1.5 text-white shadow-lift ring-1 ring-white/10 backdrop-blur-xl lg:hidden"
      >
        <ul className="grid grid-cols-[1fr_1fr_1.5fr] gap-1.5">
          <li>
            <a href={telHref} className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-[1.125rem] text-xs font-semibold text-white/85 transition hover:bg-white/10">
              <Icon name="phone" className="size-5" /> Call
            </a>
          </li>
          <li>
            <a href={waHref(WA_MSG)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-[1.125rem] text-xs font-semibold text-wa transition hover:bg-white/10">
              <Icon name="whatsapp" className="size-5" /> WhatsApp
            </a>
          </li>
          <li>
            <BookButton className="btn-gold min-h-12 w-full rounded-[1.125rem] px-4 text-sm">
              {site.ui.bookNow}
              <BtnArrow />
            </BookButton>
          </li>
        </ul>
      </nav>
    </>
  );
}
