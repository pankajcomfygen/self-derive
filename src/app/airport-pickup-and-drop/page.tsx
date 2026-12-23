import { HeroActions } from "@/components/HeroActions";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Bullets, Split } from "@/components/sections/About";
import { Booking, OfficeMap } from "@/components/sections/Booking";
import { Faq } from "@/components/sections/Extras";
import { pickupFaqs } from "@/data/faqs";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { AIRPORT, WA } from "@/lib/site";

const page = pages.pickup;
export const metadata = pageMetadata(page);

const COLUMNS = [
  { title: "Collecting your car", items: ["Send your flight number so we can plan around your arrival", "Agree the meeting point and contact number before you board", "Keep your original licence and ID in your hand luggage", "Record the car's condition, fuel and odometer before leaving"] },
  { title: "Returning your car", items: ["Agree the drop point and time the day before", "Refuel as set out in your rental terms", "Allow time to unload, inspect the car and settle the deposit", "Plan to finish well before your airline's check-in closes"] },
];

export default function PickupPage() {
  const prefill = { pickupLocation: AIRPORT, dropLocation: AIRPORT };
  return (
    <>
      <PageHero crumbs={[{ label: "Airport Pickup & Drop", href: page.path }]} title={page.h1} text="A handover works best when both sides know the time, the place and the person to call. Here is how to plan yours." image={{ src: "/images/places/airport-hall.webp", alt: "Uttarakhand temple mural above the hall at Dehradun Airport, Jolly Grant", position: "50% 30%" }}>
        <HeroActions prefill={prefill} message={WA.airport} />
      </PageHero>
      <section className="section-y">
        <div className="container-x grid gap-5 lg:grid-cols-2">
          {COLUMNS.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="h-full">
              <div className="h-full rounded-[2rem] bg-white p-7 ring-1 ring-line sm:p-10">
                <h2 className="h3 mb-7">{c.title}</h2>
                <Bullets items={c.items} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <Split title="If your flight is late" image={{ src: "/images/places/airport-interior.webp", alt: "Travellers in the terminal hall at Dehradun Airport" }}>
            <p>Hill weather can delay flights into Jolly Grant. Message us before departure if you can, and again when you land.</p>
            <p>Ask in advance how long the car will be held, whether a late handover costs extra and what happens if you arrive after office hours.</p>
          </Split>
        </div>
      </section>
      <Booking title="Arrange your handover" text="Add your flight number under requirements. We will confirm the arrangement and any charge." prefill={prefill} />
      <Faq title="Pickup and drop questions" items={pickupFaqs} />
      <OfficeMap />
    </>
  );
}
