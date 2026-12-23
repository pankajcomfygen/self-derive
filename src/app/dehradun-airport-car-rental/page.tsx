import Link from "next/link";
import { FeaturedCars } from "@/components/FeaturedCars";
import { HeroActions } from "@/components/HeroActions";
import { PageHero } from "@/components/PageHero";
import { Bullets, Split } from "@/components/sections/About";
import { Booking } from "@/components/sections/Booking";
import { Faq } from "@/components/sections/Extras";
import { Steps } from "@/components/sections/Guide";
import { airportFaqs } from "@/data/faqs";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { AIRPORT, WA } from "@/lib/site";

const page = pages.airport;
export const metadata = pageMetadata(page);

export default function AirportRentalPage() {
  const prefill = { pickupLocation: AIRPORT, dropLocation: AIRPORT };
  return (
    <>
      <PageHero crumbs={[{ label: "Airport Car Rental", href: page.path }]} title={page.h1} text="Compare the types of car you can hire for your stay, see what you need to book and choose how to collect it after you land." image={{ src: "/images/places/airport-airside.webp", alt: "Passengers walking to the terminal at Dehradun Airport, Jolly Grant", position: "60% 60%" }}>
        <HeroActions prefill={prefill} message={WA.airport} />
      </PageHero>
      <section className="section-y">
        <div className="container-x">
          <Split title="One airport, three good starting points" image={{ src: "/images/places/airport-interior.webp", alt: "Arrivals and departures hall inside the terminal at Dehradun Airport" }}>
            <p>Jolly Grant Airport (DED) sits between Dehradun and Rishikesh. That makes a rental car useful from the first hour, whichever way you turn out of the gate.</p>
            <Bullets items={["Towards Rishikesh and Haridwar: ghats, yoga stays and the Garhwal highway", "Towards Dehradun: city hotels, campuses and the climb to Mussoorie", "Towards Nepali Farm: our office, if you prefer to collect the car there"]} />
          </Split>
        </div>
      </section>
      <FeaturedCars title="Cars for airport arrivals" accent="airport arrivals" text="Start with your luggage. These three cover most arrivals, from a couple with cabin bags to a family of six." slugs={["maruti-swift-dzire", "hyundai-creta", "maruti-ertiga"]} />
      <section className="pb-20 sm:pb-28">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2 lg:text-5xl">Have these ready to book</h2>
            <p className="lead mt-5">A complete first message gets you a complete reply.</p>
          </div>
          <Bullets items={["Flight number, arrival date and time", "Return date, time and preferred drop point", "Number of passengers and large bags", "Original driving licence and government photo ID", "Passport and International Driving Permit, if you are visiting from abroad", "Places you plan to visit, especially hill routes"]} />
        </div>
        <p className="container-x mt-10 text-muted">
          Arranging the handover itself? Our{" "}
          <Link href="/airport-pickup-and-drop" className="font-semibold text-navy-950 underline underline-offset-4">
            airport pickup and drop guide
          </Link>{" "}
          covers meeting points, delays and returns.
        </p>
      </section>
      <Steps title="How airport car rental works" />
      <Faq title="Airport rental questions" items={airportFaqs} />
      <Booking title="Landing at Jolly Grant?" text="Tell us when, and what kind of car you need." prefill={prefill} />
    </>
  );
}
