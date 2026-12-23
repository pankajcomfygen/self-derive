import Link from "next/link";
import { FeaturedCars } from "@/components/FeaturedCars";
import { HeroActions } from "@/components/HeroActions";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Split } from "@/components/sections/About";
import { Booking } from "@/components/sections/Booking";
import { Faq } from "@/components/sections/Extras";
import { Terms } from "@/components/sections/Guide";
import { dehradunFaqs } from "@/data/faqs";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

const page = pages.dehradun;
export const metadata = pageMetadata(page);

const TYPES = [
  { type: "Hatchback", people: "2 to 3 people", use: "City errands, campus visits and a light day trip to Mussoorie" },
  { type: "Sedan", people: "3 to 4 people", use: "Airport runs with suitcases and longer highway drives" },
  { type: "Compact SUV", people: "4 people", use: "Mussoorie weekends and mixed city and hill travel" },
  { type: "MUV", people: "5 to 6 people", use: "Family visits, weddings and group outings in one car" },
];

export default function DehradunPage() {
  const prefill = { pickupLocation: "Dehradun", dropLocation: "Dehradun" };
  return (
    <>
      <PageHero crumbs={[{ label: "Dehradun", href: page.path }]} title={page.h1} text="One car for the city, the campuses and the climb to Mussoorie. Choose the type you need and ask us about pickup." image={{ src: "/images/places/dehradun.webp", alt: "Traffic near the Clock Tower in Dehradun", position: "50% 40%" }}>
        <HeroActions prefill={prefill} />
      </PageHero>
      <section className="section-y" aria-labelledby="types-title">
        <div className="container-x">
          <h2 id="types-title" className="h2 max-w-3xl">Which type of car do you need in Dehradun?</h2>
          <Reveal className="mt-10">
            <dl className="border-b border-line">
              {TYPES.map((t) => (
                <div key={t.type} className="grid gap-1 border-t border-line py-6 md:grid-cols-[1fr_1fr_2fr] md:items-baseline md:gap-8">
                  <dt className="font-display text-2xl font-semibold tracking-[-0.025em] text-navy-950">{t.type}</dt>
                  <dd className="font-semibold text-flame-700">{t.people}</dd>
                  <dd className="text-muted">{t.use}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>
      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <Split flip title="Mussoorie by breakfast" image={{ src: "/images/places/mussoorie.webp", alt: "Mussoorie hill town and layered ridges at dawn" }} link={{ label: "Mussoorie driving guide", href: "/blogs/dehradun-to-mussoorie-self-drive-guide" }}>
            <p>Mussoorie is about 35 km from central Dehradun. Leave early and you can be on the ridge before the weekend traffic builds.</p>
            <p>Back in the city, expect slow traffic around the Clock Tower and Rajpur Road in the evening. Allow extra time for the airport too, as it is well outside town.</p>
          </Split>
        </div>
      </section>
      <FeaturedCars title="Popular choices for the city" accent="the city" text="Easy to park during the week and ready for a hill road at the weekend." slugs={["maruti-swift", "tata-nexon", "mahindra-xuv300"]} />
      <section className="container-x">
        <div className="rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-10">
          <h2 className="h3">Pickup options for Dehradun</h2>
          <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-muted">
            We do not have a city branch. Share your address or arrival point and we will tell you whether a Dehradun handover is possible. You can also ask for{" "}
            <Link href="/airport-pickup-and-drop" className="font-semibold text-navy-950 underline underline-offset-4">
              airport pickup and drop
            </Link>{" "}
            or collect from Nepali Farm.
          </p>
        </div>
      </section>
      <Terms />
      <Booking title="Plan a Dehradun rental" text="Send your address in the city and your dates." prefill={prefill} />
      <Faq title="Renting in Dehradun" items={dehradunFaqs} />
    </>
  );
}
