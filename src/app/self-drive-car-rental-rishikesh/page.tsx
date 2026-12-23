import Link from "next/link";
import { FeaturedCars } from "@/components/FeaturedCars";
import { HeroActions } from "@/components/HeroActions";
import { PageHero } from "@/components/PageHero";
import { Bullets, Split } from "@/components/sections/About";
import { Booking, OfficeMap } from "@/components/sections/Booking";
import { Faq } from "@/components/sections/Extras";
import { Destinations } from "@/components/sections/Highlights";
import { rishikeshFaqs } from "@/data/faqs";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { OFFICE } from "@/lib/site";

const page = pages.rishikesh;
export const metadata = pageMetadata(page);

export default function RishikeshPage() {
  const prefill = { pickupLocation: OFFICE, dropLocation: OFFICE };
  return (
    <>
      <PageHero crumbs={[{ label: "Rishikesh", href: page.path }]} title={page.h1} text="Collect your car at Nepali Farm and set your own pace, from an early start at the river to a week on the Garhwal highway." image={{ src: "/images/places/rishikesh.webp", alt: "Lakshman Jhula suspension bridge over the Ganga in Rishikesh at sunset", position: "60% 60%" }}>
        <HeroActions prefill={prefill} />
      </PageHero>
      <section className="section-y">
        <div className="container-x">
          <Split title="Why a car helps in Rishikesh" image={{ src: "/images/places/rishikesh-valley.webp", alt: "The Ganga curving through the forested valley at Rishikesh" }}>
            <p>The ghats are walkable. The rest is spread out: rafting points upstream, quiet beaches, viewpoints and stays well beyond the bridges.</p>
            <Bullets items={["Leave before sunrise without arranging a cab", "Carry rafting clothes, yoga mats and children's bags in one place", "Stop at riverside viewpoints on the way to Devprayag", "Reach Haridwar for the evening aarti and return when you like"]} />
          </Split>
        </div>
      </section>
      <FeaturedCars title="Good cars for Rishikesh roads" accent="Rishikesh roads" text="Small enough for the lanes, with the ground clearance to go further." slugs={["maruti-swift", "tata-punch", "mahindra-thar"]} />
      <Destinations title="Road trips that start here" accent="start here" text="Follow the Ganga upstream, or head south to Haridwar for the evening." keys={["devprayag", "haridwar", "chopta", "badrinath"]} />
      <section className="container-x pb-16">
        <div className="grid gap-6 border-t border-line pt-12 lg:grid-cols-2 lg:gap-20">
          <h2 className="h2 lg:text-5xl">Daily rental or a longer route?</h2>
          <div className="space-y-4 text-[17px] leading-relaxed text-muted">
            <p>For a day around town, a hatchback keeps parking simple. For three days or more in the hills, choose seats, boot space and comfort first, and tell us your full route so we can confirm the terms.</p>
            <p>
              Arriving by air? Read{" "}
              <Link href="/blogs/dehradun-airport-to-rishikesh-by-car" className="font-semibold text-navy-950 underline underline-offset-4">
                how to drive from Dehradun Airport to Rishikesh
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      <Booking title="Rent a car in Rishikesh" text="Tell us when you want to collect, and where the road takes you next." prefill={prefill} />
      <OfficeMap />
      <Faq title="Renting in Rishikesh" items={rishikeshFaqs} />
    </>
  );
}
