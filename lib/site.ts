/**
 * Single source of truth for store identity.
 *
 * TODO(client): confirm phone, WhatsApp number, email and pincode before launch.
 * Everything below is deliberately centralised so a correction is a one-file change.
 */
export const site = {
  name: "Sri Jewellery",
  shortName: "Sri",
  copyrightYear: 2026,
  tagline: "Fine gold & bridal jewellery",
  masterLine: "Har shagun, aapke naam.",
  trustLine: "Parampara, poore hisaab ke saath.",
  established: "1998",
  city: "Lucknow",
  region: "Uttar Pradesh",
  pincode: "226010",
  addressLines: ["Vijay Nagar Chauraha", "Lucknow, Uttar Pradesh 226010"],
  landmark: "Vijay Nagar Chauraha",
  // Placeholder — replace with the store's real lines.
  phoneDisplay: "+91 98765 43210",
  phone: "+919876543210",
  whatsapp: "919876543210",
  email: "hello@srijewellery.in",
  mapsUrl: "https://maps.google.com/?q=Vijay+Nagar+Chauraha+Lucknow",
  hours: [
    { days: "Monday – Saturday", time: "10:30 am – 8:30 pm" },
    { days: "Sunday", time: "11:00 am – 7:00 pm" },
    { days: "Festive weeks", time: "10:00 am – 9:30 pm" },
  ],
  consultationMinutes: 20,
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Google Reviews", href: "https://maps.google.com/?q=Vijay+Nagar+Chauraha+Lucknow" },
  ],
} as const;

export const nav = [
  { label: "Collections", href: "/collections" },
  { label: "Bridal", href: "/bridal" },
  { label: "Gold Rate", href: "/gold-rate" },
  { label: "The House", href: "/house" },
  { label: "Visit Us", href: "/visit" },
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultEnquiry = whatsappLink(
  `Hello ${site.name}! I'd like to know more about a piece from your collection.`,
);

export const visitEnquiry = whatsappLink(
  `Hello ${site.name}! I'd like to book a ${site.consultationMinutes}-minute consultation at Vijay Nagar Chauraha.`,
);
