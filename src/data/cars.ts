export type CarCategory = "Hatchback" | "Sedan" | "SUV" | "MUV";

export type Car = {
  slug: string;
  name: string;
  category: CarCategory;
  seats: number;
  /** What the model is sold with. The variant in the fleet is confirmed on enquiry. */
  fuel: string;
  transmission: string;
  image: string;
  /** CSS object-position, when the car is off-centre in the photo. */
  imagePosition?: string;
  summary: string;
  about: string;
  goodFor: string[];
  consider: string;
  /** Commercial terms. Leave null until the owner approves them; the site then says "on enquiry". */
  pricePerDay: number | null;
  deposit: number | null;
  kmPerDay: number | null;
};

const unconfirmed = { pricePerDay: null, deposit: null, kmPerDay: null };

/** Models listed on mstomartravels.com/self-drive-cars. */
export const cars: Car[] = [
  {
    slug: "maruti-swift", name: "Maruti Swift", category: "Hatchback", seats: 5, fuel: "Petrol", transmission: "Manual or automatic", image: "/images/fleet/maruti-swift.webp",
    summary: "Small, light to drive and easy to park near the ghats.",
    about: "The Swift is the simplest way to get around Rishikesh and Dehradun. Its short length helps in market lanes and hotel parking, and it has enough pull for the climb to Mussoorie with two or three people on board.",
    goodFor: ["Couples and solo travellers", "City days in Dehradun, Rishikesh and Haridwar", "A day trip to Mussoorie with light bags"],
    consider: "The boot takes two cabin bags and a soft bag. With four adults and suitcases, look at the Dzire or a compact SUV.",
    ...unconfirmed,
  },
  {
    slug: "maruti-swift-dzire", name: "Maruti Swift Dzire", category: "Sedan", seats: 5, fuel: "Petrol or CNG", transmission: "Manual or automatic", image: "/images/fleet/maruti-dzire.webp",
    summary: "A compact sedan with a proper boot for airport luggage.",
    about: "Landing at Jolly Grant with suitcases? The Dzire keeps them in a closed boot rather than on the back seat. It is relaxed on the Haridwar highway and still small enough for town.",
    goodFor: ["Airport arrivals with check-in bags", "Highway runs to Haridwar and Dehradun", "Small families of three or four"],
    consider: "It sits lower than an SUV, so take broken stretches and unpaved parking slowly.",
    ...unconfirmed,
  },
  {
    slug: "tata-punch", name: "Tata Punch", category: "SUV", seats: 5, fuel: "Petrol or CNG", transmission: "Manual or automatic", image: "/images/fleet/tata-punch.webp",
    summary: "Hatchback size with extra ground clearance for hill roads.",
    about: "The Punch is close to a hatchback in length but rides higher, which is welcome on patched hill roads. It suits a couple who want to go beyond town without driving something large.",
    goodFor: ["Couples heading to Devprayag or Mussoorie", "First-time hill drivers who want a small car", "Narrow homestay approach roads"],
    consider: "Three adults across the back seat is a squeeze on a long day.",
    ...unconfirmed,
  },
  {
    slug: "tata-nexon", name: "Tata Nexon", category: "SUV", seats: 5, fuel: "Petrol or diesel", transmission: "Manual or automatic", image: "/images/fleet/tata-nexon.webp", imagePosition: "88% 50%",
    summary: "A compact SUV that feels settled on long climbs.",
    about: "The Nexon is a comfortable middle ground for Uttarakhand: higher than a sedan, shorter than a full-size SUV, and planted through bends. Four people can travel in it for several days without feeling cramped.",
    goodFor: ["Three to four day hill trips", "Mussoorie and Chopta road trips", "Families of four"],
    consider: "The boot is useful but not huge. Pack soft bags if all five seats are taken.",
    ...unconfirmed,
  },
  {
    slug: "mahindra-xuv300", name: "Mahindra XUV300", category: "SUV", seats: 5, fuel: "Petrol or diesel", transmission: "Manual or automatic", image: "/images/fleet/mahindra-xuv300.webp",
    summary: "A wide, strong-pulling compact SUV for loaded climbs.",
    about: "The XUV300 has a wide cabin for its class and good low-speed pull, which you notice on steep hairpins with a full car. It is a confident choice for the road beyond Rishikesh.",
    goodFor: ["Steep routes with four adults", "Devprayag, Chopta and onward", "Drivers used to a mid-size car"],
    consider: "Luggage space is smaller than in the Creta, so check your bag count first.",
    ...unconfirmed,
  },
  {
    slug: "hyundai-creta", name: "Hyundai Creta", category: "SUV", seats: 5, fuel: "Petrol or diesel", transmission: "Manual or automatic", image: "/images/fleet/hyundai-creta.webp",
    summary: "Roomy, quiet and easy to live with on a week-long trip.",
    about: "If comfort matters most, start with the Creta. It has a generous back seat, a large boot and light controls, so a long day to Nainital or the upper hills is less tiring for everyone.",
    goodFor: ["Longer family holidays", "Older passengers who want an easy seat height", "Nainital and Corbett trips"],
    consider: "It is wider than a hatchback, so allow extra care in old-town lanes.",
    ...unconfirmed,
  },
  {
    slug: "mahindra-thar", name: "Mahindra Thar", category: "SUV", seats: 4, fuel: "Petrol or diesel", transmission: "Manual or automatic", image: "/images/fleet/mahindra-thar.webp",
    summary: "The one people hire for the drive itself.",
    about: "Tall, short and full of character, the Thar makes the mountain road part of the holiday. The high seat gives a clear view over parapets and around bends.",
    goodFor: ["Couples and groups of friends", "Scenic drives around Rishikesh and Mussoorie", "Photo stops along the Ganga valley"],
    consider: "It has four seats and very little boot space with all of them in use. It is best for two people with bags.",
    ...unconfirmed,
  },
  {
    slug: "mahindra-scorpio-n", name: "Mahindra Scorpio N", category: "SUV", seats: 7, fuel: "Petrol or diesel", transmission: "Manual or automatic", image: "/images/fleet/mahindra-scorpio-n.webp",
    summary: "A full-size SUV for bigger groups and rougher roads.",
    about: "The Scorpio N carries a group with authority: a high driving position, strong pull and seating over three rows. It is a natural pick when the plan includes the upper hills.",
    goodFor: ["Groups of five or six", "Long hill routes such as Auli and Badrinath", "Drivers comfortable with a large vehicle"],
    consider: "With the third row in use there is little room for luggage. Its size also needs patience in tight towns.",
    ...unconfirmed,
  },
  {
    slug: "renault-triber", name: "Renault Triber", category: "MUV", seats: 7, fuel: "Petrol", transmission: "Manual or automatic", image: "/images/fleet/renault-triber.webp",
    summary: "Seven seats in a car barely longer than a hatchback.",
    about: "The Triber is handy when the group is large but the roads are small. The third row can be removed, so it can also work as a five-seater with a big load area.",
    goodFor: ["Families with children", "Haridwar and Rishikesh sightseeing", "Easy parking with a larger group"],
    consider: "It is happiest on plains and gentle hills. For steep climbs with seven people, choose the Innova Crysta.",
    ...unconfirmed,
  },
  {
    slug: "maruti-ertiga", name: "Maruti Ertiga", category: "MUV", seats: 7, fuel: "Petrol or CNG", transmission: "Manual or automatic", image: "/images/fleet/maruti-ertiga.webp",
    summary: "A practical family car with car-like manners.",
    about: "The Ertiga drives like a normal car but seats seven over three rows. For a family arriving on one flight, it often means one vehicle instead of two.",
    goodFor: ["Families of five or six", "Airport to Haridwar or Rishikesh stays", "Mixed city and highway days"],
    consider: "Fold the third row if you have more than three large suitcases.",
    ...unconfirmed,
  },
  {
    slug: "toyota-innova-crysta", name: "Toyota Innova Crysta", category: "MUV", seats: 7, fuel: "Diesel", transmission: "Manual or automatic", image: "/images/fleet/toyota-innova-crysta.webp",
    summary: "The long-distance choice for families and pilgrim groups.",
    about: "Few cars handle a full load over long hill days as calmly as the Innova Crysta. Wide seats and a smooth ride make it well suited to multi-day routes with parents or children.",
    goodFor: ["Six people on a multi-day route", "Char Dham road sections", "Passengers who need space and comfort"],
    consider: "It is a long vehicle. If you have only driven small cars, take some time to get used to it before the hills.",
    ...unconfirmed,
  },
];

export const categories = ["All", "Hatchback", "Sedan", "SUV", "MUV"] as const;
export const carBySlug = (slug: string) => cars.find((c) => c.slug === slug);
export const HELP_ME_CHOOSE = "Help me choose";
