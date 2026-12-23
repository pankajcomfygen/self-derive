export type Post = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  image: string;
  alt: string;
  intro: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
  related: { label: string; href: string }[];
};

export const posts: Post[] = [
  {
    slug: "dehradun-airport-to-rishikesh-by-car",
    title: "Dehradun Airport to Rishikesh by Car: A Simple Arrival Guide",
    description: "Driving from Dehradun Airport (Jolly Grant) to Rishikesh? See the distance, usual drive time, where to stop and how to handle parking near the ghats.",
    excerpt: "The drive is short, but the last few kilometres need a plan. Here is how to make your first hour easy.",
    date: "2026-12-23",
    image: "/images/places/rishikesh.webp",
    alt: "Lakshman Jhula suspension bridge over the Ganga in Rishikesh at sunset",
    intro: "Jolly Grant Airport is closer to Rishikesh than to central Dehradun, which makes it one of the easier airport-to-hills arrivals in north India. On a quiet day you can be near the Ganga within an hour of setting off.",
    sections: [
      { heading: "Distance and time", paragraphs: ["Rishikesh is about 20 km from the airport. In light traffic, allow 40 to 50 minutes. On long weekends and during the yatra season it can take much longer, so check a live map before you set off."] },
      { heading: "Before you leave the airport", list: ["Set your hotel or parking spot in the map, not just “Rishikesh”", "Adjust mirrors and seat before joining the main road", "Find the headlight and wiper controls while parked", "Keep small change ready for parking"] },
      { heading: "Know which side you are staying on", paragraphs: ["Rishikesh lies on both banks of the Ganga. Tapovan, Ram Jhula and Swarg Ashram sound close together, but the footbridges do not carry cars. Ask your hotel which approach road to use and whether it has parking.", "If parking is limited, leave the car once and walk. Most of the ghat area is best seen on foot."] },
      { heading: "Going on to the hills", paragraphs: ["If Rishikesh is only your first stop, fill up before you continue towards Devprayag. Leave in the morning, so you finish the mountain section in daylight."] },
    ],
    related: [
      { label: "Self drive car rental in Rishikesh", href: "/self-drive-car-rental-rishikesh" },
      { label: "Airport pickup and drop", href: "/airport-pickup-and-drop" },
    ],
  },
  {
    slug: "dehradun-to-mussoorie-self-drive-guide",
    title: "Dehradun to Mussoorie: A Self Drive Guide for First-Time Hill Drivers",
    description: "Plan a self drive trip from Dehradun or the airport to Mussoorie, with distance, timing, parking and practical advice for driving on hill bends.",
    excerpt: "A paved road, plenty of bends and a lot of weekend traffic. This is what to expect on the climb.",
    date: "2026-12-23",
    image: "/images/places/mussoorie.webp",
    alt: "Mussoorie hill town and layered ridges at dawn",
    intro: "Mussoorie is the classic first hill drive from Dehradun. The road is well used and the views start early, but the constant bends can surprise drivers who are new to the mountains.",
    sections: [
      { heading: "How far is it?", paragraphs: ["Mussoorie is about 35 km from central Dehradun and roughly 60 km from Dehradun Airport. The climb alone usually takes over an hour. Weekend and holiday queues can double that."] },
      { heading: "Driving the bends", list: ["Give way to vehicles coming uphill where the road narrows", "Sound the horn briefly before blind corners", "Stay in your lane and never overtake on a bend", "Use a low gear downhill instead of holding the brake", "Pull over fully in a safe bay for photos"] },
      { heading: "Parking in town", paragraphs: ["Mall Road has traffic restrictions and very little space. Choose a hotel with parking, or use a public car park and walk."] },
      { heading: "Which car to take", paragraphs: ["A hatchback is fine for two. For four adults with luggage, a compact SUV will feel less strained on the climb."] },
    ],
    related: [
      { label: "Self drive car rental in Dehradun", href: "/self-drive-car-rental-dehradun" },
      { label: "Compare our cars", href: "/our-cars" },
    ],
  },
  {
    slug: "uttarakhand-road-trip-checklist",
    title: "Uttarakhand Road Trip Checklist: Documents, Car Checks and Hill Driving",
    description: "A practical checklist for a self drive road trip in Uttarakhand: documents to carry, car checks at pickup, what to pack and how to plan hill days.",
    excerpt: "Ten minutes of preparation at pickup can save hours on a mountain road. Keep this list on your phone.",
    date: "2026-12-23",
    image: "/images/places/devprayag.webp",
    alt: "The Alaknanda and Bhagirathi rivers meeting at Devprayag to form the Ganga",
    intro: "Mountain days run slower than the map suggests. Good preparation is mostly about time, papers and knowing your car before the first climb.",
    sections: [
      { heading: "Documents to carry", list: ["Original driving licence for every driver", "Government photo ID", "Passport and International Driving Permit for visitors from abroad", "The car's registration, insurance and pollution papers, or their digital copies", "Yatra registration if you are visiting the Char Dham shrines"] },
      { heading: "Check the car at pickup", list: ["Tyre condition, including the spare", "Headlights, indicators, brake lights and wipers", "Jack, spanner and warning triangle", "Fuel level and odometer reading, photographed", "Existing marks on the body, recorded on video"] },
      { heading: "Plan by hours, not kilometres", paragraphs: ["A 100 km hill section can take four hours or more. Aim to stop driving before dark, keep the first day short and leave a spare half day for road works or weather.", "During the monsoon, landslides can close roads at short notice. Check local advisories each morning and do not cross flowing water."] },
      { heading: "Pack for the road", list: ["Warm layer, even in summer", "Water, snacks and any motion sickness medicine", "Offline maps for the whole route", "Phone charger and a power bank", "Cash for places without a network"] },
    ],
    related: [
      { label: "Car rental questions answered", href: "/faqs" },
      { label: "Car rental near Dehradun Airport", href: "/dehradun-airport-car-rental" },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
export const formatDate = (iso: string) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
