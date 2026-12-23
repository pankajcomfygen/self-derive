"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { useToday } from "@/lib/hooks";
import { bookingMessage, site, waHref } from "@/lib/site";

type Key = "name" | "phone" | "car" | "pickup" | "return";
type Errors = Partial<Record<Key, string>>;

const INPUT =
  "mt-0.5 block min-h-8 w-full bg-transparent text-[15px] font-semibold text-navy-950 outline-none placeholder:font-medium placeholder:text-navy-900/35";

/** One labelled cell of the bar. On large screens cells sit in a row, split by hairlines. */
function Segment({ k, label, error, className = "", children }: { k: Key; label: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <div
      className={`relative rounded-2xl bg-paper px-4 py-2.5 ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-2 focus-within:ring-navy-700/35 has-[[aria-invalid=true]]:bg-red-50 has-[[aria-invalid=true]]:ring-red-400 lg:rounded-[1.125rem] lg:bg-transparent lg:hover:bg-white/70 lg:[&:not(:first-child)]:before:absolute lg:[&:not(:first-child)]:before:inset-y-3.5 lg:[&:not(:first-child)]:before:-left-px lg:[&:not(:first-child)]:before:w-px lg:[&:not(:first-child)]:before:bg-line ${className}`}
    >
      <label htmlFor={`qq-${k}`} className="block text-[11px] font-bold tracking-[0.14em] text-muted uppercase">
        {label}
      </label>
      {children}
      {error && (
        <p id={`qq-${k}-err`} className="mt-0.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/** "Check Availability" search bar that overlaps the bottom of the hero. */
export function QuickQuote() {
  const [errors, setErrors] = useState<Errors>({});
  const minDate = useToday();
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const next: Errors = {};
    if (!data.name || data.name.trim().length < 2) next.name = "Enter your name";
    if (!/^[+]?[0-9\s-]{10,15}$/.test((data.phone ?? "").trim())) next.phone = "Enter a valid mobile number";
    if (!data.car) next.car = "Select a car";
    if (!data.pickup) next.pickup = "Pick a date";
    else if (minDate && data.pickup < minDate) next.pickup = "Can't be in the past";
    if (!data.return) next.return = "Pick a date";
    else if (data.pickup && data.return < data.pickup) next.return = "Must be after pickup";
    setErrors(next);
    if (Object.keys(next).length) {
      // aria-invalid isn't in the DOM until React re-renders, so focus the first failing field by name.
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }
    window.open(waHref(bookingMessage(data, "Availability & quote request")), "_blank", "noopener");
    setSent(true);
  }

  const a11y = (k: Key) => ({
    id: `qq-${k}`,
    name: k,
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `qq-${k}-err` : undefined,
  });

  return (
    <div className="container-x relative z-10 -mt-12 sm:-mt-16 lg:-mt-20">
      <div className="rounded-[1.75rem] bg-white p-3 shadow-lift ring-1 ring-navy-950/5 sm:rounded-[2rem] sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-1 pb-4 sm:px-3">
          <div className="flex items-center gap-3">
            <span className="icon-btn bg-gold-50 text-gold-700 ring-1 ring-gold-500/25">
              <Icon name="calendar" className="size-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-navy-950 sm:text-2xl">{site.availability.title}</h2>
              <p className="text-sm text-muted">{site.availability.text}</p>
            </div>
          </div>
          {sent && (
            <p role="status" className="flex items-center gap-1.5 rounded-full bg-wa/15 px-3 py-1.5 text-sm font-semibold text-wa-dark">
              <Icon name="check" className="size-4" /> {site.ui.quoteSent}
            </p>
          )}
        </div>
        <form
          noValidate
          onSubmit={onSubmit}
          className="grid grid-cols-2 gap-2 lg:grid-cols-[1fr_1fr_1.25fr_0.95fr_0.95fr_auto] lg:items-stretch lg:gap-0 lg:rounded-[1.5rem] lg:bg-paper lg:p-1.5"
        >
          <Segment k="name" error={errors.name} label="Your Name" className="col-span-2 sm:col-span-1">
            <input {...a11y("name")} autoComplete="name" placeholder="Full name" className={INPUT} />
          </Segment>
          <Segment k="phone" error={errors.phone} label="Phone Number" className="col-span-2 sm:col-span-1">
            <input {...a11y("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="Mobile number" className={INPUT} />
          </Segment>
          <Segment k="car" error={errors.car} label="Select Car" className="col-span-2 lg:col-span-1">
            <select
              {...a11y("car")}
              defaultValue=""
              className={`${INPUT} select-chevron pr-6`}
            >
              <option value="" disabled>
                Choose a car
              </option>
              {site.fleet.bookingOptions.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Segment>
          <Segment k="pickup" error={errors.pickup} label="Pickup Date">
            <input {...a11y("pickup")} type="date" min={minDate} className={INPUT} />
          </Segment>
          <Segment k="return" error={errors.return} label="Return Date">
            <input {...a11y("return")} type="date" min={minDate} className={INPUT} />
          </Segment>
          <div className="col-span-2 pt-1 lg:col-span-1 lg:pt-0 lg:pl-1.5">
            <button type="submit" className="btn-navy w-full lg:h-full lg:min-h-16 lg:rounded-[1.125rem] lg:px-7">
              {site.availability.button}
              <BtnArrow />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
