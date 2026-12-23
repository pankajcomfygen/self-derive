import { HeroActions } from "@/components/HeroActions";
import { PageHero } from "@/components/PageHero";
import { Bullets, Split } from "@/components/sections/About";
import { OfficeMap } from "@/components/sections/Booking";
import { Why } from "@/components/sections/Highlights";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { brand } from "@/lib/site";

const page = pages.about;
export const metadata = pageMetadata(page);

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "About Us", href: page.path }]} title={page.h1} text={`Dehradun Airport Self Drive is the self drive car service of ${brand.operator}, a travel business based at Nepali Farm, Rishikesh.`} image={{ src: "/images/places/devprayag-road.webp", alt: "The road above Devprayag and the river confluence", position: "40% 50%" }}>
        <HeroActions />
      </PageHero>
      <section className="section-y">
        <div className="container-x space-y-20 lg:space-y-28">
          <Split title="We work where the plains meet the hills" image={{ src: "/images/places/haridwar.webp", alt: "Temples and pilgrims at Har Ki Pauri ghat in Haridwar" }}>
            <p>Nepali Farm is on the road between Rishikesh and Haridwar, with Dehradun Airport to the north. Travellers pass through here on their way to the ghats, the shrines and the mountains.</p>
            <p>{brand.operator} arranges taxis, tours and self drive cars in Uttarakhand. This website is for people who would rather hold the steering wheel themselves.</p>
          </Split>
          <Split flip title="What you can expect from us" image={{ src: "/images/places/badrinath-highway.webp", alt: "Roadside stop at Teen Dhara on the Rishikesh to Badrinath highway" }} link={{ label: "See our cars", href: "/our-cars" }}>
            <Bullets items={["An honest answer about which cars are free", "Costs and conditions explained before you pay", "Advice on choosing a car for your actual route", "A real office address you can visit"]} />
          </Split>
        </div>
      </section>
      <Why />
      <OfficeMap />
    </>
  );
}
