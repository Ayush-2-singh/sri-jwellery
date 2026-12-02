import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { categories, getCategory } from "@/lib/data";
import { productsIn } from "@/lib/products";
import { defaultEnquiry, site } from "@/lib/site";

type Params = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category } = await params;
  const found = getCategory(category);
  if (!found) return { title: "Not found" };

  return {
    title: found.name,
    description: `${found.intro} ${found.name} at ${site.name}, ${site.landmark}.`,
  };
}

export default async function CategoryPage({ params }: Params) {
  const { category } = await params;
  const found = getCategory(category);
  if (!found) notFound();

  const items = await productsIn(found.slug);
  const others = categories.filter((c) => c.slug !== found.slug).slice(0, 4);

  return (
    <>
      <section className="section pb-8 md:pb-10">
        <div className="shell">
          <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.16em] text-muted">
            <Link href="/" className="hover:text-teal-900">
              Home
            </Link>
            <span className="mx-2 text-line">/</span>
            <Link href="/collections" className="hover:text-teal-900">
              Collections
            </Link>
            <span className="mx-2 text-line">/</span>
            <span className="text-ink/70">{found.name}</span>
          </nav>

          <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h1 className="text-teal-900">{found.name}</h1>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                {found.intro}
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="tabular text-[12px] text-muted">
                {items.length} {items.length === 1 ? "piece" : "pieces"} · 22K &amp; 18K
              </p>
              <p className="mt-1 text-[12px] text-muted">
                Prices include GST · weights are net metal
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="shell">
          {items.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {items.map((product, i) => (
                <Reveal key={product.slug} delay={i * 60}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="text-muted">Nothing on this shelf yet.</p>
          )}

          <div className="mt-12 rounded-card border border-line bg-white/50 p-6 md:p-7">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="max-w-xl">
                <h2 className="font-display text-xl text-teal-900">
                  Want one of these in a different weight?
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  We make to order in our own workshop. Tell us the grams you want and we will send
                  the full breakup before anything is cut.
                </p>
              </div>
              <a
                href={defaultEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-card bg-teal-900 px-5 py-3 text-[12px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700"
              >
                Ask for a weight
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-[#f6f0e4]">
        <div className="shell">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
            Other shelves
          </h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {others.map((c) => (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                className="rounded-card border border-line bg-ivory px-4 py-2.5 text-[13px] text-ink/80 transition-colors hover:border-teal-900 hover:text-teal-900"
              >
                {c.name}
              </Link>
            ))}
            <Link
              href="/collections"
              className="rounded-card border border-transparent px-4 py-2.5 text-[13px] text-teal-700 underline decoration-gold underline-offset-4"
            >
              All collections
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
