"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { SectionHead } from "@/components/SectionHead";
import { site } from "@/lib/site";

/** Lines the carousel's first card up with the page container at every width. */
const GUTTER = "px-5 scroll-px-5 sm:px-8 sm:scroll-px-8 lg:px-[max(2.5rem,calc((100vw-86rem)/2+2.5rem))] lg:scroll-px-[max(2.5rem,calc((100vw-86rem)/2+2.5rem))]";

function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} name="starFilled" className={className} />
      ))}
    </>
  );
}

/** Scroll-snap testimonial carousel with prev/next buttons (swipe works natively). */
export function Reviews() {
  const { reviews } = site;
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 16), behavior: "smooth" });
  };

  const rating = (
    <div className="flex items-center gap-5 rounded-[1.5rem] bg-white py-4 pr-6 pl-5 ring-1 ring-line">
      <p className="font-display text-6xl leading-none font-semibold tracking-[-0.045em] text-navy-950">{reviews.rating}</p>
      <div>
        <span className="flex text-gold-500" role="img" aria-label={`${reviews.rating} out of 5 stars`}>
          <Stars />
        </span>
        <p className="mt-2 flex max-w-56 items-start gap-2 text-sm leading-snug text-muted">
          <Icon name="google" className="mt-0.5 size-4" />
          {reviews.text}
        </p>
      </div>
    </div>
  );

  return (
    <section id="reviews" className="section-y overflow-hidden" aria-labelledby="reviews-title">
      <div className="container-x">
        <SectionHead id="reviews-title" eyebrow={reviews.eyebrow} title={reviews.title} accent={reviews.accent} aside={rating} />
      </div>

      <ul ref={track} tabIndex={0} aria-label="Customer reviews" className={`no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 focus-visible:outline-offset-[-2px] lg:mt-14 ${GUTTER}`}>
        {reviews.items.map((r) => (
          <li key={r.name} className="w-[min(86vw,26rem)] shrink-0 snap-start">
            <figure className="flex h-full flex-col rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-8">
              <div className="flex items-center justify-between">
                <span className="flex text-gold-500" role="img" aria-label="5 out of 5 stars">
                  <Stars className="size-[18px]" />
                </span>
                <Icon name="quote" className="size-8 text-gold-500/30" />
              </div>
              <blockquote className="mt-6 flex-1 text-[16.5px] leading-relaxed text-navy-950/85">“{r.text}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-navy-950 font-display text-sm font-semibold text-gold-400" aria-hidden="true">
                  {r.initials}
                </span>
                <span>
                  <span className="block font-semibold text-navy-950">{r.name}</span>
                  <span className="flex items-center gap-1.5 text-sm text-muted">
                    <Icon name="google" className="size-3.5" /> {r.source}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="container-x mt-8 flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label="Previous reviews" className="icon-btn size-12 bg-white text-navy-950 ring-1 ring-line hover:bg-navy-950 hover:text-white disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-navy-950">
          <Icon name="chevronLeft" />
        </button>
        <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label="Next reviews" className="icon-btn size-12 bg-navy-950 text-white hover:bg-navy-800 disabled:opacity-40">
          <Icon name="chevronRight" />
        </button>
      </div>
    </section>
  );
}
