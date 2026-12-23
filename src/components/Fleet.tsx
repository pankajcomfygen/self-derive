"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { BtnArrow, SectionHead } from "@/components/SectionHead";
import { EVENTS, formatINR, site, waHref, type Car, type FleetFilterDetail } from "@/lib/site";

function CarCard({ car }: { car: Car }) {
  const specs = [
    { icon: "seat", label: `${car.seats} Seats` },
    { icon: "fuel", label: car.fuel },
    { icon: "gear", label: car.transmission === "Automatic" ? "Auto" : "Manual" },
  ];
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] bg-paper p-2 ring-1 ring-transparent transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lift hover:ring-line">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.375rem] bg-sand">
        <Image
          src={car.image}
          alt={`${car.name} self drive car on rent in Jaipur`}
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
          className="object-cover transition-transform duration-700 ease-snappy group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy-950 backdrop-blur">{car.category}</span>
      </div>
      <div className="flex flex-1 flex-col px-3 pt-4 pb-2">
        <h3 className="font-display text-xl leading-tight font-semibold tracking-[-0.025em] text-navy-950">
          <a href={car.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-navy-600">
            {car.name}
          </a>
        </h3>
        <ul className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted">
          {specs.map((s) => (
            <li key={s.icon} className="inline-flex items-center gap-1.5">
              <Icon name={s.icon} className="size-4 text-navy-700" />
              {s.label}
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="min-h-5 flex-1" />
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
          <p className="leading-none">
            <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-navy-950">{formatINR(car.price)}</span>
            <span className="mt-1 block text-xs text-muted">{site.ui.perDay}</span>
          </p>
          <div className="flex items-center gap-1.5">
            <a
              href={waHref(site.ui.whatsappCarMessage.replace("{car}", car.name).replace("{price}", formatINR(car.price)))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ask about ${car.name} on WhatsApp`}
              className="icon-btn bg-wa/15 text-wa-dark hover:bg-wa hover:text-white"
            >
              <Icon name="whatsapp" className="size-5" />
            </a>
            <BookButton car={car.name} className="btn-navy min-h-11 px-4 text-sm" label={`${site.ui.bookNow}: ${car.name}`}>
              {site.ui.bookNow}
              <BtnArrow />
            </BookButton>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Fleet() {
  const { fleet } = site;
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onFilter = (e: Event) => {
      setFilter((e as CustomEvent<FleetFilterDetail>).detail.filter);
      setExpanded(true);
    };
    window.addEventListener(EVENTS.setFleetFilter, onFilter);
    return () => window.removeEventListener(EVENTS.setFleetFilter, onFilter);
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: fleet.cars.length };
    fleet.cars.forEach((car) => (c[car.category] = (c[car.category] ?? 0) + 1));
    return c;
  }, [fleet.cars]);

  const cars = filter === "All" ? fleet.cars : fleet.cars.filter((c) => c.category === filter);
  // On phones, show the first few cars and let the visitor expand the rest.
  const MOBILE_LIMIT = 6;
  const collapsible = !expanded && cars.length > MOBILE_LIMIT;

  const filters = (
    <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <div role="tablist" aria-label="Filter cars by category" className="inline-flex gap-1 rounded-full bg-paper p-1 ring-1 ring-line">
        {fleet.filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="fleet-grid"
              onClick={() => setFilter(f)}
              className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition duration-300 ${active ? "bg-navy-950 text-white shadow-soft" : "text-navy-900/70 hover:bg-white hover:text-navy-950"}`}
            >
              {f}
              <span className={`text-xs tabular-nums ${active ? "text-gold-400" : "text-muted"}`}>{counts[f] ?? 0}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="fleet" className="py-3">
      <div className="panel bg-white py-20 sm:py-24 lg:py-28">
        <div className="container-x">
          <SectionHead eyebrow={fleet.eyebrow} title={fleet.title} accent={fleet.accent} text={fleet.text} aside={filters} />

          <div id="fleet-grid" role="tabpanel" aria-live="polite" className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 xl:grid-cols-4">
            {cars.map((car, i) => (
              <div key={car.slug} className={collapsible && i >= MOBILE_LIMIT ? "max-sm:hidden sm:contents" : "contents"}>
                <CarCard car={car} />
              </div>
            ))}
          </div>

          {collapsible && (
            <div className="mt-6 sm:hidden">
              <button type="button" onClick={() => setExpanded(true)} className="btn-navy w-full" aria-controls="fleet-grid">
                {site.ui.showAllCars.replace("{count}", String(cars.length))}
                <Icon name="chevronDown" className="size-4" />
              </button>
            </div>
          )}

          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-[1.5rem] bg-paper p-4 text-center sm:flex-row sm:p-3 sm:pl-6 sm:text-left">
            <p className="flex items-center gap-2 text-sm text-muted">
              <Icon name="tag" className="size-4 shrink-0 text-gold-700" />
              {site.ui.fleetNote}
            </p>
            <a href={fleet.moreHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
              {fleet.moreLabel}
              <BtnArrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
