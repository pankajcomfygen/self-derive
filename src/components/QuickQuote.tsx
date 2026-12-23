"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { cars, HELP_ME_CHOOSE } from "@/data/cars";
import { openBooking, readEnquiry } from "@/lib/enquiry";
import { useToday } from "@/lib/hooks";
import { AIRPORT, LOCATION_SUGGESTIONS } from "@/lib/site";

const INPUT = "mt-0.5 block min-h-8 w-full min-w-0 bg-transparent text-[15px] font-semibold text-navy-950 outline-none";

function Segment({ id, label, className = "", children }: { id: string; label: string; className?: string; children: ReactNode }) {
  return (
    <div className={`min-w-0 rounded-2xl bg-paper px-4 py-2.5 ring-1 ring-line transition focus-within:bg-white focus-within:ring-2 focus-within:ring-navy-700 ${className}`}>
      <label htmlFor={id} className="block text-[13px] font-medium text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

/** Trip bar that overlaps the hero. It carries the trip into the full enquiry form. */
export function QuickQuote({ pickup = AIRPORT }: { pickup?: string }) {
  const today = useToday();
  const [from, setFrom] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    openBooking(readEnquiry(Object.fromEntries(new FormData(e.currentTarget))));
  }

  const locations = (
    <>
      {LOCATION_SUGGESTIONS.map((l) => (
        <option key={l}>{l}</option>
      ))}
    </>
  );

  return (
    <div className="container-x relative z-10 -mt-14 sm:-mt-16">
      <form onSubmit={onSubmit} aria-label="Start an airport car rental enquiry" className="grid grid-cols-2 gap-2 rounded-[1.75rem] bg-white p-3 shadow-lift ring-1 ring-navy-950/5 lg:grid-cols-[1.35fr_1.35fr_1fr_1fr_1.1fr_auto]">
        <Segment id="qq-pickup" label="Pick up from" className="max-lg:col-span-2 max-lg:sm:col-span-1">
          <select id="qq-pickup" name="pickupLocation" defaultValue={pickup} className={`${INPUT} select-chevron truncate pr-6`}>
            {locations}
          </select>
        </Segment>
        <Segment id="qq-drop" label="Return to" className="max-lg:col-span-2 max-lg:sm:col-span-1">
          <select id="qq-drop" name="dropLocation" defaultValue={pickup} className={`${INPUT} select-chevron truncate pr-6`}>
            {locations}
          </select>
        </Segment>
        <Segment id="qq-from" label="Pickup date">
          <input id="qq-from" name="pickupDate" type="date" min={today} value={from} onChange={(e) => setFrom(e.target.value)} className={INPUT} />
        </Segment>
        <Segment id="qq-to" label="Return date">
          <input id="qq-to" name="returnDate" type="date" min={from || today} className={INPUT} />
        </Segment>
        <Segment id="qq-car" label="Car" className="max-lg:col-span-2">
          <select id="qq-car" name="car" defaultValue={HELP_ME_CHOOSE} className={`${INPUT} select-chevron truncate pr-6`}>
            <option>{HELP_ME_CHOOSE}</option>
            {cars.map((c) => (
              <option key={c.slug}>{c.name}</option>
            ))}
          </select>
        </Segment>
        <button type="submit" className="btn-flame col-span-2 min-h-14 rounded-2xl lg:col-span-1">
          Enquire
          <BtnArrow />
        </button>
      </form>
      <p className="mt-3 flex items-center justify-center gap-2 px-4 text-center text-sm text-muted">
        <Icon name="calendar" className="size-4 max-sm:hidden" /> We check availability by hand and reply with the exact rate.
      </p>
    </div>
  );
}
