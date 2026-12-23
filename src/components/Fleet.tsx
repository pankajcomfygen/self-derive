"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, ViewTransition } from "react";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { cars, categories, type Car } from "@/data/cars";
import { formatINR, WA, waHref } from "@/lib/site";

/** The daily rate, or an honest prompt while the owner has not approved one. */
export function Rate({ car, large = false }: { car: Car; large?: boolean }) {
  return car.pricePerDay === null ? (
    <span className={`font-display font-semibold text-navy-950 ${large ? "text-3xl" : "text-lg"}`}>Rate on enquiry</span>
  ) : (
    <span className={`font-display font-semibold text-navy-950 ${large ? "text-4xl" : "text-xl"}`}>
      {formatINR(car.pricePerDay)} <span className="font-sans text-sm font-normal text-muted">per day</span>
    </span>
  );
}

export function CarCard({ car }: { car: Car }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <ViewTransition name={`car-${car.slug}`} share="morph" default="none">
          <Image src={car.image} alt={`${car.name}, ${car.seats} seat ${car.category} for self drive rental near Dehradun Airport`} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" className="object-cover transition-transform duration-700 ease-snappy group-hover:scale-105" style={{ objectPosition: car.imagePosition }} />
        </ViewTransition>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight font-semibold tracking-[-0.025em] text-navy-950">
            <Link href={`/cars/${car.slug}`} className="after:absolute after:inset-0">
              {car.name}
            </Link>
          </h3>
          <span className="mt-1 shrink-0 text-sm text-muted">{car.category}</span>
        </div>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{car.summary}</p>
        <ul className="mt-4 space-y-1.5 text-[15px] text-navy-900">
          {[
            ["seat", `${car.seats} seats`],
            ["fuel", car.fuel],
            ["gear", car.transmission],
            ["route", car.kmPerDay === null ? "Daily km limit confirmed on enquiry" : `${car.kmPerDay} km per day`],
          ].map(([icon, label]) => (
            <li key={icon} className="flex items-center gap-2.5">
              <Icon name={icon} className="size-4 text-flame-700" /> {label}
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="min-h-5 flex-1" />
        <div className="flex items-center justify-between gap-2 border-t border-line pt-4">
          <Rate car={car} />
          <div className="relative z-10 flex items-center gap-1.5">
            <a href={waHref(WA.car(car.name))} target="_blank" rel="noopener noreferrer" aria-label={`Ask about the ${car.name} on WhatsApp`} className="icon-btn bg-wa/15 text-wa-dark hover:bg-wa hover:text-navy-950">
              <Icon name="whatsapp" />
            </a>
            <BookButton prefill={{ car: car.name }} className="btn-navy min-h-11 px-5 text-sm" label={`Enquire about the ${car.name}`}>
              Enquire
            </BookButton>
          </div>
        </div>
      </div>
    </article>
  );
}

export const FLEET_NOTE = "Photos show the model and may differ from the car you receive. Fuel and gearbox list what the model is sold with; we confirm the exact variant when you enquire.";

/** Full fleet with category filters. Every card is in the server-rendered HTML. */
export function Fleet() {
  const [filter, setFilter] = useState<string>("All");
  const shown = filter === "All" ? cars : cars.filter((c) => c.category === filter);

  return (
    <div>
      <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div role="group" aria-label="Filter cars by type" className="inline-flex gap-1 rounded-full bg-white p-1 ring-1 ring-line">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-[15px] font-semibold transition duration-300 sm:px-5 ${filter === c ? "bg-navy-950 text-white" : "text-navy-900/75 hover:bg-paper"}`}>
              {c}
              <span className={`text-xs tabular-nums ${filter === c ? "text-flame-300" : "text-muted"}`}>{c === "All" ? cars.length : cars.filter((x) => x.category === c).length}</span>
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {shown.length} cars
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((car) => (
          <CarCard key={car.slug} car={car} />
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">{FLEET_NOTE}</p>
    </div>
  );
}
