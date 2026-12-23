"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { cars, HELP_ME_CHOOSE } from "@/data/cars";
import { track } from "@/lib/analytics";
import { enquiryMessage, FIELDS, readEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors, type Field } from "@/lib/enquiry";
import { useToday } from "@/lib/hooks";
import { brand, enquiryApiEnabled, LOCATION_SUGGESTIONS, telHref, waHref } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "whatsapp" | "error";
type InputProps = { type?: string; placeholder?: string; autoComplete?: string; inputMode?: "tel" | "email"; min?: string; list?: string };

/**
 * Booking enquiry form. It can always hand the enquiry to WhatsApp. When the enquiry API is enabled
 * it can also send it directly. Neither path claims that a booking is confirmed.
 */
export function BookingForm({ prefill = {} }: { prefill?: Partial<Enquiry> }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [waLink, setWaLink] = useState("");
  const [pickupDate, setPickupDate] = useState(prefill.pickupDate ?? "");
  const today = useToday();

  /** Returns the enquiry if it is valid. Otherwise shows the errors and focuses the first one. */
  function collect() {
    const form = formRef.current;
    if (!form) return null;
    const enquiry = readEnquiry(Object.fromEntries(new FormData(form)));
    const found = validateEnquiry(enquiry);
    setErrors(found);
    const first = (Object.keys(FIELDS) as Field[]).find((k) => found[k]);
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return null;
    }
    return enquiry;
  }

  function sendOnWhatsApp() {
    const enquiry = collect();
    if (!enquiry) return;
    const link = waHref(enquiryMessage(enquiry));
    setWaLink(link);
    window.open(link, "_blank", "noopener");
    track("enquiry_whatsapp_opened", { car: enquiry.car });
    setStatus("whatsapp");
  }

  async function sendDirect() {
    const enquiry = collect();
    if (!enquiry) return;
    setWaLink(waHref(enquiryMessage(enquiry)));
    setStatus("sending");
    try {
      const website = new FormData(formRef.current!).get("website");
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...enquiry, website }), signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(String(res.status));
      track("enquiry_success", { car: enquiry.car });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (enquiryApiEnabled) void sendDirect();
    else sendOnWhatsApp();
  }

  const id = (name: string) => `${uid}-${name}`;
  const aria = (k: Field) => ({ id: id(k), name: k, "aria-invalid": errors[k] ? (true as const) : undefined, "aria-describedby": errors[k] ? id(`${k}-err`) : undefined });

  const row = (k: Field, required: boolean, control: ReactNode, className = "") => (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id(k)} className="field-label">
        {FIELDS[k].label} {required ? <span className="text-red-700" aria-hidden="true">*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {control}
      {errors[k] && (
        <p id={id(`${k}-err`)} className="mt-1.5 text-sm font-medium text-red-700">
          {errors[k]}
        </p>
      )}
    </div>
  );
  const input = (k: Field, props: InputProps, required = true, className = "") => row(k, required, <input {...aria(k)} required={required} defaultValue={prefill[k]} maxLength={props.type === "date" || props.type === "time" ? undefined : FIELDS[k].max} className={props.type === "date" || props.type === "time" ? "field px-3" : "field"} {...props} />, className);

  // The form stays mounted (hidden) behind the result, so "Edit details" brings back what was typed.
  const done = status === "sent" || status === "whatsapp";
  return (
    <>
      {done && (
        <div className="flex flex-col items-center gap-4 py-10 text-center" role="status">
          <span className="grid size-16 animate-[modal-in_.5s_var(--ease-snappy)] place-items-center rounded-full bg-wa/15 text-wa-dark">
            <Icon name={status === "sent" ? "check" : "whatsapp"} className="size-8" strokeWidth={2.4} />
          </span>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-navy-950">{status === "sent" ? "Enquiry received" : "One more step: press send in WhatsApp"}</h3>
          <p className="max-w-sm text-muted">
            {status === "sent"
              ? "We will check the car for your dates and contact you. Your booking is not confirmed until we tell you so."
              : "Your details are in the message. Once you send it, we will reply about availability, the rate and the deposit."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {status === "whatsapp" && (
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <Icon name="whatsapp" /> Open WhatsApp again
              </a>
            )}
            <a href={telHref} className="btn-navy">
              <Icon name="phone" /> Call us
            </a>
            <button type="button" className="btn-outline" onClick={() => setStatus("idle")}>
              Edit details
            </button>
          </div>
        </div>
      )}

      <form ref={formRef} noValidate onSubmit={onSubmit} hidden={done} className="space-y-7">
        <datalist id={id("places")}>
          {LOCATION_SUGGESTIONS.map((l) => (
            <option key={l} value={l} />
          ))}
        </datalist>
        <fieldset className="grid min-w-0 gap-4 sm:grid-cols-2">
          <legend className="mb-3 font-display text-lg font-semibold text-navy-950">Your trip</legend>
          {input("pickupLocation", { placeholder: "e.g. Dehradun Airport", list: id("places") })}
          {input("dropLocation", { placeholder: "Where you will return it", list: id("places") })}
          <div className="grid min-w-0 gap-3 min-[360px]:grid-cols-[1.25fr_1fr]">
            {row("pickupDate", true, <input {...aria("pickupDate")} type="date" required min={today} value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className="field px-3" />)}
            {input("pickupTime", { type: "time" })}
          </div>
          <div className="grid min-w-0 gap-3 min-[360px]:grid-cols-[1.25fr_1fr]">
            {input("returnDate", { type: "date", min: pickupDate || today })}
            {input("returnTime", { type: "time" })}
          </div>
          {row(
            "car",
            true,
            <select {...aria("car")} required defaultValue={prefill.car ?? ""} className="field-select">
              <option value="" disabled>
                Select a car
              </option>
              <option>{HELP_ME_CHOOSE}</option>
              {cars.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name} ({c.seats} seats)
                </option>
              ))}
            </select>,
            "sm:col-span-2",
          )}
        </fieldset>
        <fieldset className="grid min-w-0 gap-4 sm:grid-cols-2">
          <legend className="mb-3 font-display text-lg font-semibold text-navy-950">Your details</legend>
          {input("name", { autoComplete: "name", placeholder: "Full name" })}
          {input("phone", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "10 digit mobile number" })}
          {input("email", { type: "email", inputMode: "email", autoComplete: "email", placeholder: "you@example.com" }, false, "sm:col-span-2")}
          {row("message", false, <textarea {...aria("message")} rows={2} maxLength={FIELDS.message.max} defaultValue={prefill.message} placeholder="Flight number, route, child seat…" className="field py-3" />, "sm:col-span-2")}
        </fieldset>
        {/* Honeypot for bots; people never see or reach it. */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor={id("website")}>Website</label>
          <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
        </div>

        {status === "error" && (
          <div role="alert" className="rounded-2xl bg-red-50 p-4 text-[15px] text-red-900 ring-1 ring-red-200">
            We could not send your enquiry just now. Your details are still here. Please try again,{" "}
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              send them on WhatsApp
            </a>{" "}
            or call{" "}
            <a href={telHref} className="font-semibold underline">
              {brand.phoneDisplay}
            </a>
            .
          </div>
        )}

        <div>
          <div className="flex flex-col gap-3 sm:flex-row">
            {enquiryApiEnabled && (
              <button type="submit" className="btn-flame flex-1" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send enquiry"}
                <BtnArrow />
              </button>
            )}
            <button type={enquiryApiEnabled ? "button" : "submit"} onClick={enquiryApiEnabled ? sendOnWhatsApp : undefined} className="btn-wa flex-1">
              <Icon name="whatsapp" /> Send enquiry on WhatsApp
            </button>
          </div>
          <p className="mt-4 flex gap-2 text-sm text-muted">
            <Icon name="shield" className="mt-0.5 size-4 text-wa-dark" />
            <span>
              This is an enquiry, not a payment or a confirmed booking. See our{" "}
              <a href={brand.policies[1].href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                privacy policy
              </a>
              .
            </span>
          </p>
        </div>
      </form>
    </>
  );
}
