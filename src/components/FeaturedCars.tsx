import Link from "next/link";
import { CarCard } from "@/components/Fleet";
import { BtnArrow, SectionHead } from "@/components/SectionHead";
import { carBySlug } from "@/data/cars";

/** A short, hand-picked set of cars with a link to the whole fleet. */
export function FeaturedCars({ title, accent, text, slugs }: { title: string; accent?: string; text: string; slugs: string[] }) {
  const picked = slugs.map(carBySlug).filter((c) => c !== undefined);
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHead
          title={title}
          accent={accent}
          text={text}
          aside={
            <Link href="/our-cars" className="btn-outline">
              See all cars
              <BtnArrow />
            </Link>
          }
        />
        <ul data-stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {picked.map((car) => (
            <li key={car.slug}>
              <CarCard car={car} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
