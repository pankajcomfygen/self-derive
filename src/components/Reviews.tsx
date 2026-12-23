"use client";

import { useRef } from "react";
import { Icon } from "@/components/Icon";
import { SectionHead } from "@/components/SectionHead";
import { reviews } from "@/data/reviews";
import { brand } from "@/lib/site";

/** Scroll-snap carousel of genuine reviews. Renders nothing until src/data/reviews.ts has entries. */
export function Reviews() {
  const track = useRef<HTMLUListElement>(null);
  if (!reviews.length) return null;

  const scroll = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * ((track.current.firstElementChild?.clientWidth ?? 320) + 16), behavior: "smooth" });

  return (
    <section aria-labelledby="reviews-title" className="section-y">
      <div className="container-x">
        <SectionHead
          id="reviews-title"
          title="What our customers say"
          aside={
            <div className="flex gap-2">
              <button type="button" onClick={() => scroll(-1)} aria-label="Previous reviews" className="icon-btn size-12 bg-white ring-1 ring-line">
                <Icon name="chevronLeft" />
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="Next reviews" className="icon-btn size-12 bg-navy-950 text-white">
                <Icon name="chevronRight" />
              </button>
            </div>
          }
        />
        <ul ref={track} tabIndex={0} aria-label="Customer reviews" className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto">
          {reviews.map((r) => (
            <li key={r.name} className="w-[min(86vw,26rem)] shrink-0 snap-start">
              <figure className="flex h-full flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-line">
                <blockquote className="flex-1 text-[17px] leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-6 font-semibold">
                  {r.name} <span className="block text-sm font-normal text-muted">{r.source}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a href={brand.profileUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-8">
          Read more on Google
        </a>
      </div>
    </section>
  );
}
