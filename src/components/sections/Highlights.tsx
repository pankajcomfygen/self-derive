import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { destinations, type DestinationKey } from "@/data/destinations";

const REASONS = [
  { icon: "pin", title: "Close to where you land", text: "Our Nepali Farm office is on Haridwar Road, within easy reach of Jolly Grant Airport, Rishikesh and Haridwar." },
  { icon: "tag", title: "Terms before you commit", text: "Rate, deposit, kilometre limit and any handover charge, explained before you confirm." },
  { icon: "car", title: "Hatchback to seven-seater", text: "Match the car to your group, your bags and the road ahead." },
  { icon: "phone", title: "Speak to a local team", text: "Call or message people who know the roads between Dehradun and the hills." },
];

export function Why() {
  return (
    <section aria-labelledby="why-title" className="py-3">
      <div className="panel bg-white section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal>
            <h2 id="why-title" className="h2">
              Why choose us for your <span className="accent text-flame-700">hill trip</span>
            </h2>
            <p className="lead mt-5">You want a clear answer, a suitable car and a smooth start. That is what we work on.</p>
          </Reveal>
          <ul data-stagger className="grid gap-x-10 sm:grid-cols-2">
            {REASONS.map((r) => (
              <li key={r.title} className="border-t border-line py-7">
                <Icon name={r.icon} className="size-7 text-flame-700" />
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-navy-950">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Destination cards: a swipeable row on phones, a mosaic on larger screens. */
export function Destinations({ title, accent, text, keys }: { title: string; accent?: string; text: string; keys: DestinationKey[] }) {
  return (
    <section className="section-y overflow-hidden">
      <div className="container-x">
        <SectionHead title={title} accent={accent} text={text} />
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:auto-rows-[17rem] sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:mt-14 lg:grid-cols-4">
          {keys.map((k, i) => {
            const d = destinations[k];
            // Wide tiles sit where they fill the four-column grid without leaving gaps.
            const wide = keys.length % 4 === 2 && (i === 0 || i === keys.length - 1);
            return (
              <li key={k} className={`group relative isolate flex min-h-[21rem] w-[74vw] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-navy-950 sm:min-h-0 sm:w-auto ${wide ? "lg:col-span-2" : ""}`}>
                <Image src={d.image} alt={d.alt} fill sizes={wide ? "(min-width: 1024px) 45vw, 74vw" : "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 74vw"} className="-z-10 object-cover transition-transform duration-700 ease-snappy group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/95 via-navy-950/50 to-navy-950/5" />
                <div className="mt-auto p-5 text-white">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.025em]">{d.name}</h3>
                  <p className="text-sm font-semibold text-flame-300">{d.distance}</p>
                  <p className="mt-2 text-[15px] leading-snug text-white/90">{d.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-sm text-muted">Road distances are from Dehradun Airport and approximate. Hill routes and seasons change, so confirm your route with us when you enquire.</p>
      </div>
    </section>
  );
}
