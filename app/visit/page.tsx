import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { site, visitEnquiry, defaultEnquiry } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit Us",
  description:
    "Sri Jewellery is at Vijay Nagar Chauraha, Lucknow. Opening hours, directions, phone and a 20-minute consultation booking.",
};

const gettingHere = [
  {
    label: "By car",
    body: "We are on the chauraha itself, first floor above the bank. Paid parking is available in the market lane behind the building.",
  },
  {
    label: "By auto / cab",
    body: "Ask for Vijay Nagar Chauraha — every driver knows it. We are the maroon-and-ivory signage on the north-east corner.",
  },
  {
    label: "What to bring",
    body: "Nothing, for a first visit. If you want an exchange valuation, bring the gold and any old bills you have.",
  },
  {
    label: "Languages",
    body: "Hindi and English at the counter. Awadhi, if you get the owner talking about his grandfather's shop.",
  },
];

export default function VisitPage() {
  return (
    <>
      <section className="section pb-10 md:pb-12">
        <div className="shell">
          <SectionHeading
            as="h1"
            eyebrow={`${site.landmark}, ${site.city}`}
            title="Visit us"
            lead="Walk in whenever we are open, or book a slot so the pieces you want are already on the table."
          />
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className="shell grid gap-8 md:grid-cols-12 md:gap-10">
          {/* Details */}
          <div className="md:col-span-5">
            <div className="rounded-card border border-line bg-white/50 p-6">
              <h2 className="font-display text-xl text-teal-900">The showroom</h2>
              <address className="mt-3 space-y-0.5 text-[14px] not-italic leading-relaxed text-ink/85">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>

              <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-[13px]">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4">
                    <dt className="text-muted">{h.days}</dt>
                    <dd className="tabular text-ink/85">{h.time}</dd>
                  </div>
                ))}
              </dl>

              <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-[13px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Phone</dt>
                  <dd>
                    <a href={`tel:${site.phone}`} className="tabular text-teal-700">
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`} className="text-teal-700">
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-2.5">
                <a
                  href={visitEnquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-card bg-sindoor px-5 py-3.5 text-center text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-[#8a2520]"
                >
                  Book a {site.consultationMinutes}-minute visit
                </a>
                <a
                  href={defaultEnquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-card border border-teal-900/25 px-5 py-3.5 text-center text-[13px] font-medium text-teal-900 transition-colors hover:border-teal-900"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="md:col-span-7">
            <div className="overflow-hidden rounded-card border border-line bg-[#f3ece0]">
              <iframe
                title={`Map showing ${site.name} at ${site.landmark}, ${site.city}`}
                src="https://maps.google.com/maps?q=Vijay%20Nagar%20Chauraha%20Lucknow&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0 md:h-[420px]"
              />
            </div>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block border-b border-gold pb-0.5 text-[12px] font-medium uppercase tracking-[0.14em] text-teal-700"
            >
              Get directions
            </a>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-[#f6f0e4]">
        <div className="shell">
          <SectionHeading eyebrow="Getting here" title="Practical things" />
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {gettingHere.map((item) => (
              <div key={item.label} className="border-t border-gold/40 pt-4">
                <dt className="font-display text-lg text-teal-900">{item.label}</dt>
                <dd className="mt-2 text-[13px] leading-relaxed text-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="shell max-w-2xl text-center">
          <h2 className="text-teal-900">Free cleaning, any day</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Bring any piece you own — ours or not — and we will clean and polish it while you wait.
            Fifteen minutes, no charge, no expectation to buy.
          </p>
        </div>
      </section>
    </>
  );
}
