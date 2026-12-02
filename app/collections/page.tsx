import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Ornament, Divider } from "@/components/ornament";
import { categories } from "@/lib/data";
import { getProducts } from "@/lib/products";
import { rupees } from "@/lib/gold-rate";
import { site, defaultEnquiry } from "@/lib/site";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Necklaces, earrings, bangles, rings, mangalsutra and chains in 22K and 18K gold — every piece priced with its metal value, making charge and GST shown separately.",
};

export default async function CollectionsPage() {
  const products = await getProducts();

  return (
    <>
      <section className="section pb-10 md:pb-12">
        <div className="shell">
          <SectionHeading
            as="h1"
            eyebrow="The showroom"
            title="Collections"
            lead={`Six shelves, ${products.length} pieces to start with. Each one lists its weight and its making charge before you ask.`}
          />
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="shell space-y-4">
          {categories.map((category, i) => {
            const items = products.filter((p) => p.category === category.slug);
            const lead = items[0];

            return (
              <Reveal key={category.slug} delay={i * 40}>
                <Link
                  href={`/collections/${category.slug}`}
                  className="group grid gap-5 rounded-card border border-line bg-white/40 p-4 transition-colors hover:border-gold/60 hover:bg-white/70 sm:grid-cols-12 sm:items-center md:p-5"
                >
                  <div className="sm:col-span-3">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-[#f3ece0] sm:aspect-[4/3]">
                      {lead ? (
                        <Image
                          src={lead.image}
                          alt={lead.alt}
                          fill
                          sizes="(min-width: 640px) 22vw, 90vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="grid h-full place-items-center">
                          <Ornament className="w-10 text-gold/60" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="sm:col-span-6">
                    <h2 className="font-display text-xl text-teal-900 md:text-2xl">
                      {category.name}
                    </h2>
                    <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-muted">
                      {category.intro}
                    </p>
                  </div>

                  <div className="sm:col-span-3 sm:text-right">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
                      {items.length} {items.length === 1 ? "piece" : "pieces"}
                    </p>
                    {lead && (
                      <p className="tabular mt-1 text-[13px] text-ink/80">
                        from {rupees(Math.min(...items.map((p) => p.price)))}
                      </p>
                    )}
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-teal-700">
                      View shelf
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <div className="shell">
        <Divider />
      </div>

      <section className="section">
        <div className="shell max-w-2xl text-center">
          <h2 className="text-teal-900">Looking for something not on this page?</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            We hold far more than six shelves. Send us a photo of a design you like and we will tell
            you what it would weigh and cost — usually within an hour.
          </p>
          <a
            href={defaultEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-card bg-teal-900 px-6 py-3.5 text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700"
          >
            Send us a design
          </a>
          <p className="mt-4 text-[12px] text-muted">
            Or visit {site.landmark}, {site.city}.
          </p>
        </div>
      </section>
    </>
  );
}
