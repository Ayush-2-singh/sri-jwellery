import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProductCard } from "@/components/product-card";
import { Ornament, Divider } from "@/components/ornament";
import {
  categories,
  proofPoints,
  segments,
  signatureCollections,
} from "@/lib/data";
import { getProducts } from "@/lib/products";
import { rateAsOfLabel, rates, rupees } from "@/lib/gold-rate";
import { site, visitEnquiry, defaultEnquiry } from "@/lib/site";

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.slice(0, 3);

  return (
    <>
      {/* ——— Hero ——————————————————————————————————————— */}
      <section className="section pb-0 md:pb-0">
        <div className="shell grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-gold">
              <span className="h-px w-8 hairline" aria-hidden="true" />
              {site.landmark} · since {site.established}
            </p>

            <h1 className="mt-5 text-teal-900">
              Har shagun,
              <br />
              <em className="not-italic text-teal-700">aapke naam.</em>
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted md:text-base">
              Gold and bridal jewellery from a workshop you can walk into. We publish the metal
              value, the making charge and the GST — before you sit down, not after.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/collections"
                className="rounded-card bg-teal-900 px-6 py-3.5 text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700"
              >
                Explore collections
              </Link>
              <a
                href={visitEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-card border border-teal-900/25 px-6 py-3.5 text-[13px] font-medium tracking-wide text-teal-900 transition-colors hover:border-teal-900"
              >
                Book a {site.consultationMinutes}-minute visit
              </a>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">22K today</dt>
                <dd className="tabular mt-1 font-display text-lg text-teal-900">
                  ₹{rates["22K"].toLocaleString("en-IN")}
                  <span className="text-[11px] text-muted">/g</span>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Buyback</dt>
                <dd className="mt-1 font-display text-lg text-teal-900">Lifetime</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Hallmark</dt>
                <dd className="mt-1 font-display text-lg text-teal-900">BIS 916</dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-7">
            <div className="relative">
              <div className="arch zoom-frame relative aspect-[4/5] overflow-hidden bg-[#f3ece0] md:aspect-[5/4]">
                <Image
                  src="/images/hero-campaign.jpg"
                  alt="Model wearing a layered 22K gold necklace and jhumka earrings in warm daylight"
                  fill
                  priority
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>

              {/* Rate card overlapping the image — the promise made visible */}
              <div className="absolute -bottom-4 left-4 rounded-card border border-line bg-ivory/95 px-4 py-3 backdrop-blur-sm md:left-8 md:-bottom-6">
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                  Indicative rate · {rateAsOfLabel}
                </p>
                <p className="tabular mt-1 text-[13px] text-ink">
                  24K {rupees(rates["24K"])} · 22K {rupees(rates["22K"])} · 18K{" "}
                  {rupees(rates["18K"])}
                  <span className="text-muted"> /g</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Three ways in ——————————————————————————————— */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Start here"
            title="Three ways in"
            lead="Tell us the occasion and we'll skip the rest of the shop."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-3 md:gap-6">
            {segments.map((segment, i) => (
              <Reveal key={segment.title} delay={i * 80}>
                <Link href={segment.href} className="group block">
                  <div className="arch zoom-frame relative aspect-[3/4] overflow-hidden bg-[#f3ece0]">
                    <Image
                      src={segment.image}
                      alt={segment.alt}
                      fill
                      sizes="(min-width: 640px) 30vw, 90vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 pt-12">
                      <h3 className="font-display text-xl text-white">{segment.title}</h3>
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">{segment.line}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Shop by category — typographic tiles, no empty carousel ——— */}
      <section className="section bg-[#f6f0e4]">
        <div className="shell">
          <SectionHeading
            eyebrow="Shop by category"
            title="What are you looking for?"
            lead="Six shelves. Nothing we don't actually stock."
          />

          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/collections/${category.slug}`}
                className="group relative flex flex-col justify-between gap-8 bg-ivory p-5 transition-colors hover:bg-white md:p-7"
              >
                <Ornament className="w-9 text-gold/80 transition-transform duration-500 group-hover:scale-110" />
                <div>
                  <h3 className="font-display text-lg text-teal-900 md:text-xl">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-muted">
                    {category.intro}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-teal-700">
                    View
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Featured pieces ————————————————————————————— */}
      <section className="section">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="In the showcase"
              title="Priced with the maths"
              lead="Every card shows the weight and the making charge. Open any piece to see the full breakup."
            />
            <Link
              href="/collections"
              className="border-b border-gold pb-1 text-[12px] font-medium uppercase tracking-[0.14em] text-teal-700"
            >
              All pieces
            </Link>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {featured.map((product, i) => (
              <Reveal key={product.slug} delay={i * 70}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Signature collections ————————————————————————— */}
      <section className="section bg-teal-900 text-ivory">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold-light">
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
              Signature
            </p>
            <h2 className="mt-4 text-ivory">Made in our own workshop</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ivory/70 md:text-base">
              Two edits, both drawn by hand before anything is cast. You can meet the karigar who
              made them.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {signatureCollections.map((collection, i) => (
              <Reveal key={collection.name} delay={i * 90}>
                <Link href={collection.href} className="group block h-full">
                  <div className="zoom-frame relative aspect-[16/10] overflow-hidden rounded-card bg-teal-700/30">
                    <Image
                      src={collection.image}
                      alt={collection.alt}
                      fill
                      sizes="(min-width: 768px) 46vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-6">
                    <div>
                      <h3 className="font-display text-xl text-ivory">{collection.name}</h3>
                      <p className="mt-2 max-w-md text-[13px] leading-relaxed text-ivory/65">
                        {collection.line}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-gold-light transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Why Sri — trust once, with proof ——————————————— */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Why Sri"
            title="Four things we put in writing"
            align="center"
            lead="No '2.8 million families'. Just the four claims you can check at the counter."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {proofPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 70}>
                <Link href={point.href} className="group block h-full border-t border-line pt-5">
                  <span className="tabular font-display text-2xl text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg leading-snug text-teal-900">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{point.body}</p>
                  <span className="mt-3 inline-block text-[11px] font-medium uppercase tracking-[0.14em] text-teal-700 opacity-0 transition-opacity group-hover:opacity-100">
                    Read the terms →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="shell">
        <Divider />
      </div>

      {/* ——— Visit band ————————————————————————————————— */}
      <section className="section">
        <div className="shell grid gap-8 rounded-card border border-line bg-white/50 p-6 md:grid-cols-12 md:items-center md:p-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-gold">
              <span className="h-px w-8 hairline" aria-hidden="true" />
              Visit us
            </p>
            <h2 className="mt-4 text-teal-900">Come see it in the light</h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted">
              {site.landmark}, {site.city}. Walk in, or book {site.consultationMinutes} minutes so
              we can lay out the pieces you actually want to see.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={visitEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-card bg-sindoor px-6 py-3.5 text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-[#8a2520]"
              >
                Book a consultation
              </a>
              <a
                href={defaultEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-card border border-teal-900/25 px-6 py-3.5 text-[13px] font-medium tracking-wide text-teal-900 transition-colors hover:border-teal-900"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="md:col-span-5 md:border-l md:border-line md:pl-8">
            <dl className="space-y-3 text-[13px]">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Address</dt>
                <dd className="mt-1 leading-relaxed text-ink/85">
                  {site.addressLines.join(", ")}
                </dd>
              </div>
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-t border-line/70 pt-2.5">
                  <dt className="text-muted">{h.days}</dt>
                  <dd className="tabular text-ink/85">{h.time}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-4 border-t border-line/70 pt-2.5">
                <dt className="text-muted">Phone</dt>
                <dd>
                  <a href={`tel:${site.phone}`} className="tabular text-teal-700">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
