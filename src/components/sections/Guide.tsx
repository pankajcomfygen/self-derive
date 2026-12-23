import { BookButton } from "@/components/BookButton";
import { Reveal } from "@/components/Reveal";
import { BtnArrow, SectionHead } from "@/components/SectionHead";

const STEPS = [
  { title: "Send your trip", text: "Dates, pickup point and number of people. Add your flight number if you are landing at Jolly Grant." },
  { title: "Get a clear answer", text: "We check the car and reply with the rate, deposit, kilometre limit and handover plan." },
  { title: "Show your documents", text: "Share your driving licence and ID, agree the terms and receive our confirmation." },
  { title: "Check the car and go", text: "Walk around it with us, record its condition and fuel level, then start your drive." },
];

export function Steps({ title = "From enquiry to open road" }: { title?: string }) {
  return (
    <section className="py-3">
      <div className="panel overflow-hidden bg-navy-950 section-y text-white">
        <div className="container-x">
          <SectionHead dark title={title} aside={<BookButton className="btn-flame">Start an enquiry <BtnArrow /></BookButton>} />
          <ol data-stagger className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-flame-500 pt-5">
                <span className="font-display text-5xl font-semibold tracking-[-0.04em] text-flame-400">{i + 1}</span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-white/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const TERMS = [
  { term: "Daily rate", detail: "Quoted for your car and dates, with what it covers." },
  { term: "Security deposit", detail: "The amount, how you pay it and when it comes back." },
  { term: "Kilometre limit", detail: "Your daily allowance and the charge beyond it." },
  { term: "Fuel, tolls and parking", detail: "The fuel level at return and what you pay for on the way." },
  { term: "Pickup and drop", detail: "Where we meet, at what time and any handover charge." },
  { term: "Changes and cancellation", detail: "What applies if your plans change or you return late." },
];

/** Commercial terms are not published until the owner approves them, so this lists what gets confirmed. */
export function Terms() {
  return (
    <section aria-labelledby="terms-title" className="section-y">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <h2 id="terms-title" className="h2 lg:text-5xl">What we confirm before you book</h2>
          <p className="lead mt-5">Terms can differ by car and season. Go through each of these with us before you pay anything.</p>
        </Reveal>
        <Reveal delay={100} variant="side">
          <dl className="border-b border-line">
            {TERMS.map((t) => (
              <div key={t.term} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="font-semibold text-navy-950">{t.term}</dt>
                <dd className="leading-relaxed text-muted">{t.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
