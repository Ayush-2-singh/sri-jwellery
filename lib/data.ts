import type { Karat, MakingCharge } from "./gold-rate";
import { productPrice } from "./gold-rate";

export type CategorySlug =
  | "necklaces"
  | "earrings"
  | "bangles"
  | "rings"
  | "mangalsutra"
  | "chains";

export type Category = {
  slug: CategorySlug;
  name: string;
  intro: string;
};

export const categories: Category[] = [
  {
    slug: "necklaces",
    name: "Necklaces",
    intro:
      "Temple motifs, layered harams and everyday pendants — weighed and priced in front of you.",
  },
  {
    slug: "earrings",
    name: "Earrings",
    intro:
      "Jhumkas, studs and chandbalis. The pair that finishes a saree, and the pair you forget you're wearing.",
  },
  {
    slug: "bangles",
    name: "Bangles & Kadas",
    intro:
      "Broad kadas and slim bangles, sized on the spot. Every gram on the bill.",
  },
  {
    slug: "rings",
    name: "Rings",
    intro:
      "Engagement and everyday rings, natural diamonds graded in writing.",
  },
  {
    slug: "mangalsutra",
    name: "Mangalsutra",
    intro:
      "Light enough to wear on a Tuesday. Traditional enough for the day it was given.",
  },
  {
    slug: "chains",
    name: "Chains",
    intro:
      "Rope, box and cable chains in 22K — the quiet piece everything else hangs from.",
  },
];

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  karat: Karat;
  metal: string;
  netWeight: number;
  grossWeight: number;
  stone?: { name: string; count: number; value: number };
  making: MakingCharge;
  image: string;
  alt: string;
  story: string;
  occasions: string[];
};

const catalogue: Product[] = [
  {
    slug: "temple-motif-necklace",
    name: "Temple Motif Necklace",
    category: "necklaces",
    karat: "22K",
    metal: "22K yellow gold",
    netWeight: 14.1,
    grossWeight: 14.34,
    making: { type: "per-gram", value: 420 },
    image: "/images/product-necklace.jpg",
    alt: "22K gold necklace with a carved temple-motif pendant on an ivory surface",
    story:
      "A gopuram silhouette, hand-carved and then set on a plain rope chain so the motif carries the whole piece. Made in our own workshop off Vijay Nagar Chauraha.",
    occasions: ["Wedding", "Festive", "Gifting"],
  },
  {
    slug: "jhumka-earrings",
    name: "Hand-Carved Jhumka",
    category: "earrings",
    karat: "22K",
    metal: "22K yellow gold",
    netWeight: 8.2,
    grossWeight: 8.46,
    making: { type: "per-gram", value: 460 },
    image: "/images/product-jhumka.jpg",
    alt: "Pair of 22K gold jhumka earrings with fine filigree domes",
    story:
      "Forty-one grams of wire drawn, curled and soldered into a dome — the filigree is open enough to read as lace from a distance.",
    occasions: ["Wedding", "Festive"],
  },
  {
    slug: "broad-gold-kada",
    name: "Broad Gold Kada",
    category: "bangles",
    karat: "22K",
    metal: "22K yellow gold",
    netWeight: 22.4,
    grossWeight: 22.62,
    making: { type: "per-gram", value: 380 },
    image: "/images/product-kada.jpg",
    alt: "Broad 22K gold kada bangle with engraved scrolling pattern",
    story:
      "A single wide kada, sized to the wrist in the store and finished with a hand-engraved scroll that catches light without shouting.",
    occasions: ["Wedding", "Everyday"],
  },
  {
    slug: "everyday-mangalsutra",
    name: "Everyday Mangalsutra",
    category: "mangalsutra",
    karat: "22K",
    metal: "22K yellow gold",
    netWeight: 6.6,
    grossWeight: 6.83,
    making: { type: "per-gram", value: 500 },
    image: "/images/product-mangalsutra.jpg",
    alt: "Light 22K gold mangalsutra with a small black-bead drop",
    story:
      "Six and a half grams, so it sits flat under a kurta. The pendant is small enough to sleep in and the chain is reinforced at the clasp — the first thing to go on a cheap one.",
    occasions: ["Everyday"],
  },
  {
    slug: "solitaire-look-studs",
    name: "Solitaire-Look Diamond Studs",
    category: "rings",
    karat: "18K",
    metal: "18K rose gold",
    netWeight: 2.1,
    grossWeight: 2.24,
    stone: { name: "Natural diamond, VVS-SI", count: 2, value: 18400 },
    making: { type: "percent", value: 12 },
    image: "/images/product-studs.jpg",
    alt: "Pair of 18K rose gold diamond studs with four-claw settings",
    story:
      "Two natural diamonds, four claws each, set low so nothing snags on a dupatta. Grading certificate goes in the box with the bill.",
    occasions: ["Everyday", "Gifting", "Wedding"],
  },
  {
    slug: "rope-chain-22k",
    name: "Rope Chain",
    category: "chains",
    karat: "22K",
    metal: "22K yellow gold",
    netWeight: 5.4,
    grossWeight: 5.51,
    making: { type: "flat", value: 2600 },
    image: "/images/product-chain.jpg",
    alt: "22K gold rope chain coiled on an ivory surface",
    story:
      "A true rope twist, not a hollow imitation. Flat making charge, because a chain's labour doesn't scale with how heavy you want it.",
    occasions: ["Everyday", "Gifting"],
  },
];

