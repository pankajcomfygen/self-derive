"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { useReducedMotion } from "@/lib/hooks";
import { AIRPORT, telHref, WA, waHref } from "@/lib/site";

const SLIDES = [
  { place: "Dehradun Airport, Jolly Grant", image: "/images/places/airport-terminal.webp", alt: "Passenger terminal at Dehradun Airport, Jolly Grant, with hills behind", position: "object-[62%_60%]" },
  { place: "Rishikesh", image: "/images/places/rishikesh.webp", alt: "Lakshman Jhula suspension bridge over the Ganga in Rishikesh at sunset", position: "object-[60%_60%]" },
  { place: "Devprayag", image: "/images/places/devprayag.webp", alt: "The Alaknanda and Bhagirathi rivers meeting at Devprayag", position: "object-[55%_50%]" },
];
const SLIDE_MS = 7000;

/** Homepage hero. The headline stays fixed while the photos move from the airport up into the hills. */
export function Hero() {
  const [index, setIndex] = useState(0);
  const [visited, setVisited] = useState([0]);
  const [paused, setPaused] = useState(false);
  const autoplay = !useReducedMotion();

  const go = (i: number) => {
    setIndex(i);
    setVisited((v) => (v.includes(i) ? v : [...v, i]));
  };

  return (
    <section aria-label="Introduction" className="pt-3 sm:pt-4" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div className="panel relative isolate overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 -z-10">
          <div data-parallax="8" className="absolute inset-x-0 -inset-y-[5%]">
            {SLIDES.map((s, i) => (
              <div key={s.image} aria-hidden={i !== index} className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === index ? "opacity-100" : "opacity-0"}`}>
                {/* Later slides load only when they are first shown. */}
                {visited.includes(i) && <Image src={s.image} alt={s.alt} fill sizes="100vw" preload={i === 0} fetchPriority={i === 0 ? "high" : "auto"} className={`object-cover ${s.position}`} />}
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(12_26_38/0.82)_0%,rgb(12_26_38/0.62)_55%,rgb(12_26_38/0.8)_100%)] md:bg-[linear-gradient(90deg,rgb(12_26_38/0.92)_0%,rgb(12_26_38/0.68)_42%,rgb(12_26_38/0.12)_78%,rgb(12_26_38/0.2)_100%)]" />
        </div>

        <div className="container-x flex min-h-[min(44rem,calc(100svh-7rem))] flex-col pt-14 pb-24 sm:pt-20 sm:pb-28 lg:min-h-[43rem] lg:pt-24">
          <h1 className="max-w-[56rem] font-display text-[clamp(2.65rem,11.5vw,3.75rem)] leading-[0.98] font-semibold tracking-[-0.035em] sm:text-7xl lg:text-[5.75rem]">
            <span className="line-mask">
              <span>Self Drive Car Rental</span>
            </span>{" "}
            <span className="line-mask" style={{ "--line-delay": "120ms" } as CSSProperties}>
              <span className="text-flame-400">Near Dehradun Airport</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">Land at Jolly Grant, pick up the keys and drive yourself to Rishikesh, Mussoorie or the high Himalaya. Our office is nearby at Nepali Farm.</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <BookButton className="btn-flame" prefill={{ pickupLocation: AIRPORT, dropLocation: AIRPORT }}>
              Book Now
              <BtnArrow />
            </BookButton>
            <a href={waHref(WA.airport)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <Icon name="whatsapp" className="size-[18px] text-wa" /> WhatsApp
            </a>
            <a href={telHref} className="btn-ghost-light">
              <Icon name="phone" className="size-4" /> Call
            </a>
          </div>

          <div className="mt-auto flex flex-wrap gap-x-6 pt-10" role="group" aria-label="Choose a photo">
            {SLIDES.map((s, i) => (
              <button key={s.place} type="button" aria-pressed={i === index} onClick={() => go(i)} className={`min-h-11 text-left text-sm font-semibold transition-colors max-sm:flex-1 sm:min-w-40 ${i === index ? "text-white" : "text-white/70 hover:text-white"}`}>
                <span className="relative mb-2 block h-0.5 overflow-hidden rounded-full bg-white/30">
                  {i === index && (
                    <span
                      key={index}
                      onAnimationEnd={() => go((index + 1) % SLIDES.length)}
                      style={autoplay ? { animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" } : undefined}
                      className={`absolute inset-0 origin-left bg-flame-400 ${autoplay ? "animate-[hero-progress_linear_forwards]" : ""}`}
                    />
                  )}
                </span>
                <span className="max-sm:sr-only">{s.place}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
