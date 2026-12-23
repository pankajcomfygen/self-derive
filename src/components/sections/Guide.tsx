import { BookButton } from "@/components/BookButton";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { RichText } from "@/components/RichText";
import { BtnArrow, Headline } from "@/components/SectionHead";
import { site, telHref, waHref } from "@/lib/site";

const g = site.guide;
/** Jump-link sections (everything after the overview), numbered 01, 02… */
const chapters = g.toc.slice(1);
const pad = (n: number) => String(n).padStart(2, "0");

/** "02 · Fleet & Rates" — the chapter number and label for a guide section id. */
function kicker(id: string) {
  const i = chapters.findIndex((t) => t.id === id);
  return i < 0 ? "" : `${pad(i + 1)} · ${chapters[i].label}`;
}

function Kicker({ id, dark = false }: { id: string; dark?: boolean }) {
  const text = kicker(id);
  return text ? <p className={`text-xs font-bold tracking-[0.18em] uppercase ${dark ? "text-gold-400" : "text-gold-700"}`}>{text}</p> : null;
}

function SubHead({ id, title, text }: { id: string; title: string; text?: string }) {
  return (
    <Reveal>
      <div id={id} className="max-w-3xl">
        <Kicker id={id} />
        <h3 className="h3 mt-4 sm:text-4xl">{title}</h3>
        {text && <p className="lead mt-4">{text}</p>}
      </div>
    </Reveal>
  );
}

