"use client";

import { getImageProps } from "next/image";
import { useState } from "react";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { useReducedMotion } from "@/lib/hooks";
import { site, telHref, waHref } from "@/lib/site";

type Slide = (typeof site.hero.slides)[number];
const SLIDE_MS = 6500;

function HeroPicture({ slide, first }: { slide: Slide; first: boolean }) {
  const common = { alt: slide.alt, sizes: "100vw", quality: 75 };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: slide.image, width: 1905, height: 684 });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    src: slide.mobileImage,
    width: 860,
    height: 1800,
    loading: first ? "eager" : "lazy",
    fetchPriority: first ? "high" : "auto",
  });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...rest} srcSet={mobile} className="absolute inset-0 size-full object-cover object-[50%_78%] md:object-[72%_50%]" />
    </picture>
  );
}

export function Hero() {
  const slides = site.hero.slides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const autoplay = !useReducedMotion();

  const go = (i: number) => setIndex((i + slides.length) % slides.length);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Self drive car rental highlights"
      className="pt-3 sm:pt-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="panel relative isolate overflow-hidden bg-navy-950 text-white">
        {/* Slides (images) */}
        <div className="absolute inset-0 -z-10">
          {slides.map((s, i) => (
            <div
              key={s.image}
              aria-hidden={i !== index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
            >
              <div className={`absolute inset-0 transition-transform ease-out ${i === index ? "scale-100 duration-[7000ms]" : "scale-110 delay-1000 duration-0"}`}>
                <HeroPicture slide={s} first={i === 0} />
              </div>
            </div>
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_17_43/0.9)_0%,rgb(0_17_43/0.6)_40%,rgb(0_17_43/0.05)_65%,rgb(0_17_43/0.7)_100%)] md:bg-[linear-gradient(90deg,rgb(0_17_43/0.92)_0%,rgb(0_17_43/0.7)_34%,rgb(0_17_43/0.08)_68%,transparent_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent" />
        </div>

        <div className="container-x relative flex min-h-[min(52rem,calc(100svh-6rem))] flex-col pt-10 pb-24 sm:pt-14 sm:pb-28 lg:min-h-[46rem] lg:pt-20 lg:pb-32">
          <div className="grid max-w-[52rem]">
            {slides.map((s, i) => {
              const active = i === index;
              const Heading = i === 0 ? "h1" : "h2";
              return (
                <div
                  key={s.title + s.highlight}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${slides.length}`}
                  aria-hidden={!active}
                  inert={!active}
                  className={`col-start-1 row-start-1 transition duration-700 ease-snappy ${active ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-6 opacity-0"}`}
                >
                  <p className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pr-3.5 pl-2 text-[13px] font-semibold text-white/90 ring-1 ring-white/20 backdrop-blur-md">
                    <span className="grid size-6 place-items-center rounded-full bg-gold-500 text-navy-950">
                      <Icon name="pin" className="size-3.5" strokeWidth={2} />
                    </span>
                    {s.eyebrow}
                  </p>
                  <Heading className="mt-6 font-display text-[2.9rem] leading-[0.95] font-semibold tracking-[-0.035em] text-balance sm:text-7xl lg:text-[5.75rem] xl:text-[6.5rem]">
                    {s.title} <span className="accent text-gold-400">{s.highlight}</span>
                  </Heading>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{s.text}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <BookButton className="btn-gold">
              {site.hero.primaryCta}
              <BtnArrow />
            </BookButton>
            <a href={waHref(site.ui.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <Icon name="whatsapp" className="size-[18px] text-wa" />
              {site.ui.whatsappLabel}
            </a>
            <a href={telHref} className="btn-ghost-light hidden sm:inline-flex">
              <Icon name="phone" className="size-4" />
              {site.brand.phoneDisplay}
            </a>
          </div>

          {/* Bottom row: trust numbers + slide controls */}
          <div className="mt-auto flex items-end justify-between gap-6 pt-12">
            <ul className="hidden gap-6 md:flex lg:gap-10">
              {site.hero.trust.map((t, i) => (
                <li key={t.label} className={`whitespace-nowrap ${i > 0 ? "border-l border-white/15 pl-6 lg:pl-10" : ""}`}>
                  <p className="flex items-center gap-1.5 font-display text-3xl font-semibold tracking-[-0.03em]">
                    {t.value}
                    {i === 0 && <Icon name="starFilled" className="size-5 text-gold-400" />}
                  </p>
                  <p className="mt-0.5 text-sm text-white/65">{t.label}</p>
                </li>
              ))}
            </ul>

            <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-end">
              <p className="font-display text-sm font-semibold whitespace-nowrap tabular-nums max-md:block md:max-lg:hidden" aria-hidden="true">
                {pad(index + 1)} <span className="text-white/45">/ {pad(slides.length)}</span>
              </p>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose slide">
                {slides.map((s, i) => (
                  <button
                    key={s.image}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Slide ${i + 1}: ${s.title} ${s.highlight}`}
                    onClick={() => go(i)}
                    className="group grid h-11 place-items-center"
                  >
                    <span className={`relative block h-1 overflow-hidden rounded-full bg-white/25 transition-[width] duration-300 ${i === index ? "w-14" : "w-6 group-hover:bg-white/50"}`}>
                      {i === index && autoplay && (
                        <span
                          key={index}
                          onAnimationEnd={() => go(index + 1)}
                          style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                          className="absolute inset-0 origin-left animate-[hero-progress_linear_forwards] bg-gold-400"
                        />
                      )}
                      {i === index && !autoplay && <span className="absolute inset-0 bg-gold-400" />}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="icon-btn bg-white/10 ring-1 ring-white/20 backdrop-blur-md hover:bg-white hover:text-navy-950">
                  <Icon name="chevronLeft" />
                </button>
                <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="icon-btn bg-white/10 ring-1 ring-white/20 backdrop-blur-md hover:bg-white hover:text-navy-950">
                  <Icon name="chevronRight" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
