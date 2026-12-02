import Link from "next/link";
import { defaultEnquiry, nav, site } from "@/lib/site";

export function SiteFooter() {
  const year = site.copyrightYear;

  return (
    <footer className="border-t border-line bg-ivory">
      <div className="shell grid gap-10 py-14 md:grid-cols-12 md:gap-8 md:py-16">
        <div className="md:col-span-4">
          <Link href="/" className="font-display text-2xl text-teal-900">
            Sri <span className="text-[0.7em] uppercase tracking-[0.28em] text-muted">Jewellery</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {site.trustLine} Fine gold and bridal jewellery at {site.landmark}, weighing every
            piece in front of you since {site.established}.
          </p>
          <p className="mt-5 font-display text-lg text-teal-700">{site.masterLine}</p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">Visit</h3>
          <address className="mt-4 space-y-0.5 text-sm not-italic leading-relaxed text-ink/80">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block border-b border-gold pb-0.5 text-[13px] text-teal-700"
          >
            Open in Google Maps
          </a>
          <dl className="mt-5 space-y-1 text-[13px] text-muted">
            {site.hours.map((h) => (
              <div key={h.days} className="flex justify-between gap-4">
                <dt>{h.days}</dt>
                <dd className="tabular text-ink/70">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-ink/80">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-teal-900">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/gifting" className="transition-colors hover:text-teal-900">
                Gifting
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">Talk to us</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-ink/80">
            <li>
              <a href={`tel:${site.phone}`} className="tabular hover:text-teal-900">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-teal-900">
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={defaultEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-900"
              >
                WhatsApp us
              </a>
            </li>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-teal-900"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. BIS hallmarked. Prices indicative — confirmed at billing.
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/house#buyback" className="hover:text-teal-900">
              Buyback terms
            </Link>
            <Link href="/house#proof" className="hover:text-teal-900">
              Hallmark &amp; HUID
            </Link>
            <Link href="/visit" className="hover:text-teal-900">
              Contact
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
