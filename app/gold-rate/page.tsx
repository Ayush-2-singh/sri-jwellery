import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { RateChart } from "@/components/rate-chart";
import { ExchangeCalculator } from "@/components/exchange-calculator";
import {
  rateAsOfLabel,
  rateUpdatedAt,
  rates,
  rupees,
  rateChange,
} from "@/lib/gold-rate";
import { site, whatsappLink, visitEnquiry } from "@/lib/site";

export const metadata: Metadata = {
  title: "Today's Gold Rate",
  description:
    "Indicative 24K, 22K and 18K gold rates per gram at Sri Jewellery, Vijay Nagar Chauraha, with an eight-day history and an exchange estimate that uses the same buying rate.",
};

const rateEnquiry = whatsappLink(
  `Hello ${site.name}! Could you confirm today's 22K rate and the making charge for a piece I have in mind?`,
);

export default function GoldRatePage() {
  const { diff, pct } = rateChange();

  return (
    <>
      <section className="section pb-10 md:pb-12">
        <div className="shell">
          <SectionHeading
            as="h1"
            eyebrow="Updated daily"
            title="Today's gold rate"
            lead="Indicative selling rate per gram. We update it when the counter opens, and the date stamp is always visible."
          />

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px]">
            <span className="rounded-full bg-teal-100 px-3 py-1.5 text-teal-900">
              As on {rateAsOfLabel}, {rateUpdatedAt}
            </span>
            <span className="text-muted">
              22K moved{" "}
              <span className={diff >= 0 ? "text-teal-700" : "text-sindoor"}>
                {diff >= 0 ? "+" : "−"}
                {rupees(Math.abs(diff))} ({pct.toFixed(1)}%)
              </span>{" "}
              over eight days
            </span>
          </div>
        </div>
      </section>

      <section className="pb-14 md:pb-16">
        <div className="shell grid gap-8 md:grid-cols-12 md:gap-10">
          {/* Rate cards */}
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-card border border-line">
              {(
                [
                  { karat: "24K", note: "Fine gold · bars and coins" },
                  { karat: "22K", note: "Jewellery standard · BIS 916" },
                  { karat: "18K", note: "Diamond settings" },
                ] as const
              ).map((row, i) => (
                <div
                  key={row.karat}
                  className={`flex items-baseline justify-between gap-4 px-5 py-4 ${
                    i > 0 ? "border-t border-line" : ""
                  } ${row.karat === "22K" ? "bg-white/60" : "bg-ivory"}`}
                >
                  <div>
                    <p className="font-display text-lg text-teal-900">{row.karat}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{row.note}</p>
                  </div>
                  <p className="tabular font-display text-xl text-teal-900">
                    {rupees(rates[row.karat])}
                    <span className="text-[11px] font-normal text-muted">/g</span>
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-muted">
              Indicative only. Final price is computed at billing from the rate in force at that
              moment. Gold rates move; we will always tell you before you commit.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={rateEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-card bg-teal-900 px-5 py-3 text-[12px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700"
              >
                Confirm today&apos;s rate
              </a>
              <Link
                href="/house#buyback"
                className="rounded-card border border-teal-900/25 px-5 py-3 text-[12px] font-medium text-teal-900 transition-colors hover:border-teal-900"
              >
                Buyback terms
              </Link>
            </div>
          </div>

          {/* Chart */}
          <div className="md:col-span-7">
            <div className="rounded-card border border-line bg-white/50 p-5 md:p-6">
              <RateChart />
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              History is our own counter rate, recorded each morning — not a third-party feed.
            </p>
          </div>
        </div>
      </section>

      {/* Exchange */}
      <section className="section border-y border-line bg-[#f6f0e4]">
        <div className="shell grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeading
              eyebrow="Old gold"
              title="What is your gold worth?"
              lead="We buy at the same rate we sell at, with no making-charge clawback and no melting loss. Enter the weight to see the metal value."
            />
            <Link
              href="/house#buyback"
              className="mt-5 inline-block border-b border-gold pb-0.5 text-[12px] font-medium uppercase tracking-[0.14em] text-teal-700"
            >
              Read the buyback terms
            </Link>
          </div>

          <div className="md:col-span-7">
            <ExchangeCalculator />
            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              Stone value and any deductions for damage are assessed in person. The estimate above is
              metal value only.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell max-w-2xl text-center">
          <h2 className="text-teal-900">Bring it in and watch it weighed</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Every valuation happens in front of you, on a calibrated scale, before anything is
            melted or priced. No back-room arithmetic.
          </p>
          <a
            href={visitEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-card bg-sindoor px-6 py-3.5 text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-[#8a2520]"
          >
            Book a valuation
          </a>
        </div>
      </section>
    </>
  );
}
