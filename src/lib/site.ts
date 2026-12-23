/** Business details used in the header, footer, forms, WhatsApp links and structured data. Edit here only. */
export const brand = {
  name: "Dehradun Airport Self Drive",
  operator: "MS Tomar Travels",
  logo: { src: "/images/brand/logo.webp", width: 720, height: 250, alt: "King Self Drive Car Rental logo" },
  // Listed on mstomartravels.com/contact-us. The site's privacy policy shows a different number,
  // so the owner must confirm this one before launch (see docs/SEO_CHECKLIST.md).
  phone: "+919259088297",
  phoneDisplay: "+91 92590 88297",
  whatsapp: "919259088297",
  email: "info@mstomartravels.com",
  address: {
    street: "Haridwar Road, near Ugte Restaurant, Khari Khurd, Shyampur, Nepali Farm",
    locality: "Rishikesh",
    region: "Uttarakhand",
    postalCode: "248140",
    country: "IN",
  },
  // Position of the existing Google Business Profile.
  geo: { lat: 30.0563285, lng: 78.21841 },
  profileUrl: "https://maps.app.goo.gl/TvXZy3Twop9whUSx9",
  // Monday to Saturday is published on the reference site; its Sunday line is contradictory, so Sunday isn't stated.
  hours: { days: "Monday to Saturday", time: "5:00 AM to 10:30 PM", note: "For Sunday timings, please call or message first." },
  socials: [
    { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/profile.php?id=61587990764158" },
    { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/ms_tomar_tours.n.travels/" },
  ],
  policies: [
    { label: "Terms & Conditions", href: "https://mstomartravels.com/terms-and-conditions/" },
    { label: "Privacy Policy", href: "https://mstomartravels.com/privacy-policy/" },
  ],
} as const;

export const addressLine = `${brand.address.street}, ${brand.address.locality}, ${brand.address.region} ${brand.address.postalCode}`;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://dehradunairportselfdrive.com").replace(/\/$/, "");

/** Search engines may index the site only when this is switched on in the production environment. */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

/** Turn on once ENQUIRY_WEBHOOK_URL is configured, so visitors can send the form without WhatsApp. */
export const enquiryApiEnabled = process.env.NEXT_PUBLIC_ENQUIRY_API === "true";

export const nav = [
  { label: "Our Cars", href: "/our-cars" },
  { label: "Airport Rental", href: "/dehradun-airport-car-rental" },
  { label: "Rishikesh", href: "/self-drive-car-rental-rishikesh" },
  { label: "Dehradun", href: "/self-drive-car-rental-dehradun" },
  { label: "Travel Blog", href: "/blogs" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export const AIRPORT = "Dehradun Airport (Jolly Grant)";
export const OFFICE = "Nepali Farm office, Rishikesh";
export const LOCATION_SUGGESTIONS = [AIRPORT, OFFICE, "Rishikesh", "Dehradun", "Haridwar"];

export const telHref = `tel:${brand.phone}`;
export const mailHref = `mailto:${brand.email}`;
export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${brand.geo.lat},${brand.geo.lng}`;
export const mapEmbedSrc = `https://www.google.com/maps?q=${brand.geo.lat},${brand.geo.lng}&z=13&output=embed`;

export const WA = {
  general: `Hello ${brand.name}, I would like to rent a self drive car.`,
  airport: `Hello ${brand.name}, I am landing at Dehradun Airport (Jolly Grant) and need a self drive car. My flight date and time: `,
  car: (name: string) => `Hello ${brand.name}, I would like the ${name}. Please share availability, the daily rate and the deposit. My dates: `,
};

/** WhatsApp deep link with a pre-filled message. */
export function waHref(message: string = WA.general) {
  return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
