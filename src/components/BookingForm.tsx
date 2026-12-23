"use client";

import { useId, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { useToday } from "@/lib/hooks";
import { bookingMessage, site, telHref, waHref } from "@/lib/site";

type Errors = Partial<Record<"name" | "phone" | "car" | "pickup" | "return" | "location", string>>;

const PHONE_RE = /^[+]?[0-9\s-]{10,15}$/;

/** Full booking form (booking section + modal). Sends the enquiry to WhatsApp. */
export function BookingForm({ defaultCar = "", compact = false }: { defaultCar?: string; compact?: boolean }) {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const minDate = useToday();

  const id = (name: string) => `${uid}-${name}`;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const next: Errors = {};
    if (!data.name || data.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!PHONE_RE.test((data.phone ?? "").trim())) next.phone = "Enter a valid 10 digit mobile number.";
    if (!data.car) next.car = "Please select a car.";
    if (!data.pickup) next.pickup = "Choose a pickup date.";
    else if (minDate && data.pickup < minDate) next.pickup = "Pickup date can't be in the past.";
    if (!data.return) next.return = "Choose a return date.";
    else if (data.pickup && data.return < data.pickup) next.return = "Return date must be after pickup.";
    if (!data.location || data.location.trim().length < 2) next.location = "Tell us where to hand over the car.";
    setErrors(next);
    if (Object.keys(next).length) {
      // aria-invalid isn't in the DOM until React re-renders, so focus the first failing field by name.
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    window.open(waHref(bookingMessage(data)), "_blank", "noopener");
    setTimeout(() => {
      setStatus("sent");
      form.reset();
    }, 400);
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="mt-1.5 text-sm font-medium text-red-600">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? id(`${k}-err`) : undefined,
  });

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center" role="status">
        <span className="grid size-16 place-items-center rounded-full bg-wa/15 text-wa-dark">
          <Icon name="check" className="size-8" strokeWidth={2.4} />
        </span>
        <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-navy-950">{site.ui.formSuccess.title}</h3>
        <p className="max-w-sm text-muted">{site.ui.formSuccess.text}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={telHref} className="btn-navy">
            <Icon name="phone" /> Call {site.brand.phoneShort}
          </a>
          <button type="button" className="btn-outline" onClick={() => setStatus("idle")}>
            {site.ui.formSuccess.again}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-1">
        <label htmlFor={id("name")} className="field-label">
          Full Name <span className="text-red-600">*</span>
        </label>
        <input id={id("name")} name="name" autoComplete="name" placeholder="Your name" className="field" {...a11y("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor={id("phone")} className="field-label">
          Phone Number <span className="text-red-600">*</span>
        </label>
        <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10 digit mobile number" className="field" {...a11y("phone")} />
        {err("phone")}
      </div>
      {!compact && (
        <div>
          <label htmlFor={id("email")} className="field-label">
            Email Address
          </label>
          <input id={id("email")} name="email" type="email" autoComplete="email" placeholder="you@example.com" className="field" />
        </div>
      )}
      <div className={compact ? "sm:col-span-2" : ""}>
        <label htmlFor={id("car")} className="field-label">
          Select Fleet <span className="text-red-600">*</span>
        </label>
        <select id={id("car")} name="car" defaultValue={defaultCar} className="field-select" {...a11y("car")}>
          <option value="" disabled>
            Select a vehicle
          </option>
          {site.fleet.bookingOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {err("car")}
      </div>
      <div>
        <label htmlFor={id("pickup")} className="field-label">
          Pickup Date <span className="text-red-600">*</span>
        </label>
        <input id={id("pickup")} name="pickup" type="date" min={minDate} className="field" {...a11y("pickup")} />
        {err("pickup")}
      </div>
      <div>
        <label htmlFor={id("return")} className="field-label">
          Return Date <span className="text-red-600">*</span>
        </label>
        <input id={id("return")} name="return" type="date" min={minDate} className="field" {...a11y("return")} />
        {err("return")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id("location")} className="field-label">
          Pickup Location <span className="text-red-600">*</span>
        </label>
        <input id={id("location")} name="location" autoComplete="address-level2" placeholder="City / address, e.g. Mansarovar or Jaipur Airport" className="field" {...a11y("location")} />
        {err("location")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id("message")} className="field-label">
          Message
        </label>
        <textarea id={id("message")} name="message" rows={compact ? 2 : 3} placeholder="Any special requirement…" className="field py-3" />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-sm text-muted">
          <Icon name="shield" className="size-4 text-wa-dark" /> {site.ui.formNote}
        </p>
        <button type="submit" className="btn-gold w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? "Opening WhatsApp…" : site.booking.button}
          <BtnArrow />
        </button>
      </div>
    </form>
  );
}
