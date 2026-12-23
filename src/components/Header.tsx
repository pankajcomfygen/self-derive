"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { addressLine, brand, directionsHref, mailHref, nav, telHref, waHref } from "@/lib/site";

const mobileNav = [{ label: "Home", href: "/" }, ...nav, { label: "Airport Pickup & Drop", href: "/airport-pickup-and-drop" }, { label: "FAQs", href: "/faqs" }];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || (href === "/our-cars" && pathname.startsWith("/cars/")) || (href === "/blogs" && pathname.startsWith("/blogs/"));
  const closeMenu = () => menu.current?.close();

  return (
    <>
      <div className="bg-navy-950 text-[13px] text-white/80">
        <div className="container-x flex h-10 items-center justify-between gap-6">
          <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-0 items-center gap-2 transition hover:text-white">
            <Icon name="pin" className="size-3.5 text-flame-400" />
            <span className="truncate">Nepali Farm, Haridwar Road, Rishikesh</span>
          </a>
          <div className="flex shrink-0 items-center gap-6">
            <a href={mailHref} className="hidden items-center gap-2 transition hover:text-white md:inline-flex">
              <Icon name="mail" className="size-3.5 text-flame-400" /> {brand.email}
            </a>
            <a href={telHref} className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-flame-300">
              <Icon name="phone" className="size-3.5 text-flame-400" />
              <span className="max-[359px]:sr-only">{brand.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 pt-2 sm:pt-3">
        <div className="mx-auto w-full max-w-[86rem] px-2 sm:px-5 lg:px-7">
          <div className={`flex h-16 items-center justify-between gap-3 rounded-full bg-white pr-2 pl-4 ring-1 transition-shadow duration-300 sm:h-[72px] sm:pl-6 ${scrolled ? "shadow-lift ring-navy-950/10" : "shadow-soft ring-navy-950/5"}`}>
            <Link href="/" className="shrink-0" aria-label={`${brand.name}, home`}>
              <Image src={brand.logo.src} alt={brand.logo.alt} width={brand.logo.width} height={brand.logo.height} sizes="160px" loading="eager" className="h-11 w-auto object-contain sm:h-[52px]" />
            </Link>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-0.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] font-semibold transition-colors duration-200 ${isActive(item.href) ? "bg-navy-950 text-white" : "text-navy-900/75 hover:bg-paper hover:text-navy-950"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a href={waHref()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="icon-btn bg-wa/15 text-wa-dark hover:bg-wa hover:text-navy-950 max-sm:hidden">
                <Icon name="whatsapp" />
              </a>
              <BookButton className="btn-flame hidden min-h-11 px-5 text-sm sm:inline-flex">
                Book Now
                <BtnArrow />
              </BookButton>
              <button type="button" className="icon-btn bg-navy-950 text-white hover:bg-navy-800 xl:hidden" aria-label="Open menu" onClick={() => menu.current?.showModal()}>
                <Icon name="menu" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClick={(e) => {
          if (e.target === menu.current) closeMenu();
        }}
        className="fixed top-2 right-2 bottom-2 left-auto m-0 h-[calc(100dvh-1rem)] max-h-none w-[min(24rem,calc(100vw-1rem))] max-w-none overflow-y-auto overscroll-contain rounded-[1.75rem] bg-paper p-0 text-navy-950 shadow-lift backdrop:bg-navy-950/60 open:animate-[modal-in_.35s_var(--ease-snappy)]"
      >
        <div className="flex min-h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <Image src={brand.logo.src} alt={brand.logo.alt} width={brand.logo.width} height={brand.logo.height} sizes="160px" className="h-12 w-auto object-contain" />
            <button type="button" onClick={closeMenu} aria-label="Close menu" className="icon-btn bg-white ring-1 ring-line">
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-5">
            <ul>
              {mobileNav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <Link href={item.href} onClick={closeMenu} aria-current={isActive(item.href) ? "page" : undefined} className="flex min-h-[3.25rem] items-center justify-between gap-4 font-display text-xl font-semibold tracking-[-0.02em] aria-[current=page]:text-flame-700">
                    {item.label}
                    <Icon name="arrow" className="size-5 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto space-y-3 pt-6">
            <BookButton className="btn-flame w-full">Book Now</BookButton>
            <div className="grid grid-cols-2 gap-3">
              <a href={telHref} className="btn-navy px-4">
                <Icon name="phone" className="size-4" /> Call
              </a>
              <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn-wa px-4">
                <Icon name="whatsapp" className="size-4" /> WhatsApp
              </a>
            </div>
            <p className="text-sm leading-relaxed text-muted">{addressLine}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
