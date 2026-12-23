import Image from "next/image";
import { BookButton, FilterButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { BtnArrow, Headline } from "@/components/SectionHead";
import { site, telHref } from "@/lib/site";

/** Dark "Drive Your Way, Your Freedom." band with category shortcuts as an editorial list. */
export function Promo() {
  const { promo } = site;
  return (
    <section aria-labelledby="promo-title" className="py-3">
      <div className="panel relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-28 lg:py-32">
        <Image src="/images/hero/hero-3.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-[70%_50%] opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-950/40" />
        <div className="container-x grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
          <Reveal>
            <p className="eyebrow-dark">{promo.eyebrow}</p>
            <h2 id="promo-title" className="mt-6 font-display text-5xl leading-[0.95] font-semibold tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]">
              {promo.title}
              <br />
              <span className="accent text-gold-400">{promo.highlight}</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{promo.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <BookButton className="btn-gold">
                {site.hero.primaryCta}
                <BtnArrow />
              </BookButton>
              <a href={telHref} className="btn-ghost-light">
                <Icon name="phone" className="size-4" /> Call {site.brand.phoneShort}
              </a>
            </div>
          </Reveal>
          <ul className="border-b border-white/15">
            {promo.categories.map((c, i) => (
              <li key={c.name} className="border-t border-white/15">
                <Reveal delay={i * 90}>
                  <FilterButton filter={c.filter} label={`${site.ui.viewCars}: ${c.name}`} className="group flex w-full items-center gap-5 py-6 text-left sm:gap-8 sm:py-7">
                    <span className="w-6 text-xs font-semibold text-white/45 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-2xl leading-tight font-semibold tracking-[-0.03em] transition duration-500 ease-snappy group-hover:translate-x-2 group-hover:text-gold-300 sm:text-[2.25rem]">
                        {c.name}
                      </span>
                      <span className="mt-1 block text-sm text-white/60 transition duration-500 ease-snappy group-hover:translate-x-2">{c.cars}</span>
                    </span>
                    <span className="icon-btn size-12 ring-1 ring-white/20 group-hover:-rotate-45 group-hover:bg-gold-500 group-hover:text-navy-950 group-hover:ring-gold-500">
                      <Icon name="arrow" className="size-5" />
                    </span>
                  </FilterButton>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** "Why Choose King Self Drive?" — bento grid: a dark headline tile with stats plus four feature tiles. */
export function Features() {
  const { features, about } = site;
  const stats = [...about.stats, ...site.ui.featureStats];
  return (
    <section id="why" aria-labelledby="why-title" className="section-y">
      <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal className="sm:col-span-2 lg:row-span-2">
          <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-white sm:p-10 lg:p-12">
            <span aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-navy-600/40 blur-3xl" />
            <p className="eyebrow-dark">{features.eyebrow}</p>
            <h2 id="why-title" className="h2 mt-5 text-white">
              <Headline text={features.title} accent={features.accent} accentClassName="text-gold-400" />
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-white/70 sm:text-lg">{features.text}</p>
            <dl className="mt-auto grid grid-cols-2 gap-x-6 gap-y-8 pt-14">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse border-t border-white/15 pt-5">
                  <dt className="mt-1 text-sm text-white/60">{s.label}</dt>
                  <dd className="font-display text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        {features.items.map((f, i) => (
          <Reveal key={f.title} delay={(i % 2) * 90} className="h-full">
            <div className="group flex h-full flex-col rounded-[2rem] bg-white p-7 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-paper text-navy-950 transition duration-300 group-hover:bg-gold-500">
                  <Icon name={f.icon} className="size-6" />
                </span>
                <span className="font-display text-sm font-semibold text-muted tabular-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-10 font-display text-xl leading-tight font-semibold tracking-[-0.025em] text-navy-950 sm:text-2xl">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{f.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
