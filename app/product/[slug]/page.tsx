import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PriceBreakup } from "@/components/price-breakup";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { getCategory } from "@/lib/data";
import { getProduct, getProducts } from "@/lib/products";
import { makingLabel, priceBreakup, rupees, rateAsOfLabel } from "@/lib/gold-rate";
import { site, visitEnquiry, whatsappLink } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

// A piece added in the admin panel has no build-time slug, so this route blocks
// on its data rather than pretending to prerender.
export const instant = false;

// Product pages render on demand: a piece added in the admin panel must be
// reachable without a deploy.
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Not found" };

  return {
    title: product.name,
    description: `${product.name} in ${product.metal}, ${product.weightLabel} net. ${rupees(product.price)} including GST, with the full price breakup published.`,
    openGraph: { images: [product.image] },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const breakup = priceBreakup({
    karat: product.karat,
    netWeight: product.netWeight,
    stoneValue: product.stone?.value,
    making: product.making,
  });

  const all = await getProducts();
  const similar = all.filter((p) => p.slug !== product.slug).slice(0, 3);

  const enquiry = whatsappLink(
    `Hello ${site.name}! I'm interested in the ${product.name} (${product.metal}, ${product.weightLabel}) listed at ${rupees(product.price)}. Can you tell me more?`,
  );

  return (
    <>
      <section className="pt-6 pb-14 md:pt-10 md:pb-20">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.16em] text-muted">
            <Link href="/collections" className="hover:text-teal-900">
              Collections
            </Link>
            <span className="mx-2 text-line">/</span>
            <Link href={`/collections/${product.category}`} className="hover:text-teal-900">
              {category?.name}
            </Link>
            <span className="mx-2 text-line">/</span>
            <span className="text-ink/70">{product.name}</span>
          </nav>

          <div className="mt-6 grid gap-8 md:grid-cols-12 md:gap-12">
            {/* Gallery */}
            <div className="md:col-span-6 lg:col-span-7">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-[#f3ece0]">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  priority
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] text-muted">
                Photographed unretouched. Colour may vary slightly with screen calibration.
              </p>
            </div>

            {/* Buy column */}
            <div className="md:col-span-6 lg:col-span-5">
              <p className="eyebrow text-gold">{product.metal}</p>
              <h1 className="mt-3 text-teal-900">{product.name}</h1>

              <div className="mt-5">
                <p className="tabular font-display text-3xl text-teal-900">
                  {rupees(product.price)}
                </p>
                <p className="mt-1 text-[12px] text-muted">
                  Including GST · {product.weightLabel} net metal · rate as on {rateAsOfLabel}
                </p>
              </div>

              <PriceBreakup
                breakup={breakup}
                makingLabelText={makingLabel(product.making)}
                stoneName={product.stone?.name}
              />

              {/* Proof chips */}
              <ul className="mt-5 flex flex-wrap gap-2">
                {[
                  { label: "BIS 916", href: "/house#proof" },
                  { label: "HUID on bill", href: "/house#proof" },
                  { label: "Lifetime buyback", href: "/house#buyback" },
                  { label: "Free cleaning", href: "/visit" },
                ].map((chip) => (
                  <li key={chip.label}>
                    <Link
                      href={chip.href}
                      className="inline-block rounded-full border border-teal-900/20 px-3 py-1.5 text-[11px] text-teal-900 transition-colors hover:border-teal-900"
                    >
                      {chip.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Actions */}
              <div className="mt-6 space-y-2.5">
                <a
                  href={enquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-card bg-teal-900 px-5 py-3.5 text-center text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700"
                >
                  Enquire on WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={visitEnquiry}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-card border border-teal-900/25 px-4 py-3 text-center text-[12px] font-medium text-teal-900 transition-colors hover:border-teal-900"
                  >
                    See it in store
                  </a>
                  <a
                    href={`tel:${site.phone}`}
                    className="rounded-card border border-teal-900/25 px-4 py-3 text-center text-[12px] font-medium text-teal-900 transition-colors hover:border-teal-900"
                  >
                    Call the counter
                  </a>
                </div>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                One piece in stock, or made to order in 10–14 days. Nothing is reserved until you
                confirm on WhatsApp.
              </p>

              {/* Specs */}
              <dl className="mt-8 border-t border-line text-[13px]">
                <SpecRow label="Metal" value={product.metal} />
                <SpecRow label="Net weight" value={`${product.netWeight.toFixed(2)} g`} />
                <SpecRow label="Gross weight" value={`${product.grossWeight.toFixed(2)} g`} />
                {product.stone && (
                  <SpecRow
                    label="Stones"
                    value={`${product.stone.name} × ${product.stone.count}`}
                  />
                )}
                <SpecRow label="Making charge" value={makingLabel(product.making)} />
                <SpecRow label="Occasion" value={product.occasions.join(" · ")} />
                <SpecRow label="SKU" value={`SJ-${product.slug.toUpperCase().slice(0, 10)}`} />
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Story + terms */}
      <section className="section border-y border-line bg-[#f6f0e4]">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-teal-900">About this piece</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              {product.story}
            </p>
          </div>

          <div className="md:col-span-5">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
              Delivery &amp; terms
            </h3>
            <ul className="mt-4 space-y-3 text-[13px] leading-relaxed text-ink/80">
              <li className="border-t border-line pt-3">
                <strong className="font-medium text-teal-900">Store pickup.</strong> Same day from{" "}
                {site.landmark}, or we hold it seven days on a WhatsApp confirmation.
              </li>
              <li className="border-t border-line pt-3">
                <strong className="font-medium text-teal-900">Exchange.</strong> Full metal value at
                our buying rate, for life, with or without the bill.
              </li>
              <li className="border-t border-line pt-3">
                <strong className="font-medium text-teal-900">Care.</strong> Free cleaning and
                polishing at the counter, whenever it needs it.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Similar */}
      <section className="section">
        <div className="shell">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-teal-900">Also in the showcase</h2>
            <Link
              href="/collections"
              className="border-b border-gold pb-1 text-[12px] font-medium uppercase tracking-[0.14em] text-teal-700"
            >
              All pieces
            </Link>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {similar.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-line py-2.5">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right text-ink/85">{value}</dd>
    </div>
  );
}
