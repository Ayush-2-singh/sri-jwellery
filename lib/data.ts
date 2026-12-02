import type { Karat, MakingCharge } from "./gold-rate";

/**
 * Catalogue types and editorial copy.
 *
 * The product rows themselves live in Postgres now — see `lib/products.ts`.
 * What stays here is the writing: category intros, proof points, the house
 * story. Adding a category is a design decision, not data entry.
 */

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

/** A piece as it is stored. Price is derived, never stored. */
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
  /** Pieces on the shelf. 0 means made to order. */
  pieces: number;
};

export type CatalogueProduct = Product & {
  price: number;
  /** Pretty-printed net weight, e.g. "14.10 g" */
  weightLabel: string;
};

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
