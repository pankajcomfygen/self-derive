import type { Metadata } from "next";
import { allowIndexing, brand, siteUrl } from "@/lib/site";

const SOCIAL_IMAGE = { url: "/images/social-cover.jpg", width: 1200, height: 630, alt: "Devprayag in Uttarakhand, with the King Self Drive Car Rental logo" };

type PageSeo = { path: string; title: string; description: string; ogTitle?: string; ogDescription?: string; index?: boolean; type?: "website" | "article" };

/** Complete, unique metadata for one page: title, description, canonical, Open Graph and Twitter. */
export function pageMetadata({ path, title, description, ogTitle = title, ogDescription = description, index = true, type = "website" }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}${path}` },
    robots: allowIndexing && index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { type, siteName: brand.name, locale: "en_IN", url: `${siteUrl}${path}`, title: ogTitle, description: ogDescription, images: [SOCIAL_IMAGE] },
    twitter: { card: "summary_large_image", title: ogTitle, description: ogDescription, images: [SOCIAL_IMAGE.url] },
  };
}

const businessId = `${siteUrl}/#business`;

/** AutoRental is a LocalBusiness type. Opening hours, prices and ratings are left out until the owner confirms them. */
export const businessLd = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  "@id": businessId,
  name: brand.name,
  alternateName: brand.operator,
  url: `${siteUrl}/`,
  logo: `${siteUrl}${brand.logo.src}`,
  image: `${siteUrl}${SOCIAL_IMAGE.url}`,
  telephone: brand.phone,
  email: brand.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: brand.address.street,
    addressLocality: brand.address.locality,
    addressRegion: brand.address.region,
    postalCode: brand.address.postalCode,
    addressCountry: brand.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: brand.geo.lat, longitude: brand.geo.lng },
  hasMap: brand.profileUrl,
  areaServed: ["Rishikesh", "Dehradun", "Haridwar"].map((name) => ({ "@type": "City", name })),
  sameAs: brand.socials.map((s) => s.href),
};

export const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: brand.name, inLanguage: "en-IN", publisher: { "@id": businessId } };

export type Crumb = { label: string; href: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${siteUrl}${c.href}` })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
}
