// MeridianGrid, until the client confirms. Client: +91 94742 32207, WhatsApp +91 76950 43342
export const PHONE = "+91 80004 03090";
export const PHONE_HREF = "tel:+918000403090";
export const EMAIL = "bookandamantropico@gmail.com";
export const EMAIL_2 = "inquiry@andamantropico.com";
export const ADDRESS =
  "Shop No. 5, Tamizhar Sangam Building, Phongychoung, Port Blair, Andaman and Nicobar Islands 744101";
export const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Andaman Tropico, ${ADDRESS}`)}`;
export const REVIEWS_HREF = "https://www.google.com/search?q=andaman+tropico+reviews";

export const whatsapp = (text: string) =>
  `https://wa.me/918000403090?text=${encodeURIComponent(text)}`;

export const NAV = [
  ["Islands", "#islands"],
  ["Packages", "#packages"],
  ["Activities", "#activities"],
  ["Reviews", "#reviews"],
  ["Travel tips", "#tips"],
] as const;

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Ordered north to south, the way they sit on the map. */
export const ISLANDS = [
  { name: "Diglipur", img: "diglipur", text: "Walk the sandbar that joins the twin islands of Ross and Smith.", alt: "Aerial view of a white sandbar curving through turquoise water" },
  { name: "Mayabunder", img: "mayabunder", text: "Quiet bays and rocky shores, far from the crowds.", alt: "Red-roofed pavilion on the rocks at the water's edge" },
  { name: "Rangat", img: "rangat", text: "Follow the Dhani Nallah boardwalk through the mangroves to the sea.", alt: "Wooden entrance to the Dhani Nallah mangrove walkway" },
  { name: "Baratang", img: "baratang", text: "Ride a boat up a mangrove creek, then walk to the limestone caves.", alt: "Tall limestone formations lit inside a cave" },
  { name: "Swaraj Dweep", aka: "Havelock Island", img: "swaraj-dweep", text: "Home of Radhanagar Beach, and snorkelling at Elephant Beach.", alt: "White sand and forest at Radhanagar Beach" },
  { name: "Shaheed Dweep", aka: "Neil Island", img: "shaheed-dweep", text: "See the natural rock bridge, then slow down at Laxmanpur and Bharatpur beaches.", alt: "Natural rock arch on the shore of Neil Island" },
  { name: "Port Blair", aka: "Sri Vijaya Puram", img: "port-blair", text: "Where you land, and where the Cellular Jail tells its story.", alt: "Path beside a wing of the Cellular Jail" },
  { name: "Hutbay", aka: "Little Andaman", img: "hutbay", text: "A striped lighthouse and long, empty beaches in the far south.", alt: "Black and white striped lighthouse among palm trees" },
];

export const STAYS = ["3 nights, 4 days", "4 nights, 5 days", "5 nights, 6 days", "6 nights, 7 days"];

export const PACKAGES = [
  { type: "Holiday", img: "holiday", alt: "Outrigger boat on clear water beside a palm-covered island", line: "The classic first trip: beaches, history and time to breathe.", names: ["Amazing Andaman", "Enchanting Andaman", "Alluring Andaman", "Blissful Andaman"] },
  { type: "Honeymoon", img: "honeymoon-beach", alt: "Smiling couple by the sea, one carrying the other", line: "Sunsets, quiet beaches and a plan with room for just the two of you.", names: ["Honeymoon Delight", "Honeymoon Escape", "Romantic Escape", "Island Walkaround"] },
  { type: "Family", img: "family", alt: "Family of five sitting on a beach with their arms raised", line: "An easy pace, with something for the children and the grandparents.", names: ["Family Adventure", "Family Getaway", "Family Escape", "Family Vista"] },
  { type: "Adventure", img: "adventure", alt: "Scuba diver above a coral reef full of orange fish", line: "Scuba, sea walks and open water, for people who can't sit still.", names: ["Dive Into Ocean", "Adventures Alive", "Ocean Escape", "Madness Unleashed"] },
  { type: "Solo", img: "solo", alt: "Traveller with a backpack looking out over misty hills", line: "Your own pace, with a local team one call away.", names: ["Solo Seekers", "Lone Traveller", "Solo Escape", "Solo Adventures"] },
];

export const ACTIVITIES = [
  { zone: "Above the water", items: [
    { name: "Parasailing", price: "3,000", img: "parasailing", alt: "Two people in life jackets taking a selfie while parasailing" },
  ] },
  { zone: "On the water", items: [
    { name: "Jet ski ride", price: "600", img: "jet-ski", alt: "Couple riding a jet ski" },
    { name: "Dolphin boat ride", price: "2,100", img: "dolphin-boat", alt: "Dolphin-shaped glass-bottom boat on calm sea" },
    { name: "Kayaking", price: "3,500", img: "kayaking", alt: "Kayakers paddling through mangroves" },
  ] },
  { zone: "Under the water", items: [
    { name: "Snorkelling", price: "1,000", img: "snorkeling", alt: "Snorkeller floating over a shallow reef" },
    { name: "Semi-submarine", price: "2,100", img: "semi-submarine", alt: "Semi-submarine with viewing windows below the waterline" },
    { name: "Sea walk", price: "3,500", img: "sea-walk", alt: "Three people in sea walk helmets surrounded by striped fish" },
    { name: "Scuba diving", price: "3,500", img: "scuba", alt: "Scuba diver giving the OK sign underwater" },
  ] },
];

/** Excerpts from the reviews published on the current website. */
export const REVIEWS = [
  { name: "Anumeh Anshul", quote: "This team is so professional and social that you will feel like you are travelling with your friend. Trip was so systematic and well organized from day 1." },
  { name: "Prachi Srivastava", quote: "Right from our arrival to planning all the activities, the entire process was very seamlessly managed. The response time for everything was amazing." },
  { name: "Pankti Doshi", quote: "Our experience has been very nice. Mr. Sudip, he has guided us and given true suggestions for any questions." },
  { name: "Koel Roychowdhury", quote: "It was a once in a lifetime experience made memorable by Andaman Tropico." },
];

export const FAQS = [
  { q: "How many days do I need?", a: "Plan for 5 to 7 days to see Port Blair, Havelock and Neil Island comfortably. Add a day or two if you want the limestone caves at Baratang or the quieter islands further north." },
  { q: "Do I need a passport?", a: "Indian citizens don't. You only need a valid government photo ID. Foreign nationals need a passport and an Indian visa, and some areas, including the Nicobar Islands, need a separate permit. Ask us before you book and we'll tell you what applies." },
  { q: "Which places should I not miss?", a: "Radhanagar Beach, the Cellular Jail, Ross Island, Elephant Beach, and the Mahatma Gandhi Marine National Park for snorkelling." },
  { q: "How do I get there?", a: "Fly to Veer Savarkar International Airport in Port Blair from major Indian cities. Ships also sail from Chennai, Kolkata and Visakhapatnam." },
  { q: "What should I arrange in advance?", a: "Ferry tickets, hotels and water sports, especially from October to March when the islands are busiest. We can book all of them for you." },
];
