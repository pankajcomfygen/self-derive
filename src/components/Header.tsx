"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { mailHref, site, telHref, waHref } from "@/lib/site";

const sectionIds = site.nav.map((n) => n.href.replace("#", ""));

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav item of the section in view.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(sectionIds.includes(e.target.id) ? e.target.id : "");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const messages = [...site.topbar.messages, ...site.topbar.messages];

  return (
    <>
      {/* Top bar */}
      <div className="bg-navy-950 text-[13px] text-white/75">
        <div className="container-x flex h-10 items-center gap-6">
          <div className="hidden shrink-0 items-center gap-6 md:flex">
            <a href={mailHref} className="inline-flex items-center gap-2 transition hover:text-white">
              <Icon name="mail" className="size-3.5 text-gold-400" />
              {site.brand.email}
            </a>
            <a href={telHref} className="inline-flex items-center gap-2 transition hover:text-white">
              <Icon name="phone" className="size-3.5 text-gold-400" />
              {site.brand.phoneDisplay}
            </a>
          </div>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-label="Highlights">
            <ul className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
              {messages.map((m, i) => (
                <li key={i} className="flex items-center gap-10 whitespace-nowrap" aria-hidden={i >= site.topbar.messages.length}>
                  <span>{m}</span>
                  <Icon name="sparkle" className="size-3 text-gold-400" />
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden shrink-0 items-center gap-0.5 lg:flex">
            {site.brand.socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid size-8 place-items-center rounded-full transition hover:bg-white/10 hover:text-gold-300">
                <Icon name={s.icon} className="size-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Floating pill header */}
      <header className="sticky top-0 z-40 pt-2 sm:pt-3">
        <div className="mx-auto w-full max-w-[86rem] px-2 sm:px-5 lg:px-7">
          <div
            className={`flex h-16 items-center justify-between gap-3 rounded-full bg-white/92 pr-2 pl-4 ring-1 backdrop-blur-xl transition-shadow duration-300 sm:h-[72px] sm:pl-5 ${scrolled ? "shadow-lift ring-navy-950/10" : "shadow-soft ring-navy-950/5"}`}
          >
            <a href="#top" className="shrink-0" aria-label={`${site.brand.name} — home`}>
              <Image src={site.brand.logo} alt={`${site.brand.name} car rental Jaipur logo`} width={400} height={200} preload className="h-11 w-auto sm:h-12" />
            </a>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-0.5">
                {site.nav.map((item) => {
                  const isActive = active === item.href.slice(1);
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        className={`inline-flex min-h-10 items-center rounded-full px-3 text-[14.5px] font-semibold transition-colors duration-200 xl:px-4 ${isActive ? "bg-paper text-navy-950 ring-1 ring-line" : "text-navy-900/65 hover:text-navy-950"}`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={telHref}
                className="hidden min-h-11 items-center gap-2.5 rounded-full pr-1 text-sm font-semibold text-navy-950 md:inline-flex lg:max-xl:hidden 2xl:pr-3"
                aria-label={`Call ${site.brand.phoneDisplay}`}
              >
                <span className="icon-btn bg-paper text-navy-900 ring-1 ring-line">
                  <Icon name="phone" className="size-[18px]" />
                </span>
                <span className="hidden 2xl:inline">{site.brand.phoneDisplay}</span>
              </a>
              <BookButton className="btn-gold hidden min-h-11 px-5 text-sm sm:inline-flex">
                {site.navCta}
                <BtnArrow />
              </BookButton>
              <button
                type="button"
                className="icon-btn bg-navy-950 text-white hover:bg-navy-800 lg:hidden"
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen(true)}
              >
                <Icon name="menu" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div id="mobile-menu" className={`fixed inset-0 z-50 lg:hidden ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute top-2 right-2 bottom-2 flex w-[min(24rem,calc(100vw-1rem))] flex-col overflow-y-auto rounded-[1.75rem] bg-paper p-6 shadow-lift transition-transform duration-500 ease-snappy ${open ? "translate-x-0" : "translate-x-[calc(100%+1rem)]"}`}
        >
          <div className="flex items-center justify-between">
            <Image src={site.brand.logo} alt="" width={400} height={200} className="h-12 w-auto" />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="icon-btn bg-white text-navy-950 ring-1 ring-line hover:ring-navy-950/30">
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-8">
            <ul>
              {site.nav.map((item, i) => (
                <li key={item.href} className="border-b border-line">
                  <a href={item.href} onClick={() => setOpen(false)} className="group flex min-h-14 items-center gap-4 py-3 text-navy-950">
                    <span className="w-6 text-xs font-semibold text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[1.75rem] leading-none font-semibold tracking-[-0.03em]">{item.label}</span>
                    <Icon name="arrowUpRight" className="ml-auto size-5 text-muted transition group-hover:text-navy-950" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto space-y-3 pt-8">
            <BookButton className="btn-gold w-full">
              {site.navCta}
              <BtnArrow />
            </BookButton>
            <div className="grid grid-cols-2 gap-3">
              <a href={telHref} className="btn-navy px-4">
                <Icon name="phone" className="size-4" /> Call
              </a>
              <a href={waHref(site.ui.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="btn-wa px-4">
                <Icon name="whatsapp" className="size-4" /> WhatsApp
              </a>
            </div>
            <p className="pt-2 text-sm leading-relaxed text-muted">{site.brand.address}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
