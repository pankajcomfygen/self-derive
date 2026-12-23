import { BookingModal } from "@/components/BookingModal";
import { Fleet } from "@/components/Fleet";
import { FloatingActions } from "@/components/FloatingActions";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { QuickQuote } from "@/components/QuickQuote";
import { Reviews } from "@/components/Reviews";
import { About, Categories } from "@/components/sections/About";
import { Booking } from "@/components/sections/Booking";
import { Blogs, Brands, Faq } from "@/components/sections/Extras";
import { Footer } from "@/components/sections/Footer";
import { Guide } from "@/components/sections/Guide";
import { Features, Promo } from "@/components/sections/Highlights";
import { site } from "@/lib/site";

function StructuredData() {
  const { brand, faq, reviews } = site;
  const business = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: brand.name,
    url: brand.liveSite,
    logo: `${brand.liveSite}${brand.logo}`,
    image: `${brand.liveSite}${site.hero.slides[0].image}`,
    telephone: brand.phone,
    email: brand.email,
    priceRange: "₹2,500 - ₹15,000 per day",
    address: {
      "@type": "PostalAddress",
      streetAddress: "PN 04, Near Sky Heaven, High Tension Rd, Amrit Nagar, Mansarovar",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302020",
      addressCountry: "IN",
    },
    areaServed: site.guide.nearMe.areas.map((a) => ({ "@type": "Place", name: `${a}, Jaipur` })),
    sameAs: brand.socials.map((s) => s.href),
    aggregateRating: { "@type": "AggregateRating", ratingValue: reviews.rating, bestRating: "5", reviewCount: reviews.items.length },
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage).replace(/</g, "\\u003c") }} />
    </>
  );
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />
      <main id="main">
        <Hero />
        <QuickQuote />
        <Brands />
        <About />
        <Categories />
        <Fleet />
        <Guide />
        <Promo />
        <Features />
        <Reviews />
        <Booking />
        <Blogs />
        <Faq />
      </main>
      <Footer />
      <FloatingActions />
      <BookingModal />
    </>
  );
}
