import Image from "next/image";
import Link from "next/link";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { BtnArrow } from "@/components/SectionHead";
import { cars } from "@/data/cars";
import { addressLine, brand, directionsHref, mailHref, telHref, waHref } from "@/lib/site";

const RENTALS = [
  { label: "Car rental near Dehradun Airport", href: "/dehradun-airport-car-rental" },
  { label: "Self drive cars in Rishikesh", href: "/self-drive-car-rental-rishikesh" },
  { label: "Self drive cars in Dehradun", href: "/self-drive-car-rental-dehradun" },
  { label: "Airport pickup and drop", href: "/airport-pickup-and-drop" },
];
const COMPANY = [
  { label: "All rental cars", href: "/our-cars" },
  { label: "About us", href: "/about-us" },
  { label: "Travel blog", href: "/blogs" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact us", href: "/contact-us" },
];
const YEAR = 2026;

function LinkList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <ul className="mt-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-10 items-center text-[15px] text-white/80 underline-offset-4 transition hover:text-white hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="pt-3 pb-24 lg:pb-3">
      <div className="panel overflow-hidden bg-navy-950 text-white">
        <div className="container-x pt-16 sm:pt-20">
          <div className="flex flex-col gap-8 border-b border-white/15 pb-14 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-3xl font-display text-5xl leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-7xl">
              The hills are closer <span className="accent text-flame-400">than you think.</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <BookButton className="btn-flame">
                Book Now
                <BtnArrow />
              </BookButton>
              <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                <Icon name="whatsapp" className="size-[18px] text-wa" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.1fr_0.8fr_0.9fr]">
            <div>
              {/* The logo has dark lettering, so it sits on white here instead of being recoloured. */}
              <Link href="/" aria-label={`${brand.name}, home`} className="inline-block rounded-2xl bg-white px-4 py-3">
                <Image src={brand.logo.src} alt={brand.logo.alt} width={brand.logo.width} height={brand.logo.height} sizes="200px" className="h-14 w-auto object-contain" />
              </Link>
              <ul className="mt-6 space-y-2 text-[15px] text-white/85">
                <li>
                  <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="flex gap-3 py-1 hover:text-white">
                    <Icon name="pin" className="mt-0.5 size-5 text-flame-400" />
                    <address className="max-w-xs leading-relaxed not-italic">{addressLine}</address>
                  </a>
                </li>
                <li>
                  <a href={telHref} className="flex min-h-10 items-center gap-3 hover:text-white">
                    <Icon name="phone" className="size-5 text-flame-400" /> {brand.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={mailHref} className="flex min-h-10 items-center gap-3 break-all hover:text-white">
                    <Icon name="mail" className="size-5 text-flame-400" /> {brand.email}
                  </a>
                </li>
                <li className="flex gap-3 py-1">
                  <Icon name="clock" className="mt-0.5 size-5 text-flame-400" />
                  <span>
                    {brand.hours.days}
                    <br />
                    {brand.hours.time}
                  </span>
                </li>
              </ul>
              <ul className="mt-5 flex gap-2">
                {brand.socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${brand.operator} on ${s.name}`} className="icon-btn bg-white/10 hover:bg-flame-500 hover:text-navy-950">
                      <Icon name={s.icon} className="size-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <LinkList title="Car rental" links={RENTALS} />
            <LinkList title="Explore" links={COMPANY} />
            <LinkList title="Popular cars" links={cars.slice(0, 6).map((c) => ({ label: c.name, href: `/cars/${c.slug}` }))} />
          </div>

          <div className="flex flex-col gap-3 border-t border-white/15 py-6 text-sm text-white/75 md:flex-row md:items-center md:justify-between">
            <p>
              © {YEAR} {brand.name}. Operated by {brand.operator}.
            </p>
            <ul className="flex flex-wrap gap-x-5">
              {brand.policies.map((p) => (
                <li key={p.label}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center hover:text-white">
                    {p.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/image-credits" className="inline-flex min-h-10 items-center hover:text-white">
                  Image Credits
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
