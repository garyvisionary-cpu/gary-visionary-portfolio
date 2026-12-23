export type RestaurantExample = {
  id: string;
  name: string;
  neighborhood: string;
  cuisine: string;
  summary: string;
  image: string;
  alt: string;
  highlights: { title: string; copy: string }[];
};

export const examples: RestaurantExample[] = [
  {
    id: "casa-solis",
    name: "Casa Solis Taqueria",
    neighborhood: "Gilbert, AZ · Heritage District",
    cuisine: "Mexican",
    summary: "Late-night street tacos, hand-pressed tortillas, and loaded carne asada fries.",
    image: "/assets/casa-solis.jpg",
    alt: "Casa Solis Taqueria homepage concept with late-night tacos and carne asada fries",
    highlights: [
      {
        title: "Mobile-first ordering",
        copy: "Order Now stays visible for guests deciding in the Heritage District after dark.",
      },
      {
        title: "Neighborhood identity",
        copy: "Gilbert and the Heritage District are named in the header, not buried in a footer.",
      },
      {
        title: "Clear hours and directions",
        copy: "Open Until 2 AM and Locations sit on the homepage so late guests know the kitchen is still on.",
      },
      {
        title: "Editorial food visuals",
        copy: "Hand-pressed tortillas, carne asada, and loaded fries lead the homepage.",
      },
    ],
  },
  {
    id: "copperline",
    name: "Copperline Smashburgers",
    neighborhood: "Queen Creek, AZ · Town Center",
    cuisine: "Burgers",
    summary: "Double-seared Arizona beef smashburgers, hand-cut fries, and prickly pear shakes.",
    image: "/assets/copperline-smashburgers.jpg",
    alt: "Copperline Smashburgers homepage concept with a double smashburger and fries",
    highlights: [
      {
        title: "Mobile-first ordering",
        copy: "Order Pickup is the first action, built for a quick Queen Creek Town Center stop.",
      },
      {
        title: "Neighborhood identity",
        copy: "Queen Creek Town Center is part of the name lockup, so the spot feels local immediately.",
      },
      {
        title: "Clear hours and directions",
        copy: "Find Us stays in the header, so Queen Creek guests can get there without hunting for a map.",
      },
      {
        title: "Editorial food visuals",
        copy: "The seared patties, cheddar, and hand-cut fries carry the first screen.",
      },
    ],
  },
  {
    id: "saguaro",
    name: "Saguaro Wood-Fired Pizza",
    neighborhood: "Scottsdale, AZ · Old Town Scottsdale",
    cuisine: "Pizza",
    summary: "72-hour sourdough pies with Arizona wildflower hot honey and patio dining.",
    image: "/assets/saguaro-pizza.jpg",
    alt: "Saguaro Wood-Fired Pizza homepage concept with a pepperoni pie and hot honey",
    highlights: [
      {
        title: "Mobile-first ordering",
        copy: "Reserve a Table and Order Carryout sit side by side for patio or pickup.",
      },
      {
        title: "Neighborhood identity",
        copy: "Old Town Scottsdale is named in the header so the pizzeria reads as a neighborhood spot.",
      },
      {
        title: "Clear hours and directions",
        copy: "Reserve a Table and Order Carryout stay visible for patio guests and carryout pickups.",
      },
      {
        title: "Editorial food visuals",
        copy: "A blistered sourdough pie and hot honey give the homepage its appetite.",
      },
    ],
  },
  {
    id: "kuro-mesa",
    name: "Kuro Mesa Ramen",
    neighborhood: "Mesa, AZ · Dobson Rd Asian District",
    cuisine: "Ramen",
    summary: "18-hour tonkotsu broth, house-pulled noodles, crispy gyoza, and cold-whisked matcha.",
    image: "/assets/kuro-mesa-ramen.jpg",
    alt: "Kuro Mesa Ramen homepage concept with a bowl of tonkotsu ramen",
    highlights: [
      {
        title: "Mobile-first ordering",
        copy: "Order Online and Join Waitlist match how guests actually arrive on Dobson Road.",
      },
      {
        title: "Neighborhood identity",
        copy: "Mesa's Asian District is the headline, not a line of small print.",
      },
      {
        title: "Clear hours and directions",
        copy: "Dobson Road and Find Us sit under the hero so the location is obvious.",
      },
      {
        title: "Editorial food visuals",
        copy: "Broth, noodles, egg, and nori are lit like a studio plate.",
      },
    ],
  },
  {
    id: "suncrest",
    name: "Suncrest Bakery & Roasters",
    neighborhood: "Chandler, AZ · Downtown Chandler",
    cuisine: "Bakery",
    summary: "Flaky laminated croissants, Sonoran breakfast burritos, and small-batch coffee from 6 AM.",
    image: "/assets/suncrest-bakery.jpg",
    alt: "Suncrest Bakery and Roasters homepage concept with croissants, a breakfast burrito, and coffee",
    highlights: [
      {
        title: "Mobile-first ordering",
        copy: "Order Ahead lets morning guests reserve pastries and coffee before they arrive.",
      },
      {
        title: "Neighborhood identity",
        copy: "Downtown Chandler is part of the bakery lockup, with a warm morning feel.",
      },
      {
        title: "Clear hours and directions",
        copy: "Open 6 AM Daily and Downtown Chandler are stated on the homepage, not hidden behind a contact page.",
      },
      {
        title: "Editorial food visuals",
        copy: "Croissants, a Sonoran breakfast burrito, and latte art lead the first screen.",
      },
    ],
  },
];

export const cuisineFilters = ["All", "Mexican", "Burgers", "Pizza", "Ramen", "Bakery"] as const;
