import { BookingForm } from "@/components/BookingForm";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import type { Enquiry } from "@/lib/enquiry";
import { addressLine, brand, directionsHref, mailHref, mapEmbedSrc, telHref, waHref } from "@/lib/site";

const CONTACTS = [
  { icon: "phone", label: "Call", value: brand.phoneDisplay, href: telHref },
  { icon: "whatsapp", label: "WhatsApp", value: brand.phoneDisplay, href: waHref() },
  { icon: "mail", label: "Email", value: brand.email, href: mailHref },
];

/** Enquiry form with direct contact details beside it. */
export function Booking({ title = "Tell us about your trip", text = "Send your dates and we will come back with a car, a rate and a handover plan.", prefill }: { title?: string; text?: string; prefill?: Partial<Enquiry> }) {
  return (
    <section id="booking" aria-labelledby="booking-title" className="py-3">
      <div className="panel relative overflow-hidden bg-navy-950 section-y text-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal className="min-w-0">
            <h2 id="booking-title" className="h2 text-white">{title}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">{text}</p>
            <ul className="mt-10 border-t border-white/15">
              {CONTACTS.map((c) => (
                <li key={c.label} className="border-b border-white/15">
                  <a href={c.href} {...(c.icon === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex min-h-18 items-center gap-4 py-3">
                    <Icon name={c.icon} className="size-6 text-flame-400" />
                    <span className="min-w-0">
                      <span className="block text-sm text-white/70">{c.label}</span>
                      <span className="block truncate text-lg font-semibold">{c.value}</span>
                    </span>
                    <Icon name="arrow" className="ml-auto size-5 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-flame-400" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-white/80">
              {brand.hours.days}, {brand.hours.time}. {brand.hours.note}
            </p>
          </Reveal>
          <Reveal delay={120} variant="side" className="min-w-0">
            <div className="relative rounded-[1.75rem] bg-white p-5 text-ink shadow-lift sm:p-8">
              <BookingForm prefill={prefill} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Interactive map of the office, with directions and travel context. */
export function OfficeMap() {
  return (
    <section aria-labelledby="map-title" className="section-y">
      <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:items-stretch lg:gap-16">
        <Reveal>
          <h2 id="map-title" className="h2 lg:text-5xl">Find us at Nepali Farm</h2>
          <address className="mt-5 text-lg leading-relaxed text-navy-900 not-italic">{addressLine}</address>
          <p className="mt-4 leading-relaxed text-muted">We are on Haridwar Road between Rishikesh and Haridwar, south of Dehradun Airport. This is our office, not an airport counter, so please agree a meeting point before you travel.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn-flame">
              <Icon name="route" /> Get directions
            </a>
            <a href={brand.profileUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Open in Google Maps
            </a>
          </div>
        </Reveal>
        <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] bg-sand ring-1 ring-line lg:min-h-[28rem]">
          <iframe src={mapEmbedSrc} title="Map showing our office at Nepali Farm, Rishikesh" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