export type CatalogueProduct = Product & {
  price: number;
  /** Pretty-printed net weight, e.g. "14.10 g" */
  weightLabel: string;
};

export const products: CatalogueProduct[] = catalogue.map((p) => ({
  ...p,
  price: productPrice({
    karat: p.karat,
    netWeight: p.netWeight,
    stoneValue: p.stone?.value,
    making: p.making,
  }),
  weightLabel: `${p.netWeight.toFixed(2)} g`,
}));

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function productsIn(category: CategorySlug) {
  return products.filter((p) => p.category === category);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

/** Four proof points. Each one is a promise we can actually keep (DESIGN-PLAN §5). */
export const proofPoints = [
  {
    title: "BIS 916, HUID on the bill",
    body: "Every piece is hallmarked before it reaches the counter, and the six-digit HUID is printed on your invoice — not just stamped on the gold.",
    href: "/house#proof",
  },
  {
    title: "Making charges published",
    body: "Metal value, making charge, stone value and GST, separated on every product page. You see what the craft costs before you sit down.",
    href: "/house#proof",
  },
  {
    title: "Lifetime buyback, in writing",
    body: "Full metal value at our buying rate, for life, with or without the bill. The terms are one page long and we will hand you a copy.",
    href: "/house#buyback",
  },
  {
    title: "Free cleaning, forever",
    body: "Bring it in whenever it goes dull. Fifteen minutes at the counter, no charge, no purchase needed.",
    href: "/visit",
  },
] as const;

export const segments = [
  {
    title: "Bridal",
    line: "One appointment, the whole wedding set, no pressure to buy on the day.",
    href: "/bridal",
    image: "/images/bridal-set.jpg",
    alt: "Bride wearing a full polki and gold bridal set",
  },
  {
    title: "Everyday gold",
    line: "Light pieces you can wear to work and forget you have on.",
    href: "/collections/mangalsutra",
    image: "/images/daily-gold.jpg",
    alt: "Model wearing a light gold chain and studs in daylight",
  },
  {
    title: "Gifting",
    line: "Chosen by budget and by who it's for, not by what's in stock.",
    href: "/gifting",
    image: "/images/product-studs.jpg",
    alt: "Diamond studs in a jewellery box",
  },
] as const;

export const signatureCollections = [
  {
    name: "The Gopuram Edit",
    line: "Temple architecture, reduced to what a pendant can hold. Nine pieces, carved in our own workshop.",
    href: "/collections/necklaces",
    image: "/images/product-necklace.jpg",
    alt: "Temple-motif gold necklace from the Gopuram Edit",
  },
  {
    name: "Bridal · Polki & Gold",
    line: "Full sets built around one heirloom motif, with the weight and the maths written down.",
    href: "/bridal",
    image: "/images/bridal-set.jpg",
    alt: "Polki and gold bridal set",
  },
] as const;

export const giftEdits = [
  {
    title: "Under ₹25,000",
    line: "Studs, slim chains, a first piece of real gold.",
    href: "/collections/rings",
  },
  {
    title: "₹25,000 – ₹60,000",
    line: "Jhumkas, a light mangalsutra, a bangle for a milestone.",
    href: "/collections/earrings",
  },
  {
    title: "₹60,000 – ₹1,50,000",
    line: "A necklace that becomes the one she wears to every function.",
    href: "/collections/necklaces",
  },
  {
    title: "Above ₹1,50,000",
    line: "Bridal sets and heirloom kadas. Come in and we'll build it with you.",
    href: "/bridal",
  },
] as const;

export const karigars = [
  {
    name: "Ramesh Soni",
    role: "Master karigar, 31 years",
    line: "Draws every temple motif by hand before it is cast. Trained in Jaipur, settled in Lucknow since 1994.",
  },
  {
    name: "Sunita Devi",
    role: "Filigree & setting, 18 years",
    line: "Sets the polki and finishes every jhumka dome. If a stone sits wrong, she is the one who catches it.",
  },
] as const;
