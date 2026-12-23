import Link from "next/link";
import { Fleet } from "@/components/Fleet";
import { HeroActions } from "@/components/HeroActions";
import { PageHero } from "@/components/PageHero";
import { Terms } from "@/components/sections/Guide";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

const page = pages.cars;
export const metadata = pageMetadata(page);

export default function CarsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Our Cars", href: page.path }]} title={page.h1} text="Compare seats, fuel and gearbox, then ask for the rate on your dates. Need an automatic? Mention it and we will tell you what is available.">
        <HeroActions />
      </PageHero>
      <section className="pt-12 sm:pt-16" aria-labelledby="fleet-title">
        <div className="container-x">
          <h2 id="fleet-title" className="h3 mb-6">Hatchbacks, sedans, SUVs and family cars</h2>
          <Fleet />
        </div>
      </section>
      <section className="container-x pt-20">
        <div className="grid gap-6 border-t border-line pt-12 lg:grid-cols-2 lg:gap-20">
          <h2 className="h2 lg:text-5xl">Choose by road, not just by seats</h2>
          <div className="space-y-4 text-[17px] leading-relaxed text-muted">
            <p>A seven-seater with seven people has little space for bags. For long climbs, leave one or two seats free or go up a size.</p>
            <p>
              Bring your licence and photo ID when you collect. Our{" "}
              <Link href="/faqs" className="font-semibold text-navy-950 underline underline-offset-4">
                car rental FAQs
              </Link>{" "}
              cover documents, deposits and returns.
            </p>
          </div>
        </div>
      </section>
      <Terms />
    </>
  );
}
