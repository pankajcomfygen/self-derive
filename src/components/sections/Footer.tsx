import Image from "next/image";
import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { BtnArrow, Headline } from "@/components/SectionHead";
import { mailHref, site, telHref, waHref } from "@/lib/site";

function LinkList({ title, links, external = false }: { title: string; links: { label: string; href: string }[]; external?: boolean }) {
  return (
    <div>
      <h3 className="text-xs font-bold tracking-[0.18em] text-white/45 uppercase">{title}</h3>
      <ul className="mt-5 space-y-0.5">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex min-h-9 items-center text-[15px] text-white/75 transition hover:translate-x-0.5 hover:text-gold-300"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { footer, brand } = site;
  const cta = site.ui.footerCta;
  return (
    <footer className="pt-3 pb-24 lg:pb-3">
      <div className="panel relative isolate overflow-hidden bg-navy-950 text-white">
        <span aria-hidden="true" className="absolute -top-40 left-1/3 -z-10 size-[34rem] rounded-full bg-navy-600/30 blur-3xl" />
        <div className="container-x pt-16 sm:pt-20 lg:pt-24">
          {/* Closing call to action */}
          <div className="flex flex-col gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between lg:pb-20">
            <p className="max-w-3xl font-display text-5xl leading-[0.95] font-semibold tracking-[-0.04em] text-balance sm:text-7xl lg:text-[5.5rem]">
              <Headline text={cta.title} accent={cta.accent} accentClassName="text-gold-400" />
            </p>
            <div className="lg:max-w-sm">
              <p className="text-lg leading-relaxed text-white/70">{cta.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <BookButton className="btn-gold">
                  {site.navCta}
                  <BtnArrow />
                </BookButton>
                <a href={telHref} className="btn-ghost-light">
                  <Icon name="phone" className="size-4" /> {brand.phoneShort}
                </a>
              </div>
            </div>
          </div>

          {/* Columns */}
          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr_1.2fr] lg:py-16">
            <div className="sm:col-span-2 lg:col-span-1">
              <Image src={brand.logoLight} alt={`${brand.name} logo`} width={400} height={200} className="h-16 w-auto" />
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/65">{footer.about}</p>
              <ul className="mt-6 flex gap-2">
                {brand.socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${brand.name} on ${s.name}`} className="icon-btn bg-white/[0.07] ring-1 ring-white/10 hover:bg-gold-500 hover:text-navy-950 hover:ring-gold-500">
                      <Icon name={s.icon} className="size-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <LinkList title={site.ui.footerHeadings.quick} links={footer.quickLinks} />
            <LinkList title={site.ui.footerHeadings.fleets} links={footer.fleets} external />
            <LinkList title={site.ui.footerHeadings.more} links={footer.moreFleets} external />
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-xs font-bold tracking-[0.18em] text-white/45 uppercase">{site.ui.footerHeadings.contact}</h3>
              <ul className="mt-5 space-y-4 text-[15px] text-white/75">
                <li className="flex gap-3">
                  <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-gold-400" />
                  <address className="leading-relaxed not-italic">{brand.address}</address>
                </li>
                <li>
                  <a href={telHref} className="flex min-h-9 items-center gap-3 transition hover:text-gold-300">
                    <Icon name="phone" className="size-5 shrink-0 text-gold-400" /> {brand.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={waHref(site.ui.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="flex min-h-9 items-center gap-3 transition hover:text-gold-300">
                    <Icon name="whatsapp" className="size-5 shrink-0 text-gold-400" /> WhatsApp {brand.phoneShort}
                  </a>
                </li>
                <li>
                  <a href={mailHref} className="flex min-h-9 items-center gap-3 break-all transition hover:text-gold-300">
                    <Icon name="mail" className="size-5 shrink-0 text-gold-400" /> {brand.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
            <p>{footer.copyright}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {footer.policies.map((p) => (
                <li key={p.label}>
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center transition hover:text-gold-300">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden="true"
          className="pointer-events-none -mb-[0.18em] bg-gradient-to-b from-white/[0.13] to-white/0 bg-clip-text text-center font-display text-[min(17vw,20.5rem)] leading-[0.9] font-semibold tracking-[-0.05em] whitespace-nowrap text-transparent select-none"
        >
          {brand.name}
        </p>
      </div>
    </footer>
  );
}