function Checklist({ items, tone = "gold" }: { items: string[]; tone?: "gold" | "light" }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-relaxed">
          <Icon name="checkCircle" className={`mt-0.5 size-5 shrink-0 ${tone === "gold" ? "text-gold-600" : "text-gold-400"}`} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Guide() {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.brand.address)}`;

  return (
    <section id="guide" aria-labelledby="guide-title" className="section-y">
      <div className="container-x">
        {/* Intro */}
        <div id="guide-overview" className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{g.eyebrow}</p>
            <h2 id="guide-title" className="h2 mt-5 lg:text-[3.5rem]">
              <Headline text={g.title} accent={g.accent} />
            </h2>
            <div className="mt-7 space-y-4 text-[17px] leading-relaxed text-muted">
              {g.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:sticky lg:top-28 lg:self-start">
            <aside className="relative isolate overflow-hidden rounded-[2rem] bg-navy-950 p-7 text-white sm:p-8">
              <span aria-hidden="true" className="absolute -top-20 -right-20 -z-10 size-56 rounded-full bg-navy-600/40 blur-3xl" />
              <h3 className="flex items-center gap-2.5 font-display text-2xl font-semibold tracking-[-0.025em]">
                <Icon name="sparkle" className="size-5 text-gold-400" />
                {g.glance.title}
              </h3>
              <dl className="mt-5 divide-y divide-white/10">
                {g.glance.items.map((it) => (
                  <div key={it.label} className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:justify-between sm:gap-6">
                    <dt className="text-sm text-white/60">{it.label}</dt>
                    <dd className="font-semibold sm:text-right">{it.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <BookButton className="btn-gold">
                  {site.ui.bookNow}
                  <BtnArrow />
                </BookButton>
                <a href={telHref} className="btn-ghost-light">
                  <Icon name="phone" className="size-4" /> Call Us
                </a>
              </div>
            </aside>
          </Reveal>
        </div>

        {/* Jump links */}
        <nav aria-label="Guide sections" className="no-scrollbar -mx-5 mt-16 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {chapters.map((t, i) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-navy-950 ring-1 ring-line transition hover:bg-navy-950 hover:text-white hover:ring-navy-950"
                >
                  <span className="text-xs text-muted tabular-nums transition group-hover:text-gold-400">{pad(i + 1)}</span>
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Why */}
        <div className="mt-24">
          <SubHead id="guide-why" title={g.why.title} text={g.why.text} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.why.items.map((it, i) => (
              <li key={it.title}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <div className="group h-full rounded-[1.75rem] bg-white p-7 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                    <span className="grid size-12 place-items-center rounded-2xl bg-paper text-navy-950 transition duration-300 group-hover:bg-gold-500">
                      <Icon name={it.icon} className="size-6" />
                    </span>
                    <h4 className="mt-8 font-display text-xl leading-tight font-semibold tracking-[-0.02em] text-navy-950">{it.title}</h4>
                    <p className="mt-2 leading-relaxed text-muted">{it.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        {/* Rates */}
        <div className="mt-28">
          <SubHead id="guide-rates" title={g.rates.title} text={g.rates.text} />
          <Reveal className="mt-10">
            {/* Table on tablet+ */}
            <div className="hidden overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line md:block">
              <table className="w-full text-left">
                <caption className="sr-only">Self drive car rental starting rates in Jaipur by category</caption>
                <thead className="border-b border-line text-xs tracking-[0.14em] text-muted uppercase">
                  <tr>
                    {g.rates.columns.map((c) => (
                      <th key={c} scope="col" className="px-6 py-4 font-bold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {g.rates.rows.map((r) => (
                    <tr key={r.category} className="transition-colors hover:bg-paper">
                      <th scope="row" className="px-6 py-5 font-display text-lg font-semibold tracking-[-0.015em] text-navy-950">
                        {r.category}
                      </th>
                      <td className="px-6 py-5 text-muted">{r.cars}</td>
                      <td className="px-6 py-5 font-display text-lg font-semibold whitespace-nowrap text-navy-950">{r.rate}</td>
                      <td className="px-6 py-5 text-muted">{r.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Cards on mobile */}
            <ul className="grid gap-3 md:hidden">
              {g.rates.rows.map((r) => (
                <li key={r.category} className="rounded-[1.5rem] bg-white p-5 ring-1 ring-line">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-display text-lg font-semibold text-navy-950">{r.category}</p>
                    <p className="shrink-0 rounded-full bg-gold-50 px-3 py-1 text-sm font-bold text-gold-700 ring-1 ring-gold-500/20">{r.rate}</p>
                  </div>
                  <p className="mt-2 text-[15px] text-ink/80">{r.cars}</p>
                  <p className="mt-1 text-sm text-muted">Best for: {r.bestFor}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex gap-2 text-sm leading-relaxed text-muted">
              <Icon name="tag" className="mt-0.5 size-4 shrink-0 text-gold-700" />
              <span>
                <RichText parts={g.rates.note} />
              </span>
            </p>
          </Reveal>
        </div>

        {/* Terms */}
        <Reveal className="mt-20">
          <div id="guide-terms" className="rounded-[2rem] bg-gold-50 p-7 ring-1 ring-gold-500/20 sm:p-10 lg:p-12">
            <Kicker id="guide-terms" />
            <h3 className="h3 mt-4">{g.terms.title}</h3>
            <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {g.terms.items.map((t) => (
                <div key={t.label} className="border-t border-gold-500/25 pt-4">
                  <dt className="text-xs font-bold tracking-[0.14em] text-gold-700 uppercase">{t.label}</dt>
                  <dd className="mt-2 leading-relaxed text-ink/85">{t.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* Affordable / Without driver / Luxury */}
        <div id="guide-affordable" className="mt-28">
          <Reveal>
            <Kicker id="guide-affordable" />
          </Reveal>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <Reveal className="h-full">
              <article className="h-full rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-paper text-navy-950">
                  <Icon name="wallet" className="size-6" />
                </span>
                <h3 className="mt-8 font-display text-2xl leading-tight font-semibold tracking-[-0.025em] text-navy-950">{g.affordable.title}</h3>
                <div className="mt-3 space-y-3 leading-relaxed text-muted">
                  {g.affordable.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 border-t border-line pt-6 text-[15px] text-ink/85">
                  <Checklist items={g.affordable.tips} />
                </div>
              </article>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <article className="h-full rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-paper text-navy-950">
                  <Icon name="key" className="size-6" />
                </span>
                <h3 className="mt-8 font-display text-2xl leading-tight font-semibold tracking-[-0.025em] text-navy-950">{g.withoutDriver.title}</h3>
                <div className="mt-3 space-y-3 leading-relaxed text-muted">
                  {g.withoutDriver.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </article>
            </Reveal>
            <Reveal delay={200} className="h-full">
              <article className="relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-navy-950 p-7 text-white sm:p-8">
                <span aria-hidden="true" className="absolute -right-16 -bottom-16 -z-10 size-56 rounded-full bg-navy-600/40 blur-3xl" />
                <span className="grid size-12 place-items-center rounded-2xl bg-gold-500 text-navy-950">
                  <Icon name="star" className="size-6" />
                </span>
                <h3 className="mt-8 font-display text-2xl leading-tight font-semibold tracking-[-0.025em]">{g.luxury.title}</h3>
                <div className="mt-3 space-y-3 leading-relaxed text-white/75">
                  {g.luxury.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <div className="mt-auto pt-7">
                  <BookButton car="Toyota Fortuner" className="btn-gold">
                    {site.ui.luxuryCta}
                    <BtnArrow />
                  </BookButton>
                </div>
              </article>
            </Reveal>
          </div>
        </div>

        {/* How to book */}
        <div className="mt-28">
          <SubHead id="guide-book" title={g.howToBook.title} text={g.howToBook.text} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {g.howToBook.steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 100} className="h-full">
                  <div className="h-full rounded-[1.75rem] bg-white p-7 ring-1 ring-line">
                    <span aria-hidden="true" className="block font-display text-6xl leading-none font-semibold tracking-[-0.04em] text-transparent [-webkit-text-stroke:1.5px_var(--color-gold-600)]">
                      {pad(i + 1)}
                    </span>
                    <h4 className="mt-8 font-display text-xl leading-tight font-semibold tracking-[-0.02em] text-navy-950">{s.title}</h4>
                    <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Documents & checklist */}
        <div id="guide-documents" className="mt-28">
          <Reveal>
            <Kicker id="guide-documents" />
          </Reveal>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Reveal className="h-full">
              <article className="h-full rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-10">
                <h3 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-[-0.025em] text-navy-950 sm:text-[1.75rem]">
                  <span className="grid size-11 place-items-center rounded-xl bg-paper text-navy-950">
                    <Icon name="file" />
                  </span>
                  {g.documents.title}
                </h3>
                <div className="mt-7 text-ink/85">
                  <Checklist items={g.documents.items} />
                </div>
                <p className="mt-7 border-t border-line pt-5 text-sm leading-relaxed text-muted">
                  <RichText parts={g.documents.note} />
                </p>
              </article>
            </Reveal>
            <Reveal delay={120} className="h-full">
              <article className="h-full rounded-[2rem] bg-navy-950 p-7 text-white sm:p-10">
                <h3 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">
                  <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-gold-400">
                    <Icon name="shield" />
                  </span>
                  {g.beforeDrive.title}
                </h3>
                <ol className="mt-7 divide-y divide-white/10 border-y border-white/10">
                  {g.beforeDrive.items.map((t, i) => (
                    <li key={t} className="flex items-start gap-4 py-4">
                      <span className="pt-0.5 font-display text-sm font-semibold text-gold-400 tabular-nums">{pad(i + 1)}</span>
                      <span className="leading-relaxed text-white/85">{t}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          </div>
        </div>

        {/* Near me */}
        <Reveal className="mt-28">
          <div id="guide-near" className="grid gap-8 overflow-hidden rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-12 lg:p-12">
            <div>
              <Kicker id="guide-near" />
              <h3 className="h3 mt-4">{g.nearMe.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{g.nearMe.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Areas we serve">
                {g.nearMe.areas.map((a) => (
                  <li key={a} className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3.5 py-2 text-sm font-semibold text-navy-950 ring-1 ring-line">
                    <Icon name="pin" className="size-3.5 text-gold-600" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.5rem] bg-paper p-6 sm:p-7">
              <p className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
                <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-navy-700" />
                {site.brand.address}
              </p>
              <p className="mt-4 font-semibold text-navy-950">{g.nearMe.cta}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a href={waHref(site.ui.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="btn-wa">
                  <Icon name="whatsapp" className="size-[18px]" /> WhatsApp
                </a>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Icon name="route" className="size-[18px]" /> {site.ui.nearMeDirections}
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Road trips */}
        <div className="mt-28">
          <SubHead id="guide-trips" title={g.roadTrips.title} text={g.roadTrips.text} />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {g.roadTrips.trips.map((t, i) => (
              <li key={t.place}>
                <Reveal delay={(i % 4) * 70} className="h-full">
                  <div className="group flex h-full flex-col rounded-[1.5rem] bg-white p-4 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:rounded-[1.75rem] sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="grid size-10 place-items-center rounded-full bg-paper text-navy-950 transition group-hover:bg-navy-950 group-hover:text-gold-400 sm:size-11">
                        <Icon name="route" />
                      </span>
                      <span className="rounded-full bg-gold-50 px-2.5 py-1 text-xs font-bold text-gold-700 ring-1 ring-gold-500/20 sm:px-3 sm:text-[13px]">{t.distance}</span>
                    </div>
                    <h4 className="mt-6 font-display text-lg leading-snug font-semibold tracking-[-0.02em] text-navy-950 sm:mt-8 sm:text-xl">
                      <span className="sr-only">Jaipur to </span>
                      {t.place}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">{t.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
            <RichText parts={g.roadTrips.note} />
          </p>
        </div>

        {/* Choose + Ready CTA */}
        <div className="mt-28 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <h3 className="h3">{g.chooseCompany.title}</h3>
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              {g.chooseCompany.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-white shadow-lift sm:p-10">
              <span aria-hidden="true" className="absolute -top-16 -right-16 -z-10 size-64 rounded-full bg-navy-600/40 blur-3xl" />
              <h3 className="font-display text-3xl leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-4xl">{g.readyCta.title}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{g.readyCta.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <BookButton className="btn-gold">
                  {site.ui.bookOnline}
                  <BtnArrow />
                </BookButton>
                <a href={telHref} className="btn-ghost-light">
                  <Icon name="phone" className="size-4" /> {site.brand.phoneShort}
                </a>
                <a href={waHref(site.ui.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                  <Icon name="whatsapp" className="size-[18px] text-wa" /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
