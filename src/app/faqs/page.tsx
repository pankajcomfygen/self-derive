import { HeroActions } from "@/components/HeroActions";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/sections/Extras";
import { faqGroups } from "@/data/faqs";
import { pages } from "@/data/pages";
import { faqLd, pageMetadata } from "@/lib/seo";

const page = pages.faqs;
export const metadata = pageMetadata(page);

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={faqLd(faqGroups.flatMap((g) => g.items))} />
      <PageHero crumbs={[{ label: "FAQs", href: page.path }]} title={page.h1} text="Documents, deposits, airport handovers and returns. If your question is not here, message us.">
        <HeroActions />
      </PageHero>
      <div className="container-x section-y space-y-16">
        {faqGroups.map((g) => (
          <section key={g.title} className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="h3">{g.title}</h2>
            <FaqList items={g.items} name={g.title} />
          </section>
        ))}
      </div>
    </>
  );
}
