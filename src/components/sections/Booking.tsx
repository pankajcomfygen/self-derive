import { BookingForm } from "@/components/BookingForm";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { Headline } from "@/components/SectionHead";
import { mailHref, site, telHref, waHref } from "@/lib/site";

export function Booking() {
  const { booking, brand } = site;
  const contacts = [
    { icon: "phone", label: "Call us", value: brand.phoneDisplay, href: telHref },
    { icon: "whatsapp", label: "WhatsApp", value: "Chat with our team", href: waHref(site.ui.whatsappGreeting), external: true },
    { icon: "mail", label: "Email", value: brand.email, href: mailHref },
  ];
  return (
    <section id="booking" aria-labelledby="booking-title" className="py-3">
      <div className="panel relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-28 lg:py-32">
        <span aria-hidden="true" className="absolute -top-48 -left-40 -z-10 size-[36rem] rounded-full bg-navy-600/35 blur-3xl" />
        <span aria-hidden="true" className="absolute -right-24 -bottom-56 -z-10 size-[30rem] rounded-full bg-navy-600/40 blur-3xl" />
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow-dark">{booking.eyebrow}</p>
            <h2 id="booking-title" className="h2 mt-5 text-white lg:text-7xl">
              <Headline text={booking.title} accent={booking.accent} accentClassName="text-gold-400" />
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">{booking.text}</p>

            <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-9">
              {booking.stats.map((s) => (
                <li key={s.title} className="border-t border-white/15 pt-5">
                  <p className="font-display text-4xl font-semibold tracking-[-0.035em] text-gold-400">{s.value}</p>
                  <p className="mt-2 font-semibold">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">{s.text}</p>
                </li>
              ))}
            </ul>

            <ul className="mt-12 divide-y divide-white/10 overflow-hidden rounded-[1.5rem] bg-white/[0.04] ring-1 ring-white/10">
              {contacts.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex min-h-16 items-center gap-4 px-4 py-3 transition hover:bg-white/[0.05]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-500 text-navy-950">
                      <Icon name={c.icon} className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-white/60">{c.label}</span>
                      <span className="block truncate font-semibold">{c.value}</span>
                    </span>
                    <Icon name="arrowUpRight" className="ml-auto size-5 text-white/35 transition group-hover:text-gold-400" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[2rem] bg-white p-6 text-ink shadow-lift sm:p-9">
              <h3 className="font-display text-2xl leading-tight font-semibold tracking-[-0.025em] text-navy-950 sm:text-[2rem]">{booking.formTitle}</h3>
              <p className="mt-2 mb-8 text-muted">{booking.formText}</p>
              <BookingForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
