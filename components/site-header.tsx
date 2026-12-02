"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site, visitEnquiry } from "@/lib/site";
import { rates } from "@/lib/gold-rate";

const rate = rates["22K"].toLocaleString("en-IN");

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Utility bar — the rate is the first thing a local jeweller's customer wants */}
      <div className="bg-teal-900 text-ivory">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-[11px] tracking-[0.08em]">
          <p className="tabular">
            <span className="text-gold-light">22K gold</span>{" "}
            <span className="font-medium">₹{rate}/g</span>
            <span className="text-ivory/55"> · updated today, 10:30 AM</span>
          </p>
          <div className="flex items-center gap-4 text-ivory/75">
            <span className="hidden sm:inline">Open till 8:30 pm</span>
            <a href={`tel:${site.phone}`} className="hover:text-gold-light">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-ivory/92 backdrop-blur-md">
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-20">
          <Link href="/" className="group flex items-baseline gap-2.5" aria-label={`${site.name} — home`}>
            <span className="font-display text-2xl leading-none tracking-tight text-teal-900 md:text-[1.7rem]">
              Sri
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.28em] text-muted sm:inline">
              Jewellery
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] tracking-wide text-ink/80 transition-colors hover:text-teal-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={visitEnquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-card bg-sindoor px-4 py-2.5 text-[12px] font-medium tracking-wide text-ivory transition-colors hover:bg-[#8a2520] sm:inline-block"
            >
              Book a visit
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-card text-teal-900 md:hidden"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {open && (
          <div id="mobile-nav" className="border-t border-line bg-ivory md:hidden">
            <nav aria-label="Mobile" className="shell flex flex-col py-2">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line/70 py-3.5 font-display text-xl text-teal-900 last:border-0"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={visitEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 mb-4 rounded-card bg-sindoor px-4 py-3.5 text-center text-sm font-medium text-ivory"
              >
                Book a {site.consultationMinutes}-minute visit
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
