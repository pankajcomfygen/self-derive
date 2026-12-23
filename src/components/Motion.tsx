"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll-linked motion with GSAP ScrollTrigger, loaded after the page is interactive.
 * data-parallax="12" drifts an oversized photo by that percentage; data-stagger brings a list's items in one by one.
 * Skipped for prefers-reduced-motion. Items already on screen are never hidden.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let revert = () => {};

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax) || 10;
          gsap.fromTo(el, { yPercent: -amount / 2 }, { yPercent: amount / 2, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((list) => {
          if (list.getBoundingClientRect().top < window.innerHeight) return;
          gsap.from(list.children, { y: 48, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.09, clearProps: "all", scrollTrigger: { trigger: list, start: "top 88%", once: true } });
        });
      });
      revert = () => ctx.revert();
    };

    // Safari has no requestIdleCallback.
    const hasIdle = "requestIdleCallback" in window;
    const handle = hasIdle ? requestIdleCallback(() => void start(), { timeout: 2500 }) : window.setTimeout(() => void start(), 600);

    return () => {
      cancelled = true;
      if (hasIdle) cancelIdleCallback(handle);
      else clearTimeout(handle);
      revert();
    };
  }, [pathname]);

  return null;
}
