import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { Divider } from "@/components/ornament";
import { giftEdits } from "@/lib/data";
import { getProducts } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gifting",
  description:
    "Gold and diamond gift edits by budget at Sri Jewellery — under ₹25,000 to above ₹1.5 lakh, chosen for who it is for rather than what is in stock.",
};

const relations = [
  { who: "For her mother", hint: "A bangle she will actually wear. Weight matters less than width.", href: "/collections/bangles" },
  { who: "For a wedding gift", hint: "A light necklace or a pair of jhumkas — never a ring unless you know the size.", href: "/collections/necklaces" },
  { who: "For a colleague", hint: "Studs or a slim chain. Keep it under ₹30,000 and unwrapped in the office.", href: "/collections/rings" },
  { who: "For a child", hint: "A small chain with a plain pendant. Nothing with a sharp setting.", href: "/collections/chains" },
];

const giftHelp = whatsappLink(
  `Hello ${site.name}! I'm looking for a gift. Budget is ______ and it's for my ______. What would you suggest?`,
);

export default async function GiftingPage() {
  const products = await getProducts();
  const picks = products.slice(0, 3);

  return (
    <>
      <section className="section pb-10 md:pb-12">
        <div className="shell">
          <SectionHeading
            as="h1"
            eyebrow="Gifting"
            title="Chosen by budget, not by stock"
            lead="Tell us the budget and who it's for. We'll narrow it to three pieces instead of showing you the whole shop."
          />
        </div>
      </section>

      {/* Budget edits */}
      <section className="pb-14 md:pb-16">
        <div className="shell grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
          {giftEdits.map((edit) => (
            <Link
              key={edit.title}
              href={edit.href}
              className="group bg-ivory p-6 transition-colors hover:bg-white md:p-8"
            >
              <p className="tabular font-display text-2xl text-teal-900">{edit.title}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{edit.line}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-teal-700">
                See the edit
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* By relation */}
      <section className="section border-y border-line bg-[#f6f0e4]">
        <div className="shell">
          <SectionHeading
            eyebrow="By relation"
            title="Who is it for?"
            lead="The right piece depends less on budget than on how close you are."
          />

          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {relations.map((relation) => (
              <Link
                key={relation.who}
                href={relation.href}
                className="group border-t border-gold/40 pt-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg text-teal-900">{relation.who}</h3>
                  <span
                    aria-hidden="true"
                    className="mt-1 text-teal-700 transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{relation.hint}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Picks */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Safe picks"
            title="Three that are hard to get wrong"
            lead="Each of these is light enough to wear often and priced with the breakup shown."
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {picks.map((product, i) => (
              <Reveal key={product.slug} delay={i * 70}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="shell">
        <Divider />
      </div>

      <section className="section">
        <div className="shell max-w-2xl text-center">
          <h2 className="text-teal-900">Still not sure?</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Send us two things — the budget and who it is for. We will reply with three options and
            the weight of each, so you can decide without walking into a shop.
          </p>
          <a
            href={giftHelp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-card bg-teal-900 px-6 py-3.5 text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700"
          >
            Ask for three options
          </a>
          <p className="mt-4 text-[12px] text-muted">
            Gift wrapping and a handwritten card are free at {site.landmark}.
          </p>
        </div>
      </section>
    </>
  );
}
