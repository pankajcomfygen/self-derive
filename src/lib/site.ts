import data from "@/data/site.json";

/** All page content lives in src/data/site.json — edit that file to update the site. */
export const site = data;

export type Site = typeof data;
export type Car = Site["fleet"]["cars"][number];
export type CarCategory = "Hatchback" | "Sedan" | "SUV" | "Luxury";

export const telHref = `tel:${site.brand.phone}`;
export const mailHref = `mailto:${site.brand.email}`;

/** WhatsApp deep link with an optional pre-filled message. */
export function waHref(message?: string) {
  const base = `https://wa.me/${site.brand.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** Custom browser events used to connect independent client components. */
export const EVENTS = {
  openBooking: "ksd:open-booking",
  setFleetFilter: "ksd:fleet-filter",
} as const;

export type OpenBookingDetail = { car?: string };
export type FleetFilterDetail = { filter: string };

/** Build the WhatsApp message for any booking/quote form. */
export function bookingMessage(fields: Record<string, string | undefined>, title = "New booking enquiry") {
  const labels: Record<string, string> = {
    name: "Name",
    phone: "Phone",
    email: "Email",
    car: "Car",
    pickup: "Pickup date",
    return: "Return date",
    location: "Pickup location",
    message: "Message",
  };
  const lines = [`${title} — ${site.brand.name}`];
  for (const [key, label] of Object.entries(labels)) {
    const value = fields[key]?.trim();
    if (value) lines.push(`${label}: ${value}`);
  }
  return lines.join("\n");
}
