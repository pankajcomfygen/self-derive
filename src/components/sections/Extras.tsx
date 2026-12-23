import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { BtnArrow, Headline, SectionHead } from "@/components/SectionHead";
import { site, telHref, waHref } from "@/lib/site";

export function Blogs() {
  const { blogs } = site;
  return (
    <section id="blogs" aria-labelledby="blogs-title" className="section-y">
      <div className="container-x">
        <SectionHead
          id="blogs-title"
          eyebrow={blogs.eyebrow}
          title={blogs.title}
          accent={blogs.accent}
          text={blogs.text}
          aside={
            <a href={blogs.allHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
              {site.ui.blogsAll}
              <BtnArrow />
            </a>
          }
        />
        <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {blogs.posts.map((p, i) => (
            <li key={p.href}>
              <Reveal delay={i * 100} className="h-full">
                <article className="group relative flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sand">
                    <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw" className="object-cover transition-transform duration-700 ease-snappy group-hover:scale-105" />
                  </div>
                  <p className="mt-6 flex items-center gap-2 text-sm text-muted">
                    <Icon name="calendar" className="size-4 text-gold-700" />
                    <time>{p.date}</time>
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-balance text-navy-950">
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-snappy after:absolute after:inset-0 group-hover:bg-[length:100%_1.5px]"
                    >
                      {p.title}
                    </a>
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{p.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-2.5 text-sm font-semibold text-navy-950">
                    {site.ui.readMore}
                    <span className="grid size-8 place-items-center rounded-full bg-white ring-1 ring-line transition duration-300 group-hover:-rotate-45 group-hover:bg-navy-950 group-hover:text-white group-hover:ring-navy-950">
                      <Icon name="arrow" className="size-4" />
                    </span>
                  </span>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Slim logo strip shown right under the hero. */
export function Brands() {
  const { brands } = site;
  const loop = [...brands.items, ...brands.items];
  return (
    <section aria-labelledby="brands-title" className="pt-16 sm:pt-20">
      <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-14">
        <div className="lg:w-72 lg:shrink-0">
          <p className="eyebrow">{brands.eyebrow}</p>
          <h2 id="brands-title" className="mt-3 font-display text-2xl leading-tight font-semibold tracking-[-0.025em] text-navy-950">
            <Headline text={brands.title} accent={brands.accent} />
          </h2>
          <p className="mt-1 text-sm text-muted">{brands.text}</p>
        </div>
        <div className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          {/* Spacing lives on each item (not `gap`) so the -50% loop lands exactly on the copy. */}
          <ul className="flex w-max animate-marquee items-center [animation-duration:35s] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
            {loop.map((b, i) => (
              <li key={`${b.name}-${i}`} aria-hidden={i >= brands.items.length} className="shrink-0 pr-12 sm:pr-16">
                <Image
                  src={b.logo}
                  alt={i < brands.items.length ? `${b.name} cars on self drive rent` : ""}
                  width={160}
                  height={80}
                  className="h-11 w-auto object-contain opacity-60 mix-blend-multiply grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { faq, brand } = site;
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="faq-title" className="h2 mt-5">
            <Headline text={faq.title} accent={faq.accent} />
          </h2>
          <div className="relative isolate mt-10 overflow-hidden rounded-[2rem] bg-navy-950 p-7 text-white sm:p-8">
            <span aria-hidden="true" className="absolute -top-20 -right-20 -z-10 size-56 rounded-full bg-navy-600/40 blur-3xl" />
            <span className="grid size-12 place-items-center rounded-2xl bg-gold-500 text-navy-950">
              <Icon name="phone" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.025em]">{site.ui.faqHelp.title}</h3>
            <p className="mt-2 leading-relaxed text-white/70">{site.ui.faqHelp.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={telHref} className="btn-gold">
                <Icon name="phone" className="size-4" /> {brand.phoneShort}
              </a>
              <a href={waHref(site.ui.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                <Icon name="whatsapp" className="size-[18px] text-wa" /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
        <div className="border-t border-line">
          {faq.items.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="group border-b border-line">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                <span className="flex gap-5">
                  <span className="w-5 shrink-0 pt-1 text-xs font-bold text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-lg leading-snug font-semibold tracking-[-0.02em] text-navy-950 sm:text-xl">{f.q}</span>
                </span>
                <span className="icon-btn size-10 bg-white text-navy-950 ring-1 ring-line group-open:rotate-45 group-open:bg-navy-950 group-open:text-white group-open:ring-navy-950">
                  <Icon name="plus" className="size-4" strokeWidth={2.2} />
                </span>
              </summary>
              <p className="pr-4 pb-7 pl-10 leading-relaxed text-muted sm:pr-16">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
