"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Countdown =
  | { days: number; passed: true; label: string }
  | { days: number; passed: false; weeks: number; label: string };

/** Computed from an event handler, never during render. */
function computeCountdown(value: string): Countdown | null {
  if (!value) return null;
  const target = new Date(value);
  if (Number.isNaN(target.getTime())) return null;

  const days = Math.ceil((target.getTime() - Date.now()) / 86_400_000);
  const label = target.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return days < 0
    ? { days: 0, passed: true, label }
    : { days, passed: false, weeks: Math.floor(days / 7), label };
}

const budgets = ["Under ₹1L", "₹1L – ₹3L", "₹3L – ₹6L", "₹6L+", "Not sure yet"];
const slots = ["Morning", "Afternoon", "Evening"];

export function BridalPlanner() {
  const [weddingDate, setWeddingDate] = useState("");
  const [countdown, setCountdown] = useState<Countdown | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState(budgets[1]);
  const [slot, setSlot] = useState(slots[0]);

  const message = [
    `Hello ${site.name}! I'd like to book a bridal consultation.`,
    name && `Name: ${name}`,
    phone && `Phone: ${phone}`,
    weddingDate && `Wedding date: ${weddingDate}`,
    `Budget: ${budget}`,
    `Preferred time: ${slot}`,
  ]
    .filter(Boolean)
    .join("\n");

  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div className="grid gap-6 md:grid-cols-12 md:gap-8">
      {/* Countdown */}
      <div className="md:col-span-5">
        <div className="rounded-card border border-line bg-white/60 p-5 md:p-6">
          <label className="block">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              Your wedding date
            </span>
            <input
              type="date"
              value={weddingDate}
              onChange={(e) => {
                setWeddingDate(e.target.value);
                setCountdown(computeCountdown(e.target.value));
              }}
              className="mt-2 w-full rounded-card border border-line bg-ivory px-3.5 py-2.5 text-sm text-ink outline-none focus:border-teal-700"
            />
          </label>

          <div className="mt-5 border-t border-line pt-5" aria-live="polite">
            {countdown ? (
              countdown.passed ? (
                <p className="text-[13px] text-muted">
                  That date has passed — congratulations are still in order. Tell us about the next
                  one and we&apos;ll plan around it.
                </p>
              ) : (
                <>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    {countdown.label}
                  </p>
                  <p className="tabular mt-1 font-display text-4xl text-teal-900">
                    {countdown.days}
                    <span className="ml-2 text-sm font-normal text-muted">days to go</span>
                  </p>
                  <p className="mt-2 text-[12px] leading-relaxed text-muted">
                    {countdown.days > 90
                      ? "Comfortable timeline. Start with the bridal set — it takes 3–4 weeks to make."
                      : countdown.days > 45
                        ? "Tight but workable. Book this week so the workshop has the run-up."
                        : "Come in now. We can deliver on a short timeline for in-stock pieces."}
                  </p>
                </>
              )
            ) : (
              <p className="text-[13px] leading-relaxed text-muted">
                Add your date and we&apos;ll work backwards — the set takes 3–4 weeks in the
                workshop.
              </p>
            )}
          </div>
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-muted">
          The date is only used for this message. We don&apos;t store it.
        </p>
      </div>

      {/* Appointment */}
      <div className="md:col-span-7">
        <div className="rounded-card border border-line bg-white/60 p-5 md:p-6">
          <h3 className="font-display text-xl text-teal-900">Book the consultation</h3>
          <p className="mt-1.5 text-[13px] text-muted">
            {site.consultationMinutes} minutes, one table, no obligation to buy.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-card border border-line bg-ivory px-3.5 py-2.5 text-sm outline-none placeholder:text-muted/60 focus:border-teal-700"
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Phone
              </span>
              <input
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp number"
                className="tabular mt-1.5 w-full rounded-card border border-line bg-ivory px-3.5 py-2.5 text-sm outline-none placeholder:text-muted/60 focus:border-teal-700"
              />
            </label>

            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Budget band
              </span>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1.5 w-full rounded-card border border-line bg-ivory px-3.5 py-2.5 text-sm outline-none focus:border-teal-700"
              >
                {budgets.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                Preferred time
              </span>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="mt-1.5 w-full rounded-card border border-line bg-ivory px-3.5 py-2.5 text-sm outline-none focus:border-teal-700"
              >
                {slots.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>

          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block rounded-card bg-teal-900 px-5 py-3.5 text-center text-[13px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700"
          >
            Send on WhatsApp
          </a>
          <p className="mt-2.5 text-center text-[11px] text-muted">
            Opens WhatsApp with your details filled in. Nothing is booked until we reply.
          </p>
        </div>
      </div>
    </div>
  );
}
