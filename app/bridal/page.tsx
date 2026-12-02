import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { BridalPlanner } from "@/components/bridal-planner";
import { Divider } from "@/components/ornament";
import { site, visitEnquiry } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bridal",
  description:
    "Bridal jewellery at Sri Jewellery, Vijay Nagar Chauraha. One appointment, the full wedding set, the weight and the maths written down.",
};

const chapters = [
  {
    name: "The Engagement",
    line: "A ring, and one lighter piece for the photographs. Nothing that fights the outfit.",
    detail: "Diamond rings from ₹34,000 · gold bands from ₹18,000",
    image: "/images/product-studs.jpg",
    alt: "Diamond engagement ring on an ivory surface",
  },
  {
    name: "The Wedding",
    line: "The full set — necklace, earrings, maang tikka, kada. Built around one motif so it reads as one piece.",
    detail: "Polki and gold sets from ₹3,40,000 · made in 3–4 weeks",
    image: "/images/bridal-set.jpg",
    alt: "Bride wearing a full polki and gold bridal set",
  },
  {
    name: "The Reception",
    line: "Diamonds instead of polki, lighter on the neck, heavier on the ear.",
    detail: "Diamond sets from ₹1,85,000",
    image: "/images/product-jhumka.jpg",
    alt: "Gold jhumka earrings for a reception look",
  },
];

const steps = [
  {
    time: "0–20 min",
    title: "We listen",
    body: "Date, budget, what your family already owns, what you refuse to wear. No trays until we know that.",
  },
  {
    time: "20–40 min",
    title: "We weigh",
    body: "The pieces you shortlisted, on the scale, with the breakup printed — metal, making, stone, GST.",
  },
  {
    time: "After",
    title: "You decide at home",
    body: "We send the shortlist on WhatsApp with prices. Nothing is reserved and nothing expires in an hour.",
  },
];

export default function BridalPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[58vh] min-h-[380px] w-full overflow-hidden bg-[#f3ece0] md:h-[68vh]">
          <Image
            src="/images/bridal-hero.jpg"
            alt="Bride wearing a polki and 22K gold bridal set in warm daylight"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

          <div className="shell absolute inset-x-0 bottom-0 pb-8 md:pb-12">
            <p className="eyebrow text-gold-light">
              <span className="h-px w-8 bg-gold/70" aria-hidden="true" />
              Bridal at Sri
            </p>
            <h1 className="mt-4 max-w-2xl text-white">
              The beginning of forever, weighed in front of you.
            </h1>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/80">
              One appointment. The whole set. And a printed breakup before anyone says the word
              &ldquo;final&rdquo;.
            </p>
            <a
              href={visitEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-card bg-ivory px-6 py-3.5 text-[13px] font-medium tracking-wide text-teal-900 transition-colors hover:bg-white"
            >
              Book a bridal consultation
            </a>
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Three chapters"
            title="One set, built in order"
            lead="Most brides buy the wedding set first and regret it. Start at the engagement and let the wedding set follow the motif."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {chapters.map((chapter, i) => (
              <Reveal key={chapter.name} delay={i * 80}>
                <article className="h-full">
                  <div className="arch relative aspect-[3/4] overflow-hidden bg-[#f3ece0]">
                    <Image
                      src={chapter.image}
                      alt={chapter.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 90vw"
                      className="object-cover"
                    />
                    <span className="tabular absolute left-4 top-4 rounded-full bg-ivory/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-teal-900">
                      Chapter {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl text-teal-900">{chapter.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{chapter.line}</p>
                  <p className="mt-3 border-t border-line pt-3 text-[11px] uppercase tracking-[0.12em] text-teal-700">
                    {chapter.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="shell">
        <Divider />
      </div>

      {/* Planner */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Save your date"
            title="Tell us when, we'll work backwards"
            lead="The set takes three to four weeks in the workshop. Give us the date and we'll tell you what is feasible — honestly, including when it isn't."
          />

          <div className="mt-10">
            <BridalPlanner />
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="section border-y border-line bg-[#f6f0e4]">
        <div className="shell">
          <SectionHeading
            eyebrow="What to expect"
            title={`${site.consultationMinutes} minutes at the table`}
          />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 70}>
                <div className="border-t border-gold/40 pt-5">
                  <p className="tabular text-[11px] uppercase tracking-[0.16em] text-gold">
                    {step.time}
                  </p>
                  <h3 className="mt-2 font-display text-lg text-teal-900">{step.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-[13px] leading-relaxed text-muted">
            Bring your grandmother&apos;s gold if you want it redesigned — we will weigh it, tell you
            what it is worth today, and quote the making separately so you can decide.
          </p>
        </div>
      </section>

      {/* Closing */}
      <section className="section">
        <div className="shell flex flex-col items-center gap-5 text-center">
          <h2 className="max-w-xl text-teal-900">Come and see the light on it</h2>
          <p className="max-w-md text-[15px] leading-relaxed text-muted">
            Photographs flatten polki. Fifteen minutes under our lamps will tell you more than a
            hundred scrolls.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={visitEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-card bg-sindoor px-6 py-3.5 text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-[#8a2520]"
            >
              Book a visit
            </a>
            <Link
              href="/collections"
              className="rounded-card border border-teal-900/25 px-6 py-3.5 text-[13px] font-medium tracking-wide text-teal-900 transition-colors hover:border-teal-900"
            >
              Browse collections
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
