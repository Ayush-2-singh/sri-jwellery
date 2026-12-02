import type { Metadata } from "next";
import { DM_Sans, Marcellus } from "next/font/google";
import { site } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import "./globals.css";

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://srijewellery.in"),
  title: {
    default: `${site.name} — Gold & Bridal Jewellery, Vijay Nagar Chauraha`,
    template: `%s · ${site.name}`,
  },
  description:
    "Sri Jewellery is a gold and bridal jeweller at Vijay Nagar Chauraha, Lucknow. Published making charges, today's gold rate with a date stamp, BIS 916 hallmark and HUID on every bill, and a written lifetime buyback.",
  keywords: [
    "Sri Jewellery",
    "jewellery shop Lucknow",
    "gold jewellery Vijay Nagar",
    "bridal jewellery Lucknow",
    "22K gold rate Lucknow",
    "BIS hallmark jeweller",
    "mangalsutra",
    "polki bridal set",
  ],
  openGraph: {
    title: `${site.name} — Har shagun, aapke naam.`,
    description:
      "Fine gold and bridal jewellery at Vijay Nagar Chauraha. The maths is on the page: metal value, making charge, stone value and GST.",
    type: "website",
    locale: "en_IN",
    images: ["/images/hero-campaign.jpg"],
  },
  icons: { icon: "/favicon.ico" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: site.name,
  description:
    "Gold and bridal jewellery showroom with published making charges, BIS hallmarking and a written lifetime buyback.",
  image: "/images/hero-campaign.jpg",
  url: "https://srijewellery.in",
  telephone: site.phone,
  priceRange: "₹15,000 – ₹8,00,000",
  foundingDate: site.established,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.landmark,
    addressLocality: site.city,
    addressRegion: site.region,
    postalCode: site.pincode,
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: site.city },
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Credit Card, Debit Card",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:30",
      closes: "20:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "11:00",
      closes: "19:00",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${marcellus.variable} ${dmSans.variable}`}>
      <body className="bg-ivory text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-card focus:bg-teal-900 focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="pb-14 md:pb-0">
          {children}
        </main>
        <SiteFooter />
        <MobileCtaBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
