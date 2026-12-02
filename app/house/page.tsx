import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Divider } from "@/components/ornament";
import { karigars } from "@/lib/data";
import { site, visitEnquiry, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "The House",
  description:
    "Who makes Sri Jewellery, what BIS 916 and HUID actually mean, and our buyback terms written out in full — full metal value, lifetime, with or without the bill.",
};

const buybackTerms = [
  {
    title: "Full metal value, at our buying rate",
    body: "We pay the metal value of the piece at the rate on the day you come in. Our buying rate is the same number we sell at — no separate, lower counter rate.",
  },
  {
    title: "No making-charge clawback",
    body: "The making charge you paid is not deducted again. It bought labour, and the labour happened.",
  },
  {
    title: "No melting loss",
    body: "Some jewellers deduct 2–8% for 'solder and impurities'. We do not. The weight on the scale is the weight we pay for.",
  },
  {
    title: "With or without the bill",
    body: "A bill makes it faster. It is not a condition. We will assay the piece in front of you either way.",
  },
  {
    title: "Stones are valued separately",
    body: "Diamonds and polki are assessed on their own merits. We will tell you what they are worth before you decide.",
  },
  {
    title: "Lifetime, and transferable",
    body: "The promise does not expire and does not depend on who bought it. Bring your mother's Sri necklace in and the terms are the same.",
  },
];

const hallmarkFacts = [
  {
    label: "BIS 916",
    body: "The BIS mark with 916 means 91.6% pure gold — the 22K standard. It is stamped by an assay centre, not by us.",
  },
  {
    label: "HUID",
    body: "A unique six-digit alphanumeric ID, laser-marked on the piece and traceable to the assay record. Ask to see it under a loupe.",
  },
  {
    label: "On your bill",
    body: "The HUID is printed on the invoice. If it is not on the bill, the hallmark claim is unverifiable — ours always is.",
  },
  {
    label: "What we cannot claim",
    body: "We do not claim to be the cheapest. We claim to be the clearest. Those are different promises and only one of them is checkable.",
  },
];

export default function HousePage() {
  return (
    <>
      <section className="section pb-10 md:pb-12">
        <div className="shell max-w-3xl">
          <SectionHeading
            as="h1"
            eyebrow={`Since ${site.established}`}
            title="The jeweller who shows you the maths."
            lead="Not the biggest, not the cheapest. The one where the number on the tag is explained before you ask, and the buyback terms fit on one page."
          />
        </div>
      </section>

      {/* Why we publish the breakup */}
      <section className="pb-16 md:pb-20">
        <div className="shell grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-[#f3ece0]">
              <Image
                src="/images/karigar.jpg"
                alt="Goldsmith's hands shaping a gold setting at the workbench"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <h2 className="text-teal-900">Why we print the breakup</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                In most jewellery shops the price is one number. You are told it is &ldquo;today&apos;s
                rate plus making&rdquo;. What the making charge actually is, how much of the price is
                stone, and how much is tax — those stay in the computer.
              </p>
              <p>
                That is not dishonesty. It is just how the counter has always worked, and it makes
                comparison impossible. Two shops can quote ₹1,20,000 for the same weight and you have
                no way to know which one is charging you more for the labour.
              </p>
              <p className="text-ink/85">
                So we separate the four numbers on every product page:{" "}
                <span className="text-teal-900">metal value</span>,{" "}
                <span className="text-teal-900">making charge</span>,{" "}
                <span className="text-teal-900">stone value</span> and{" "}
                <span className="text-teal-900">GST</span>. You can check the arithmetic against
                today&apos;s rate yourself, on your phone, standing in front of us.
              </p>
            </div>

            <Link
              href="/gold-rate"
              className="mt-6 inline-block border-b border-gold pb-0.5 text-[12px] font-medium uppercase tracking-[0.14em] text-teal-700"
            >
              See today&apos;s rate
            </Link>
          </div>
        </div>
      </section>

      <div className="shell">
        <Divider />
      </div>

      {/* Karigars */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="The hands"
            title="Two people, mostly"
            lead="Everything is made off Vijay Nagar Chauraha, by people you can meet on a Saturday."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {karigars.map((karigar, i) => (
              <Reveal key={karigar.name} delay={i * 80}>
                <div className="h-full rounded-card border border-line bg-white/50 p-6">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold">{karigar.role}</p>
                  <h3 className="mt-2 font-display text-2xl text-teal-900">{karigar.name}</h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">{karigar.line}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hallmark proof */}
      <section id="proof" className="section scroll-mt-28 border-y border-line bg-[#f6f0e4]">
        <div className="shell">
          <SectionHeading
            eyebrow="Proof"
            title="What BIS 916 and HUID actually mean"
            lead="Four things to check at any jeweller's counter, including ours."
          />

          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {hallmarkFacts.map((fact) => (
              <div key={fact.label} className="border-t border-gold/40 pt-4">
                <dt className="font-display text-lg text-teal-900">{fact.label}</dt>
                <dd className="mt-2 text-[13px] leading-relaxed text-muted">{fact.body}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 max-w-2xl text-[13px] leading-relaxed text-ink/75">
            <strong className="font-medium text-teal-900">The test we invite:</strong> pick any piece
            in the showcase, ask for the HUID, and check it against the bill before you pay. If it
            does not match, walk out — ours will.
          </p>
        </div>
      </section>

      {/* Buyback */}
      <section id="buyback" className="section scroll-mt-28">
        <div className="shell grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeading
              eyebrow="In writing"
              title="Buyback terms"
              lead="One page. No asterisks. This is the version we will hand you in the shop."
            />
            <a
              href={whatsappLink(
                `Hello ${site.name}! Could you send me the written buyback terms?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-card bg-teal-900 px-5 py-3 text-[12px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700"
            >
              Get the terms on WhatsApp
            </a>
          </div>

          <div className="md:col-span-7">
            <ol className="space-y-0">
              {buybackTerms.map((term, i) => (
                <li key={term.title} className="flex gap-4 border-b border-line py-4 first:border-t">
                  <span className="tabular shrink-0 font-display text-lg text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-base text-teal-900">{term.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{term.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-5 text-[11px] leading-relaxed text-muted">
              Buyback is against gold rate on the day of the transaction. Rates move daily; the
              valuation is fixed at the moment you accept it, in writing, at the counter.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="shell flex flex-col items-center gap-5 text-center">
          <h2 className="max-w-lg text-teal-900">Questions the website can&apos;t answer?</h2>
          <p className="max-w-md text-[15px] leading-relaxed text-muted">
            Ask us directly. A person at the counter replies — usually within the hour, during
            opening times.
          </p>
          <a
            href={visitEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-card bg-sindoor px-6 py-3.5 text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-[#8a2520]"
          >
            Book a visit
          </a>
        </div>
      </section>
    </>
  );
}
