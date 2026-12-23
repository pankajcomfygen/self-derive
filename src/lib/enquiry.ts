import { brand } from "@/lib/site";

/** Booking enquiry shape and rules, shared by the form and the API route. */
export const FIELDS = {
  pickupLocation: { label: "Pickup location", max: 120 },
  dropLocation: { label: "Drop location", max: 120 },
  pickupDate: { label: "Pickup date", max: 10 },
  pickupTime: { label: "Pickup time", max: 5 },
  returnDate: { label: "Return date", max: 10 },
  returnTime: { label: "Return time", max: 5 },
  car: { label: "Car", max: 60 },
  name: { label: "Name", max: 80 },
  phone: { label: "Phone", max: 20 },
  email: { label: "Email", max: 120 },
  message: { label: "Requirements", max: 800 },
} as const;

export type Field = keyof typeof FIELDS;
export type Enquiry = Record<Field, string>;
export type EnquiryErrors = Partial<Record<Field, string>>;

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^\d{2}:\d{2}$/;

/** Today's date in India as YYYY-MM-DD, whatever the visitor's or server's time zone. */
export function todayInIndia() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

/** Reads only the known fields from untrusted input, trimmed and length-limited. */
export function readEnquiry(input: unknown): Enquiry {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  return Object.fromEntries(
    (Object.keys(FIELDS) as Field[]).map((key) => {
      const value = source[key];
      return [key, typeof value === "string" ? value.trim().slice(0, FIELDS[key].max) : ""];
    }),
  ) as Enquiry;
}

/** Indian mobile numbers, or an international number written with its + country code. */
function isPhone(value: string) {
  const digits = value.replace(/[\s()-]/g, "");
  return /^(\+?91|0)?[6-9]\d{9}$/.test(digits) || /^\+(?!91)\d{8,15}$/.test(digits);
}

export function validateEnquiry(e: Enquiry, today = todayInIndia()): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (e.pickupLocation.length < 2) errors.pickupLocation = "Tell us where you need the car.";
  if (e.dropLocation.length < 2) errors.dropLocation = "Tell us where you will return it.";
  if (!DATE.test(e.pickupDate)) errors.pickupDate = "Choose a pickup date.";
  else if (e.pickupDate < today) errors.pickupDate = "Pickup date can't be in the past.";
  if (!TIME.test(e.pickupTime)) errors.pickupTime = "Choose a pickup time.";
  if (!DATE.test(e.returnDate)) errors.returnDate = "Choose a return date.";
  else if (DATE.test(e.pickupDate) && e.returnDate < e.pickupDate) errors.returnDate = "Return date must be on or after pickup.";
  if (!TIME.test(e.returnTime)) errors.returnTime = "Choose a return time.";
  else if (e.returnDate && e.returnDate === e.pickupDate && TIME.test(e.pickupTime) && e.returnTime <= e.pickupTime) errors.returnTime = "Return time must be after pickup.";
  if (!e.car) errors.car = "Select a car, or choose “Help me choose”.";
  if (e.name.length < 2) errors.name = "Please enter your name.";
  if (!isPhone(e.phone)) errors.phone = "Enter a valid 10 digit mobile number.";
  if (e.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email)) errors.email = "Check this email address.";
  return errors;
}

/** The enquiry as a readable WhatsApp message. */
export function enquiryMessage(e: Enquiry) {
  const lines = (Object.keys(FIELDS) as Field[]).filter((k) => e[k]).map((k) => `${FIELDS[k].label}: ${e[k]}`);
  return [`Booking enquiry for ${brand.name}`, ...lines].join("\n");
}

/** Browser event that opens the booking dialog, optionally pre-filled. */
export const OPEN_BOOKING = "dasd:open-booking";
export function openBooking(prefill: Partial<Enquiry> = {}) {
  window.dispatchEvent(new CustomEvent(OPEN_BOOKING, { detail: prefill }));
}
