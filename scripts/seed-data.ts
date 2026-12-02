import type { Product } from "../lib/data";

/**
 * The six pieces that shipped in v1, kept here as the seed record of what the
 * store opened with. After the first seed the database is the source of truth;
 * this file is history, not a fixture.
 */
export const seedProducts: Product[] = [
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
    pieces: 1,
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
    pieces: 1,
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
    pieces: 1,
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
    pieces: 1,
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
    pieces: 1,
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
    pieces: 1,
  },
];
