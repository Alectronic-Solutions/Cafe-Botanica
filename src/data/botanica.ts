import type { Gathering, MenuCategory, OperatingHours } from "@/types";

export const cafeName = "Cafe Botanica";
export const cafeAddress = "118 Greenhouse Row, Old Fourth Ward";
export const cafeCity = "Atlanta";
export const cafeRegion = "GA";
export const cafePostal = "30312";
export const cafeCountry = "US";
export const cafePhone = "+14045550174";
export const established = 1974;

// Single source of truth for the deployed URL. The site is a static export
// served from GitHub Pages under the /Cafe-Botanica basePath, so the canonical
// origin and the basePath are kept separate: `siteOrigin` for metadataBase,
// `siteUrl` (origin + basePath) for anything that must be a full public URL.
export const siteOrigin = "https://alectronic-solutions.github.io";
export const sitePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = `${siteOrigin}${sitePath}`;
// Back-compat alias - the canonical public address of the cafe's site.
export const cafeUrl = siteUrl;

// The cafe keeps Atlanta time, whatever clock the visitor's phone is on.
export const cafeTimeZone = "America/New_York";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Gatherings", href: "/gatherings" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const menu: MenuCategory[] = [
  {
    name: "Morning",
    note: "Served from open until the light shifts off the counter.",
    items: [
      {
        name: "House Espresso",
        description: "Two ounces, pulled short. Cane sugar on the side.",
        price: 4,
        isAvailable: true,
      },
      {
        name: "Linen Latte",
        description: "Espresso and steamed milk, no flavoring, dusted with nutmeg.",
        contains: "milk",
        price: 6,
        tag: "house favorite",
        isAvailable: true,
      },
      {
        name: "Soft Scramble",
        description: "Three eggs, cultured butter, chives, sourdough toast.",
        contains: "egg, milk, wheat",
        price: 11,
        isAvailable: true,
      },
      {
        name: "Steel-Cut Oats",
        description: "Slow oats, stewed apple, toasted walnut, a little cream.",
        contains: "walnut, milk",
        price: 8,
        isAvailable: true,
      },
    ],
  },
  {
    name: "Midday",
    note: "Plates land between eleven and three.",
    items: [
      {
        name: "Garden Tartine",
        description: "Whipped ricotta, shaved radish, herbs, olive oil on rye.",
        contains: "milk, rye, wheat",
        price: 13,
        isAvailable: true,
      },
      {
        name: "Lentil Bowl",
        description: "Braised lentils, roasted carrot, yogurt, charred lemon.",
        contains: "milk",
        price: 14,
        isAvailable: true,
      },
      {
        name: "Pressed Ham",
        description: "Country ham, gruyere, grain mustard, pickled onion.",
        contains: "pork, milk, mustard, wheat",
        price: 13,
        isAvailable: true,
      },
      {
        name: "Market Soup",
        description: "Whatever the farm sent that morning. Ask the counter.",
        price: 9,
        isAvailable: true,
      },
    ],
  },
  {
    name: "Bakery",
    note: "Baked overnight. When it runs out, it runs out.",
    items: [
      {
        name: "Cardamom Bun",
        description: "Laminated dough, ground cardamom, pearl sugar.",
        contains: "wheat, milk, egg",
        price: 5,
        tag: "sells out early",
        isAvailable: true,
      },
      {
        name: "Apple Crumble Pie",
        description: "Tart apples, oat and brown sugar crumble, by the slice.",
        contains: "wheat, milk",
        price: 6,
        isAvailable: true,
      },
      {
        name: "Seeded Loaf",
        description: "Whole grain, long ferment, sunflower and flax. Whole or half.",
        contains: "wheat, seeds",
        price: 9,
        isAvailable: true,
      },
      {
        name: "Dark Cookie",
        description: "Rye flour, bittersweet chocolate, flaked salt.",
        contains: "rye, milk, egg",
        price: 4,
        isAvailable: true,
      },
    ],
  },
  {
    name: "Botanicals",
    note: "Steeped, pressed, and shaken. None of it is coffee.",
    items: [
      {
        name: "Nettle Tea",
        description: "Stinging nettle and mint, steeped seven minutes.",
        price: 5,
        isAvailable: true,
      },
      {
        name: "Tonic & Shrub",
        description: "House berry shrub, tonic, rosemary, over ice.",
        price: 7,
        isAvailable: true,
      },
      {
        name: "Chamomile Soda",
        description: "Cold-steeped chamomile, lemon, light fizz.",
        price: 6,
        isAvailable: true,
      },
      {
        name: "Greenhouse Cordial",
        description: "Seasonal flower cordial cut with sparkling water.",
        price: 7,
        isAvailable: true,
      },
    ],
  },
];

/** One gathering a month on the third Thursday, in this order, all year round. */
const evenings: Omit<Gathering, "date">[] = [
  {
    title: "Cordial Workshop",
    time: "18:30",
    seats: 10,
    price: 38,
    detail: "Build a flower cordial at the counter and take a bottle home.",
  },
  {
    title: "Single-Origin Tasting",
    time: "18:30",
    seats: 12,
    price: 24,
    detail: "Four roasts from one Ethiopian farm, poured side by side.",
  },
  {
    title: "Bread & Butter Supper",
    time: "19:00",
    seats: 16,
    price: 45,
    detail: "A long table, three loaves, cultured butter, and soup.",
  },
];

/** The next `count` evenings, counted from the day the site is built. */
export function nextGatherings(from: Date, count = 3): Gathering[] {
  const today = from.toISOString().slice(0, 10);
  const out: Gathering[] = [];
  for (let n = 0; out.length < count; n++) {
    const first = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth() + n, 1));
    const thirdThursday = 1 + ((4 - first.getUTCDay() + 7) % 7) + 14;
    first.setUTCDate(thirdThursday);
    const date = first.toISOString().slice(0, 10);
    if (date > today) out.push({ ...evenings[first.getUTCMonth() % 3], date });
  }
  return out;
}

export const hours: OperatingHours = {
  schedule: [
    { day: "Mon", open: "07:00", close: "15:00" },
    { day: "Tue", open: "07:00", close: "15:00" },
    { day: "Wed", open: "07:00", close: "15:00" },
    { day: "Thu", open: "07:00", close: "18:00" },
    { day: "Fri", open: "07:00", close: "18:00" },
    { day: "Sat", open: "08:00", close: "18:00" },
    { day: "Sun", open: null, close: null },
  ],
  note: "Kitchen closes thirty minutes before the room does.",
};

/** The things people ring up to ask. */
export const visit = [
  { q: "Parking", a: "Free on Greenhouse Row until 9 am, metered after. There is a bike rack by the door." },
  { q: "Getting in", a: "One level entrance, no step. The restroom has grab rails and room to turn a wheelchair." },
  { q: "Laptops and dogs", a: "Laptops are fine until eleven. Dogs are fine on the bench outside." },
  { q: "Whole loaves and pies", a: "Ring by noon and we hold one for the next morning." },
  { q: "Paying", a: "Card, phone, or cash." },
] as const;

export const allergyNote =
  "We bake and cook with wheat, milk, eggs, and nuts in one small kitchen, so we can't promise any plate is free of them. Tell the counter about an allergy before you order.";
