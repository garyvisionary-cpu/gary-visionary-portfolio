export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  tags?: string[];
  image?: string;
  imageAlt?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export type DemoSiteData = {
  id: string;
  name: string;
  shortName: string;
  theme: "casa" | "copperline" | "saguaro" | "kuro" | "suncrest";
  neighborhood: string;
  eyebrow: string;
  headline: string;
  lede: string;
  image: string;
  imageAlt: string;
  action: "bag" | "reserve";
  actionLabel: string;
  bagTitle: string;
  categories: MenuCategory[];
  signatureIds: string[];
  storyTitle: string;
  story: string;
  atmosphere: string[];
  catering?: { title: string; copy: string };
  address: string;
  phone: string;
  hours: string[];
};

export const demoSites: DemoSiteData[] = [
  {
    id: "casa-solis",
    name: "Casa Solis Taqueria",
    shortName: "Casa Solis",
    theme: "casa",
    neighborhood: "Gilbert, AZ · Heritage District",
    eyebrow: "Gilbert, AZ · Heritage District",
    headline: "Late-night tacos, handmade daily.",
    lede: "Mesquite-grilled carne asada, hand-pressed tortillas, and loaded fries a short walk from the Heritage District.",
    image: "/assets/casa-solis.jpg",
    imageAlt: "Casa Solis Taqueria concept homepage with street tacos and carne asada fries",
    action: "bag",
    actionLabel: "Pickup Order",
    bagTitle: "Pickup bag",
    categories: [
      {
        id: "tacos",
        label: "Street Tacos",
        items: [
          {
            id: "casa-birria",
            name: "Crispy Birria Queso Tacos",
            description: "Three crisp birria tacos with melted cheese, onion, cilantro, and a cup of consomé.",
            price: 14.5,
            tags: ["House Favorite"],
            image: "/images/dishes/casa-solis-birria-tacos.jpg",
            imageAlt: "Crispy birria queso tacos with consomé, onion, cilantro, and lime",
          },
          {
            id: "casa-asada",
            name: "Carne Asada Taco",
            description: "Mesquite-grilled steak, onion, cilantro, and salsa verde on a hand-pressed tortilla.",
            price: 4.25,
            tags: ["House Favorite"],
          },
          {
            id: "casa-pastor",
            name: "Al Pastor Taco",
            description: "Chile-marinated pork, pineapple, onion, and cilantro.",
            price: 4.0,
            tags: ["Spicy"],
          },
          {
            id: "casa-carnitas",
            name: "Carnitas Taco",
            description: "Slow-cooked pork, pickled onion, and salsa roja.",
            price: 4.0,
            tags: ["House Favorite"],
          },
          {
            id: "casa-fish",
            name: "Baja Fish Taco",
            description: "Crisp fish, cabbage, lime crema, and pico de gallo.",
            price: 4.75,
          },
        ],
      },
      {
        id: "plates",
        label: "Sonoran Plates",
        items: [
          {
            id: "casa-asada-plate",
            name: "Wood-Grilled Carne Asada Plate",
            description: "Mesquite-grilled steak with guacamole, elote, a roasted chile, salsa, and warm tortillas.",
            price: 16.95,
            tags: ["House Favorite"],
            image: "/images/dishes/casa-solis-carne-asada.jpg",
            imageAlt: "Wood-grilled carne asada plate with guacamole, elote, chile, and tortillas",
          },
          {
            id: "casa-fries",
            name: "Carne Asada Fries",
            description: "Hand-cut fries, asada, cheese, guacamole, crema, and pico.",
            price: 13.5,
            tags: ["House Favorite"],
          },
          {
            id: "casa-dog",
            name: "Sonoran Hot Dog",
            description: "Bacon-wrapped dog, beans, onion, tomato, mayo, and mustard.",
            price: 8.5,
          },
          {
            id: "casa-nachos",
            name: "Loaded Nachos",
            description: "Chips, asada or beans, cheese, jalapeño, and crema.",
            price: 11.0,
            tags: ["Vegetarian option"],
          },
        ],
      },
      {
        id: "aguas",
        label: "Aguas Frescas & Sides",
        items: [
          {
            id: "casa-aguas-trio",
            name: "House Aguas Frescas Trio",
            description: "Jamaica, horchata, and cucumber-lime, served cold.",
            price: 4.75,
            tags: ["Vegetarian"],
            image: "/images/dishes/casa-solis-aguas-frescas.jpg",
            imageAlt: "House aguas frescas trio of jamaica, horchata, and cucumber-lime",
          },
          {
            id: "casa-horchata",
            name: "Horchata",
            description: "Cinnamon rice drink, served cold.",
            price: 4.0,
            tags: ["Vegetarian"],
          },
          {
            id: "casa-jamaica",
            name: "Jamaica",
            description: "Tart hibiscus agua fresca.",
            price: 4.0,
            tags: ["Vegetarian"],
          },
          {
            id: "casa-guac",
            name: "Chips & Guacamole",
            description: "Warm chips and guacamole made through the night.",
            price: 6.5,
            tags: ["Vegetarian"],
          },
        ],
      },
    ],
    signatureIds: ["casa-birria", "casa-asada-plate", "casa-aguas-trio"],
    storyTitle: "A Heritage District counter that stays open late.",
    story:
      "Casa Solis is a Gilbert Heritage District taqueria built around the after-work and late-night crowd. The room is warm adobe and espresso wood, the tortillas are pressed to order, and the menu stays short enough to read from the sidewalk.",
    atmosphere: ["Hand-pressed tortillas", "Open until 2 AM", "Walk-up counter in the Heritage District"],
    catering: {
      title: "Taco trays for Heritage District offices",
      copy: "Demo catering trays start at $68 for a dozen street tacos, with aguas frescas and chips packed separately. This callout is part of the concept site.",
    },
    address: "86 N Gilbert Road, Gilbert, AZ 85234",
    phone: "(480) 555-0118",
    hours: ["Daily 11:00 AM – 2:00 AM"],
  },
  {
    id: "copperline",
    name: "Copperline Smashburgers",
    shortName: "Copperline",
    theme: "copperline",
    neighborhood: "Queen Creek, AZ · Town Center",
    eyebrow: "Queen Creek, AZ · Town Center",
    headline: "Crispy edges. Melted cheddar. Zero shortcuts.",
    lede: "Double-seared Arizona beef smashburgers, hand-cut fries, and prickly pear shakes for a quick Queen Creek stop.",
    image: "/assets/copperline-smashburgers.jpg",
    imageAlt: "Copperline Smashburgers concept homepage with a double smashburger and fries",
    action: "bag",
    actionLabel: "Order Ahead",
    bagTitle: "Order ahead bag",
    categories: [
      {
        id: "burgers",
        label: "Smashburgers",
        items: [
          {
            id: "copper-double-smash",
            name: "The Copperline Double Smash",
            description: "Two smashed Arizona beef patties, cheddar, pickles, onion, and house sauce.",
            price: 12.5,
            tags: ["House Favorite"],
            image: "/images/dishes/copperline-double-smash.jpg",
            imageAlt: "The Copperline Double Smash with melted cheddar, pickles, and house sauce",
          },
          {
            id: "copper-double",
            name: "Copperline Double",
            description: "Two smashed Arizona beef patties, cheddar, pickles, onion, and house sauce.",
            price: 12.5,
            tags: ["House Favorite"],
          },
          {
            id: "copper-chile",
            name: "Green Chile Smash",
            description: "Double patty, roasted green chile, pepper jack, and crispy onion.",
            price: 13.25,
            tags: ["Spicy"],
          },
          {
            id: "copper-swiss",
            name: "Mushroom Swiss Smash",
            description: "Double patty, Swiss, sautéed mushrooms, and garlic aioli.",
            price: 12.75,
          },
        ],
      },
      {
        id: "sides",
        label: "Crispy Sides",
        items: [
          {
            id: "copper-loaded-fries",
            name: "Loaded Copper Cheddar Fries",
            description: "Hand-cut fries with copper cheddar sauce, jalapeño, and a sweet-spicy drizzle.",
            price: 7.95,
            tags: ["Vegetarian", "House Favorite"],
            image: "/images/dishes/copperline-loaded-fries.jpg",
            imageAlt: "Loaded Copper Cheddar Fries with cheddar sauce and jalapeño",
          },
          {
            id: "copper-fries",
            name: "Hand-Cut Fries",
            description: "Golden, crisp, and never frozen.",
            price: 4.5,
            tags: ["Vegetarian"],
          },
          {
            id: "copper-cheese",
            name: "Cheese Fries",
            description: "Hand-cut fries with cheddar sauce and green onion.",
            price: 6.0,
            tags: ["Vegetarian"],
          },
          {
            id: "copper-rings",
            name: "Onion Rings",
            description: "Thick-cut rings with copper sauce.",
            price: 5.5,
            tags: ["Vegetarian"],
          },
        ],
      },
      {
        id: "shakes",
        label: "Shakes & Sodas",
        items: [
          {
            id: "copper-caramel-shake",
            name: "Salted Caramel Vanilla Bean Shake",
            description: "Vanilla bean ice cream, salted caramel, and whipped cream.",
            price: 6.5,
            tags: ["Vegetarian"],
            image: "/images/dishes/copperline-milkshake.jpg",
            imageAlt: "Salted caramel vanilla bean shake with whipped cream",
          },
          {
            id: "copper-prickly",
            name: "Prickly Pear Shake",
            description: "Cool, creamy, and made for Queen Creek.",
            price: 6.5,
            tags: ["House Favorite", "Vegetarian"],
          },
          {
            id: "copper-vanilla",
            name: "Vanilla Shake",
            description: "Classic vanilla with whipped cream.",
            price: 5.5,
            tags: ["Vegetarian"],
          },
          {
            id: "copper-soda",
            name: "Mexican Coke",
            description: "Glass bottle, served ice cold.",
            price: 3.0,
            tags: ["Vegetarian"],
          },
        ],
      },
    ],
    signatureIds: ["copper-double-smash", "copper-loaded-fries", "copper-caramel-shake"],
    storyTitle: "A Queen Creek counter built for a fast, hot burger.",
    story:
      "Copperline is a Queen Creek Town Center diner: charcoal walls, copper trim, and a short board of smashburgers. Guests order ahead, grab a shake, and eat in the booths or take the bag to the car.",
    atmosphere: ["Arizona beef, smashed fresh", "Hand-cut fries", "Prickly pear shakes"],
    address: "18420 E Queen Creek Road, Queen Creek, AZ 85142",
    phone: "(480) 555-0164",
    hours: ["Daily 11:00 AM – 9:00 PM"],
  },
  {
    id: "saguaro",
    name: "Saguaro Wood-Fired Pizza",
    shortName: "Saguaro Pizza",
    theme: "saguaro",
    neighborhood: "Scottsdale, AZ · Old Town Scottsdale",
    eyebrow: "Scottsdale, AZ · Old Town Scottsdale",
    headline: "72-hour sourdough. 900-degree desert fire.",
    lede: "Blistered artisan pies with Arizona wildflower hot honey, fresh burrata, and a patio made for Old Town evenings.",
    image: "/assets/saguaro-pizza.jpg",
    imageAlt: "Saguaro Wood-Fired Pizza concept homepage with a pepperoni pie and hot honey",
    action: "reserve",
    actionLabel: "Reserve a Table",
    bagTitle: "Reservation",
    categories: [
      {
        id: "pies",
        label: "Wood-Fired Pies",
        items: [
          {
            id: "saguaro-margherita-signature",
            name: "Blistered Sourdough Margherita",
            description: "72-hour sourdough, tomato, mozzarella, olive oil, and basil, blistered in the wood oven.",
            price: 16.0,
            tags: ["Vegetarian"],
            image: "/images/dishes/saguaro-margherita-pizza.jpg",
            imageAlt: "Blistered sourdough margherita pizza with tomato, mozzarella, and basil",
          },
          {
            id: "saguaro-hot-honey-pepperoni",
            name: "Sonoran Hot Honey Pepperoni",
            description: "Pepperoni, mozzarella, and Arizona wildflower hot honey on a blistered crust.",
            price: 19.5,
            tags: ["House Favorite", "Spicy"],
            image: "/images/dishes/saguaro-hot-honey-pizza.jpg",
            imageAlt: "Sonoran hot honey pepperoni pizza with burrata and herbs",
          },
          {
            id: "saguaro-pepperoni",
            name: "Old Town Pepperoni",
            description: "72-hour sourdough, tomato, mozzarella, pepperoni, and basil.",
            price: 18.0,
            tags: ["House Favorite"],
          },
          {
            id: "saguaro-honey",
            name: "Hot Honey Burrata",
            description: "Burrata, Arizona wildflower hot honey, and local basil.",
            price: 19.0,
            tags: ["Vegetarian", "Spicy"],
          },
          {
            id: "saguaro-margherita",
            name: "Desert Margherita",
            description: "Tomato, mozzarella, olive oil, and basil.",
            price: 16.0,
            tags: ["Vegetarian"],
          },
          {
            id: "saguaro-veg",
            name: "Garden Pie",
            description: "Roasted squash, onion, mushroom, and goat cheese.",
            price: 17.0,
            tags: ["Vegetarian"],
          },
        ],
      },
      {
        id: "starters",
        label: "Starters & Salads",
        items: [
          {
            id: "saguaro-burrata-plate",
            name: "Heirloom Tomato & Burrata Plate",
            description: "Heirloom tomatoes, creamy burrata, olive oil, and torn basil.",
            price: 14.0,
            tags: ["Vegetarian", "House Favorite"],
            image: "/images/dishes/saguaro-burrata-salad.jpg",
            imageAlt: "Heirloom tomato and burrata plate with olive oil and basil",
          },
          {
            id: "saguaro-burrata",
            name: "Burrata & Hot Honey",
            description: "Creamy burrata, grilled bread, and wildflower honey.",
            price: 12.0,
            tags: ["Vegetarian", "House Favorite"],
          },
          {
            id: "saguaro-caesar",
            name: "Little Gem Caesar",
            description: "Little gem, parmesan, lemon, and sourdough crumb.",
            price: 11.0,
            tags: ["Vegetarian"],
          },
          {
            id: "saguaro-meatballs",
            name: "Wood-Fired Meatballs",
            description: "Beef and pork meatballs, tomato, and ricotta.",
            price: 10.0,
          },
        ],
      },
      {
        id: "drinks",
        label: "Local Drafts & Wine",
        items: [
          {
            id: "saguaro-draft",
            name: "Arizona Draft",
            description: "Rotating local lager or pale ale.",
            price: 7.0,
          },
          {
            id: "saguaro-red",
            name: "House Red",
            description: "A glass of the current red.",
            price: 9.0,
          },
          {
            id: "saguaro-sparkling",
            name: "Sparkling Water",
            description: "Chilled bottle for the patio.",
            price: 4.0,
            tags: ["Vegetarian"],
          },
        ],
      },
    ],
    signatureIds: ["saguaro-margherita-signature", "saguaro-hot-honey-pepperoni", "saguaro-burrata-plate"],
    storyTitle: "An Old Town patio built around the oven.",
    story:
      "Saguaro is an Old Town Scottsdale pizzeria. The room is stone, olive, and ember red, the pies are blistered to order, and the patio is the reason people stay for a second draft.",
    atmosphere: ["72-hour sourdough", "Patio dining", "Arizona wildflower hot honey"],
    address: "7012 E 5th Avenue, Scottsdale, AZ 85251",
    phone: "(480) 555-0196",
    hours: ["Daily 11:00 AM – 9:00 PM", "Patio open with the dining room"],
  },
  {
    id: "kuro-mesa",
    name: "Kuro Mesa Ramen",
    shortName: "Kuro Mesa",
    theme: "kuro",
    neighborhood: "Mesa, AZ · Dobson Rd Asian District",
    eyebrow: "Mesa, AZ · Dobson Rd Asian District",
    headline: "18-hour broth, crafted in Mesa's Asian District.",
    lede: "Rich tonkotsu, house-pulled noodles, crispy pork gyoza, and cold-whisked matcha on Dobson Road.",
    image: "/assets/kuro-mesa-ramen.jpg",
    imageAlt: "Kuro Mesa Ramen concept homepage with a bowl of tonkotsu ramen",
    action: "bag",
    actionLabel: "Pickup Order",
    bagTitle: "Pickup bag",
    categories: [
      {
        id: "ramen",
        label: "Signature Ramen",
        items: [
          {
            id: "kuro-black-garlic",
            name: "Black Garlic Tonkotsu Ramen",
            description: "18-hour pork broth, black garlic oil, chashu, egg, scallion, and nori.",
            price: 16.5,
            tags: ["Pork broth", "House Favorite"],
            image: "/images/dishes/kuro-tonkotsu-ramen.jpg",
            imageAlt: "Black garlic tonkotsu ramen with chashu, egg, scallion, and nori",
          },
          {
            id: "kuro-spicy-miso-signature",
            name: "Fiery Red Spicy Miso Ramen",
            description: "Red miso broth, chili oil, corn, ground pork, and scallion.",
            price: 17.0,
            tags: ["Miso", "Spicy", "Hot"],
            image: "/images/dishes/kuro-spicy-miso-ramen.jpg",
            imageAlt: "Fiery red spicy miso ramen with chili oil and scallion",
          },
          {
            id: "kuro-tonkotsu",
            name: "Kuro Tonkotsu",
            description: "18-hour pork broth, chashu, egg, scallion, and nori.",
            price: 16.0,
            tags: ["Pork broth", "Mild", "House Favorite"],
          },
          {
            id: "kuro-miso",
            name: "Spicy Miso",
            description: "Miso broth, chili oil, corn, and ground pork.",
            price: 15.5,
            tags: ["Miso", "Spicy", "Hot"],
          },
          {
            id: "kuro-shoyu",
            name: "Clear Shoyu",
            description: "Soy broth, chicken, bamboo, and scallion.",
            price: 15.0,
            tags: ["Shoyu", "Light"],
          },
        ],
      },
      {
        id: "plates",
        label: "Small Plates & Bao",
        items: [
          {
            id: "kuro-pork-bao",
            name: "Glazed Pork Belly Bao Buns",
            description: "Steamed buns with glazed pork belly, cucumber, and hoisin.",
            price: 10.5,
            tags: ["House Favorite"],
            image: "/images/dishes/kuro-pork-bao.jpg",
            imageAlt: "Glazed pork belly bao buns with cucumber and hoisin",
          },
          {
            id: "kuro-gyoza",
            name: "Pork Gyoza",
            description: "Six crisp dumplings with dipping sauce.",
            price: 8.0,
            tags: ["House Favorite"],
          },
          {
            id: "kuro-bao",
            name: "Chashu Bao",
            description: "Two steamed buns, pork belly, cucumber, and hoisin.",
            price: 7.5,
          },
          {
            id: "kuro-edamame",
            name: "Chili Crisp Edamame",
            description: "Warm edamame tossed with chili crisp and salt.",
            price: 5.5,
            tags: ["Vegetarian", "Spicy"],
          },
        ],
      },
      {
        id: "drinks",
        label: "Drinks & Matcha",
        items: [
          {
            id: "kuro-matcha",
            name: "Cold-Whisked Matcha",
            description: "Ceremonial matcha, whisked to order.",
            price: 5.5,
            tags: ["Vegetarian", "House Favorite"],
          },
          {
            id: "kuro-ramune",
            name: "Ramune",
            description: "Original or strawberry.",
            price: 3.5,
            tags: ["Vegetarian"],
          },
          {
            id: "kuro-tea",
            name: "Iced Green Tea",
            description: "Unsweetened, served cold.",
            price: 3.0,
            tags: ["Vegetarian"],
          },
        ],
      },
    ],
    signatureIds: ["kuro-black-garlic", "kuro-spicy-miso-signature", "kuro-pork-bao"],
    storyTitle: "A Dobson Road room for broth, noodles, and a late bowl.",
    story:
      "Kuro Mesa is a ramen counter in Mesa's Asian District. The room is ink black and warm wood, the broth simmers for 18 hours, and pickup guests can order a bowl without waiting on the walk-in list.",
    atmosphere: ["18-hour tonkotsu", "House-pulled noodles", "Cold-whisked matcha"],
    address: "1660 S Dobson Road, Mesa, AZ 85202",
    phone: "(480) 555-0133",
    hours: ["Daily 11:30 AM – 9:30 PM"],
  },
  {
    id: "suncrest",
    name: "Suncrest Bakery & Roasters",
    shortName: "Suncrest",
    theme: "suncrest",
    neighborhood: "Chandler, AZ · Downtown Chandler",
    eyebrow: "Chandler, AZ · Downtown Chandler",
    headline: "Warm from the oven. Roasted in Chandler.",
    lede: "Flaky laminated croissants, Sonoran breakfast burritos, and small-batch coffee every morning at 6 AM.",
    image: "/assets/suncrest-bakery.jpg",
    imageAlt: "Suncrest Bakery and Roasters concept homepage with croissants, a breakfast burrito, and coffee",
    action: "bag",
    actionLabel: "Morning Pickup",
    bagTitle: "Morning pickup bag",
    categories: [
      {
        id: "pastries",
        label: "Morning Pastries",
        items: [
          {
            id: "sun-signature-croissants",
            name: "Butter & Pistachio-Almond Croissants",
            description: "A butter croissant beside a pistachio-almond croissant, baked through the morning.",
            price: 5.25,
            tags: ["House Favorite", "Vegetarian"],
            image: "/images/dishes/suncrest-croissants.jpg",
            imageAlt: "Butter and pistachio-almond croissants on a bakery plate",
          },
          {
            id: "sun-berry-tart",
            name: "Vanilla Bean Fresh Berry Tart",
            description: "Vanilla bean pastry cream, fresh berries, and a crisp tart shell.",
            price: 7.5,
            tags: ["Vegetarian"],
            image: "/images/dishes/suncrest-berry-tart.jpg",
            imageAlt: "Vanilla bean fresh berry tart with pastry cream",
          },
          {
            id: "sun-croissant",
            name: "Butter Croissant",
            description: "Laminated dough, baked throughout the morning.",
            price: 4.25,
            tags: ["House Favorite", "Vegetarian"],
          },
          {
            id: "sun-almond",
            name: "Almond Croissant",
            description: "Twice-baked with almond cream and toasted almonds.",
            price: 5.0,
            tags: ["Vegetarian"],
          },
          {
            id: "sun-burrito",
            name: "Sonoran Breakfast Burrito",
            description: "Egg, potato, cheese, and green chile in a warm tortilla.",
            price: 8.5,
            tags: ["Spicy"],
          },
        ],
      },
      {
        id: "coffee",
        label: "Espresso & Pour-Over",
        items: [
          {
            id: "sun-latte-pourover",
            name: "Oat Rosetta Latte & Single-Origin Pour-Over",
            description: "An oat milk latte with rosetta art, paired with a single-origin pour-over.",
            price: 5.75,
            tags: ["Vegetarian", "House Favorite"],
            image: "/images/dishes/suncrest-latte-pourover.jpg",
            imageAlt: "Oat rosetta latte beside a single-origin pour-over",
          },
          {
            id: "sun-latte",
            name: "Latte",
            description: "Espresso and steamed milk from the Downtown Chandler bar.",
            price: 5.25,
            tags: ["Vegetarian"],
          },
          {
            id: "sun-pour",
            name: "Pour-Over",
            description: "Single-origin coffee, brewed to order.",
            price: 4.5,
            tags: ["Vegetarian"],
          },
          {
            id: "sun-cold",
            name: "Cold Brew",
            description: "Slow-steeped and served over ice.",
            price: 4.75,
            tags: ["Vegetarian"],
          },
        ],
      },
      {
        id: "cakes",
        label: "Whole Cakes & Pre-Orders",
        items: [
          {
            id: "sun-olive",
            name: "Olive Oil Cake",
            description: "Whole cake, ready the next morning with a demo pre-order.",
            price: 32.0,
            tags: ["Vegetarian", "Pre-order"],
          },
          {
            id: "sun-citrus",
            name: "Citrus Olive Oil Cake",
            description: "Whole cake with orange glaze. Pre-order for morning pickup.",
            price: 34.0,
            tags: ["Vegetarian", "Pre-order"],
          },
          {
            id: "sun-box",
            name: "Pastry Box of Six",
            description: "Baker's choice of morning pastries.",
            price: 24.0,
            tags: ["Pre-order"],
          },
        ],
      },
    ],
    signatureIds: ["sun-signature-croissants", "sun-latte-pourover", "sun-berry-tart"],
    storyTitle: "A Downtown Chandler bakery that opens before the heat.",
    story:
      "Suncrest is a Downtown Chandler bakery and coffee bar. The room is linen, espresso, and sage, the croissants are laminated in small batches, and morning guests can reserve pickup before 6 AM.",
    atmosphere: ["Open 6 AM daily", "Small-batch roasting", "Neighborhood baked daily"],
    address: "22 W Boston Street, Chandler, AZ 85225",
    phone: "(480) 555-0106",
    hours: ["Daily 6:00 AM – 2:00 PM"],
  },
];

export function getDemoSite(id: string) {
  return demoSites.find((site) => site.id === id) ?? null;
}

export function getSignatureDishes(site: DemoSiteData) {
  const items = site.categories.flatMap((category) => category.items);
  return site.signatureIds
    .map((id) => items.find((item) => item.id === id))
    .filter((item): item is MenuItem => Boolean(item));
}

export function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}
