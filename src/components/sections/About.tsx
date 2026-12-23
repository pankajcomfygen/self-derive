import Image from "next/image";
import { BookButton, FilterButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { BtnArrow, SectionHead } from "@/components/SectionHead";
import { site, telHref } from "@/lib/site";

export function About() {
  const { about } = site;
  return (
    <section id="about" className="section-y">
      <div className="container-x">
        <SectionHead eyebrow={about.eyebrow} title={about.title} accent={about.accent} titleClassName="lg:text-[4.25rem]" wide />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
              <Image src={about.image} alt={about.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute bottom-4 left-4 flex rounded-[1.25rem] bg-white/90 p-1.5 shadow-lift ring-1 ring-navy-950/5 backdrop-blur-md sm:bottom-6 sm:left-6">
              {about.stats.map((s, i) => (
                <div key={s.label} className={`px-4 py-2.5 sm:px-5 sm:py-3 ${i > 0 ? "border-l border-line" : ""}`}>
                  <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-navy-950 sm:text-4xl">{s.value}</p>
                  <p className="text-xs font-medium text-muted sm:text-sm">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-3 rounded-full bg-navy-950/80 py-1.5 pr-4 pl-1.5 text-white ring-1 ring-white/10 backdrop-blur-md sm:top-6 sm:right-6">
              <span className="grid size-9 place-items-center rounded-full bg-gold-500 text-navy-950">
                <Icon name="key" className="size-[18px]" />
              </span>
              <span className="leading-tight">
                <strong className="block text-sm">{site.ui.aboutBadge.title}</strong>
                <span className="text-xs text-white/70">{site.ui.aboutBadge.text}</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="font-display text-2xl leading-tight font-semibold tracking-[-0.025em] text-navy-950 sm:text-[2rem]">{about.subtitle}</p>
            <p className="lead mt-4">{about.text}</p>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {about.points.map((p, i) => (
                <li key={p} className="flex gap-3 border-t border-line py-4 text-[15px] leading-snug font-medium text-navy-950">
                  <span className="pt-0.5 text-xs font-bold text-gold-700 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <BookButton className="btn-gold">
                {site.hero.primaryCta}
                <BtnArrow />
              </BookButton>
              <a href={telHref} className="group inline-flex min-h-12 items-center gap-3 font-semibold text-navy-950">
                <span className="icon-btn size-12 bg-white text-navy-950 ring-1 ring-line group-hover:bg-navy-950 group-hover:text-white">
                  <Icon name="phone" />
                </span>
                <span className="leading-tight">
                  <small className="block text-xs font-medium text-muted">{site.ui.aboutCallLabel}</small>
                  {site.brand.phoneDisplay}
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Categories() {
  const { categories } = site;
  return (
    <section aria-labelledby="categories-title" className="pb-20 sm:pb-28 lg:pb-32">
      <div className="container-x">
        <SectionHead id="categories-title" eyebrow={categories.eyebrow} title={categories.title} accent={categories.accent} text={categories.text} />
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-4">
          {categories.items.map((c, i) => {
            const inner = (
              <>
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand sm:rounded-[1.375rem]">
                  <Image src={c.image} alt={c.alt} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover transition-transform duration-700 ease-snappy group-hover:scale-105" />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-navy-950 tabular-nums backdrop-blur sm:top-3 sm:left-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="flex items-center justify-between gap-3 px-2 pt-3.5 pb-2 text-left sm:px-3 sm:pt-4 sm:pb-3">
                  <span className="min-w-0">
                    <span className="block font-display text-xl leading-none font-semibold tracking-[-0.03em] text-navy-950 sm:text-2xl">{c.name}</span>
                    <span className="mt-1.5 block text-[13px] text-muted sm:text-sm">
                      From <strong className="font-semibold text-navy-950">{c.price}</strong>/day
                    </span>
                  </span>
                  <span className="icon-btn hidden bg-paper text-navy-950 group-hover:rotate-45 group-hover:bg-gold-500 sm:grid">
                    <Icon name="arrowUpRight" className="size-4" />
                  </span>
                </span>
              </>
            );
            const cls = "group block w-full rounded-[1.5rem] bg-white p-1.5 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:rounded-[1.75rem] sm:p-2";
            return (
              <li key={c.name}>
                <Reveal delay={i * 80}>
                  {c.filter ? (
                    <FilterButton filter={c.filter} className={cls} label={`Show ${c.name} cars from ${c.price} per day`}>
                      {inner}
                    </FilterButton>
                  ) : (
                    <BookButton car={c.bookCar ?? undefined} className={cls} label={`Book an ${c.name} from ${c.price} per day`}>
                      {inner}
                    </BookButton>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
