"use client";

import { useMemo, useState } from "react";
import { exchangeEstimate, rupees, type Karat } from "@/lib/gold-rate";

const karats: Karat[] = ["24K", "22K", "18K"];

export function ExchangeCalculator() {
  const [grams, setGrams] = useState("10");
  const [karat, setKarat] = useState<Karat>("22K");

  const parsed = Number.parseFloat(grams.replace(",", ".")) || 0;
  const estimate = useMemo(() => exchangeEstimate(parsed, karat), [parsed, karat]);

  return (
    <div className="rounded-card border border-line bg-white/60 p-5 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Old gold, in grams
          </span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.1"
            value={grams}
            onChange={(e) => setGrams(e.target.value)}
            className="tabular mt-2 w-full rounded-card border border-line bg-ivory px-3.5 py-2.5 text-base text-ink outline-none focus:border-teal-700"
          />
        </label>

        <fieldset>
          <legend className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Purity
          </legend>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {karats.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setKarat(k)}
                aria-pressed={karat === k}
                className={`tabular rounded-card border py-2.5 text-[13px] transition-colors ${
                  karat === k
                    ? "border-teal-900 bg-teal-900 text-ivory"
                    : "border-line bg-ivory text-ink/75 hover:border-teal-700"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Metal value, no deductions</p>
          <p className="tabular mt-1 font-display text-3xl text-teal-900">{rupees(estimate.payable)}</p>
        </div>
        <p className="max-w-[15rem] text-[11px] leading-relaxed text-muted">
          {parsed > 0
            ? `${parsed} g of ${karat} at today's buying rate — the same rate we sell at. No melting loss, no making-charge clawback.`
            : "Enter a weight to see the estimate."}
        </p>
      </div>
    </div>
  );
}
