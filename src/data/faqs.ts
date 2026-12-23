export type Faq = { q: string; a: string };

const documents: Faq = { q: "What documents do I need for a self drive car?", a: "Carry your original driving licence and a government photo ID such as Aadhaar or passport. Visitors from abroad should also bring their passport and an International Driving Permit with their home licence. We confirm the exact list, including any age rule, when you enquire." };
const deposit: Faq = { q: "Is there a security deposit?", a: "Ask for the deposit amount, how it is paid and when it is returned before you confirm. It can differ by car, and we would rather give you the exact figure for yours than a general one here." };
const rate: Faq = { q: "How much does a self drive car cost per day?", a: "The daily rate depends on the car, your dates and how long you need it. Send us your dates and we will reply with the rate and what it includes, so you can compare before you decide." };
const collect: Faq = { q: "Can I collect a self drive car at Dehradun Airport?", a: "Send us your flight date and arrival time. We will confirm whether the car can be handed over at Jolly Grant Airport for your timing or collected from our Nepali Farm office, and tell you about any charge first." };
const oneWay: Faq = { q: "Can I collect at the airport and return in Rishikesh?", a: "Add different pickup and drop locations to your enquiry. We will confirm whether that works for your dates." };

export const homeFaqs: Faq[] = [
  collect,
  rate,
  documents,
  { q: "Where is your office?", a: "On Haridwar Road near Ugte Restaurant, Khari Khurd, Shyampur, at Nepali Farm, Rishikesh 248140. We do not have a counter inside the airport." },
  { q: "Can I take the car to Mussoorie or the upper hills?", a: "Tell us your route when you enquire. We will confirm that the car and terms suit it, and suggest a vehicle with the right seating and ground clearance." },
];

export const airportFaqs: Faq[] = [
  { q: "Is Dehradun Airport the same as Jolly Grant Airport?", a: "Yes. Jolly Grant is the locality, and the airport code is DED. It lies between Dehradun and Rishikesh, a little closer to Rishikesh." },
  { q: "What happens if my flight is delayed?", a: "Share your flight number with your enquiry and message us as soon as you know about a delay. We will tell you how the new time affects the handover." },
  { q: "Do you have a desk inside the terminal?", a: "No. Our office is at Nepali Farm on Haridwar Road. The meeting point for an airport handover is agreed with you before you travel." },
  { q: "Should I book before I land?", a: "Yes, if you can. Checking the car, rate and documents beforehand means fewer things to sort out after your flight." },
];

export const pickupFaqs: Faq[] = [
  { q: "Is airport pickup and drop included in the rental?", a: "It depends on your timing and the car. We tell you whether a handover charge applies before you confirm." },
  oneWay,
  { q: "Can I return the car early in the morning or late at night?", a: "Tell us your departure time when you enquire, so we can agree on a handover that leaves you enough time to check in." },
];

export const rishikeshFaqs: Faq[] = [
  { q: "How do I reach Nepali Farm from Rishikesh?", a: "Nepali Farm is on Haridwar Road, on the Haridwar side of Rishikesh town. Use the directions link on this page, which opens our location in Google Maps." },
  { q: "Can I drive up to Lakshman Jhula or Ram Jhula?", a: "You can drive near them, but not across. The bridges are for people on foot, so park on the approach side and walk." },
  { q: "Do you have automatic cars in Rishikesh?", a: "Several models in our list are made with an automatic gearbox. Ask for an automatic in your enquiry and we will tell you which one is available for your dates." },
];

export const dehradunFaqs: Faq[] = [
  { q: "Can I collect the car in Dehradun city?", a: "Add your Dehradun address to the enquiry and we will confirm whether a handover there is possible, or suggest the airport or Nepali Farm instead." },
  { q: "Which car is best for Dehradun and Mussoorie?", a: "For two people a hatchback is enough. With four people and luggage, a compact SUV such as the Nexon or Creta makes the climb more comfortable." },
  { q: "Is it hard to drive from Dehradun to Mussoorie?", a: "The road is paved and busy, with a steady climb and many bends. Use low gears downhill, avoid overtaking on corners and leave early at weekends." },
];

export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: "Booking",
    items: [
      { q: "How do I book a self drive car?", a: "Send your dates, pickup point and preferred car using the form, WhatsApp or a call. We check availability and reply with the rate and terms. Your booking is confirmed only when we tell you so directly." },
      { q: "Does the form confirm my booking?", a: "No. The form sends an enquiry. We do not show live availability, so please wait for our confirmation before you rely on a car." },
      rate,
    ],
  },
  { title: "Documents and deposit", items: [documents, deposit, { q: "Can another person drive the car?", a: "Tell us before pickup if someone else will drive. We will confirm whether they can be added and what documents they need to show." }] },
  {
    title: "Pickup and return",
    items: [
      collect,
      oneWay,
      { q: "What should I check when I collect the car?", a: "Walk around the car with us and take a short video. Check the tyres, lights, wipers and spare wheel, note the fuel level and odometer, and make sure you have the car's papers and our number." },
      { q: "What if I return the car late?", a: "Call us as soon as you expect a delay. Ask about late return charges before you confirm, so you know what applies." },
    ],
  },
  {
    title: "Charges and changes",
    items: [
      { q: "Who pays for fuel, tolls and parking?", a: "Ask for the fuel policy when you book, and budget separately for tolls, parking and any entry fees on your route. We explain what your rate covers before you confirm." },
      { q: "Is there a kilometre limit?", a: "Share your route and we will tell you the daily allowance and the charge for extra kilometres for your car." },
      { q: "What if I need to cancel?", a: "Tell us as early as you can. Ask for the cancellation terms before you pay anything, as they are agreed for each booking." },
    ],
  },
];
