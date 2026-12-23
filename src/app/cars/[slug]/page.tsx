import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { BookButton } from "@/components/BookButton";
import { FeaturedCars } from "@/components/FeaturedCars";
import { FLEET_NOTE, Rate } from "@/components/Fleet";
import { Icon } from "@/components/Icon";
import { Breadcrumbs } from "@/components/PageHero";
import { BtnArrow } from "@/components/SectionHead";
import { Bullets } from "@/components/sections/About";
import { Booking } from "@/components/sections/Booking";
import { Terms } from "@/components/sections/Guide";
import { carBySlug, cars } from "@/data/cars";
import { pageMetadata } from "@/lib/seo";
import { formatINR, telHref, WA, waHref } from "@/lib/site";

export const generateStaticParams = () => cars.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/cars/[slug]">): Promise<Metadata> {
  const car = carBySlug((await params).slug);
  if (!car) notFound();
  return pageMetadata({
    path: `/cars/${car.slug}`,
    title: `${car.name} Self Drive Rental | Dehradun Airport`,
    description: `Check ${car.name} rental rates, seating, transmission and pickup options near Dehradun Airport. Enquire about availability for your travel dates.`,
  });
}

export default async function CarPage({ params }: PageProps<"/cars/[slug]">) {
  const car = carBySlug((await params).slug);
  if (!car) notFound();

  const specs = [
    { icon: "seat", label: "Seating", value: `${car.seats} seats` },
    { icon: "fuel", label: "Fuel", value: car.fuel },
    { icon: "gear", label: "Transmission", value: car.transmission },
    { icon: "car", label: "Type", value: car.category },
    { icon: "wallet", label: "Deposit", value: car.deposit === null ? "Confirmed on enquiry" : formatINR(car.deposit) },
    { icon: "route", label: "Kilometre limit", value: car.kmPerDay === null ? "Confirmed on enquiry" : `${car.kmPerDay} km per day` },
  ];
  const similar = [...cars.filter((c) => c.slug !== car.slug && c.category === car.category), ...cars.filter((c) => c.category !== car.category)].slice(0, 3);

  return (
    <>
      <section className="container-x pt-8 sm:pt-12">
        <Breadcrumbs crumbs={[{ label: "Our Cars", href: "/our-cars" }, { label: car.name, href: `/cars/${car.slug}` }]} />
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand">
              <ViewTransition name={`car-${car.slug}`} share="morph" default="none">
                <Image src={car.image} alt={`${car.name} ${car.category} available to enquire for self drive rental`} fill sizes="(min-width: 1024px) 50vw, 100vw" preload fetchPriority="high" className="object-cover" style={{ objectPosition: car.imagePosition }} />
              </ViewTransition>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">{FLEET_NOTE}</p>
          </div>
          <div>
            <h1 className="font-display text-[clamp(2.4rem,10vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-navy-950 sm:text-6xl">{car.name} Self Drive Car Rental</h1>
            <p className="lead mt-5">{car.about}</p>
            <p className="mt-7">
              <Rate car={car} large />
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <BookButton prefill={{ car: car.name }} className="btn-flame">
                Enquire now
                <BtnArrow />
              </BookButton>
              <a href={waHref(WA.car(car.name))} target="_blank" rel="noopener noreferrer" className="btn-wa">
                <Icon name="whatsapp" className="size-[18px]" /> WhatsApp
              </a>
              <a href={telHref} className="btn-outline">
                <Icon name="phone" className="size-4" /> Call
              </a>
            </div>
            <h2 className="h3 mt-12">Features and rental details</h2>
            <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {specs.map((s) => (
                <div key={s.label} className="relative border-t border-line py-4 pl-10">
                  <dt className="text-sm text-muted">
                    <Icon name={s.icon} className="absolute top-1/2 left-0 size-6 -translate-y-1/2 text-flame-700" />
                    {s.label}
                  </dt>
                  <dd className="font-semibold text-navy-950">{s.value}</dd>
                </div>
              ))}
            </dl>
            <h2 className="h3 mt-10">Best for</h2>
            <div className="mt-5">
              <Bullets items={car.goodFor} />
            </div>
            <h2 className="h3 mt-10">Worth knowing</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">{car.consider}</p>
          </div>
        </div>
      </section>
      <Terms />
      <Booking title={`Check the ${car.name} for your dates`} text="We will confirm availability, the variant and the full cost." prefill={{ car: car.name }} />
      <FeaturedCars title="Compare similar cars" text="Not quite right? These may fit your trip better." slugs={similar.map((c) => c.slug)} />
    </>
  );
}
