import { HeroActions } from "@/components/HeroActions";
import { PageHero } from "@/components/PageHero";
import { Booking, OfficeMap } from "@/components/sections/Booking";
import { pages } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

const page = pages.contact;
export const metadata = pageMetadata(page);

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Contact Us", href: page.path }]} title={page.h1} text="Call for a quick question, use WhatsApp to share flight details, or fill in the form for a full quote.">
        <HeroActions />
      </PageHero>
      <Booking title="Send an enquiry" text="Include your dates and pickup point, so we can give you a useful first reply." />
      <OfficeMap />
    </>
  );
}
