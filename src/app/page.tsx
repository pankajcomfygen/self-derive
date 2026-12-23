import Link from "next/link";
import { FeaturedCars } from "@/components/FeaturedCars";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { QuickQuote } from "@/components/QuickQuote";
import { Reviews } from "@/components/Reviews";
import { Bullets, Split } from "@/components/sections/About";
import { Booking, OfficeMap } from "@/components/sections/Booking";
import { Blogs, Faq } from "@/components/sections/Extras";
import { Steps, Terms } from "@/components/sections/Guide";
import { Destinations, Why } from "@/components/sections/Highlights";
import { homeFaqs } from "@/data/faqs";
import { pages } from "@/data/pages";
import { faqLd, pageMetadata } from "@/lib/seo";
import { AIRPORT } from "@/lib/site";

export const metadata = pageMetadata(pages.home);

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(homeFaqs)} />
      <Hero />
      <QuickQuote />
      <FeaturedCars title="Pick a car that suits the road" accent="suits the road" text="From an easy hatchback for town to a seven-seater for the whole family. Tell us your dates for the daily rate." slugs={["maruti-swift-dzire", "tata-nexon", "mahindra-thar", "hyundai-creta", "maruti-ertiga", "toyota-innova-crysta"]} />
      <Why />
      <section className="section-y">
        <div className="container-x space-y-20 lg:space-y-32">
          <Split title="Airport pickup and drop, planned around your flight" image={{ src: "/images/places/airport-hall.webp", alt: "Uttarakhand temple mural above the hall at Dehradun Airport, Jolly Grant" }} link={{ label: "Plan pickup and drop", href: "/airport-pickup-and-drop" }}>
            <p>Send your flight number and arrival time. We confirm where you will get the car, who to call and whether a handover charge applies.</p>
            <Bullets items={["Handover point agreed before you fly", "Different return location on request", "Collection from Nepali Farm as an alternative"]} />
          </Split>
          <Split flip title="Self drive cars in Rishikesh" image={{ src: "/images/places/rishikesh-valley.webp", alt: "The Ganga curving through the forested valley at Rishikesh" }} link={{ label: "Car rental in Rishikesh", href: "/self-drive-car-rental-rishikesh" }}>
            <p>Our office is at Nepali Farm on Haridwar Road. Collect a car there for a day by the river, a drive to Devprayag or a longer route into Garhwal.</p>
          </Split>
          <Split title="Self drive cars for Dehradun" image={{ src: "/images/places/dehradun.webp", alt: "Traffic near the Clock Tower in Dehradun" }} link={{ label: "Car rental in Dehradun", href: "/self-drive-car-rental-dehradun" }}>
            <p>Meetings in the city, a school visit or a weekend in Mussoorie: with your own car you are not booking a new cab for every stop. Tell us where in Dehradun you will be staying.</p>
          </Split>
        </div>
      </section>
      <Destinations title="Where will you drive first?" accent="drive first?" text="Popular Uttarakhand road trips from Dehradun Airport and Rishikesh." keys={["rishikesh", "mussoorie", "haridwar", "devprayag", "chopta", "nainital", "corbett", "auli", "kedarnath", "badrinath"]} />
      <Steps />
      <Terms />
      <Reviews />
      <Booking prefill={{ pickupLocation: AIRPORT }} />
      <Blogs />
      <Faq title="Questions before you book" items={homeFaqs} />
      <OfficeMap />
      <p className="container-x pb-16 text-muted">
        Comparing options? See every model on our{" "}
        <Link href="/our-cars" className="font-semibold text-navy-950 underline underline-offset-4">
          rental fleet page
        </Link>{" "}
        or read about{" "}
        <Link href="/dehradun-airport-car-rental" className="font-semibold text-navy-950 underline underline-offset-4">
          car rental near Dehradun Airport
        </Link>
        .
      </p>
    </>
  );
}
