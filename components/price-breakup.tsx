import { rupees, type Breakup } from "@/lib/gold-rate";

export function PriceBreakup({
  breakup,
  makingLabelText,
  stoneName,
  open = false,
}: {
  breakup: Breakup;
  makingLabelText: string;
  stoneName?: string;
  open?: boolean;
}) {
  return (
    <details
      open={open}
      className="group mt-3 rounded-card border border-line bg-white/50 [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="flex cursor-pointer items-center justify-between gap-4 px-4 py-3 text-[13px] font-medium text-teal-900">
        <span>Price breakup</span>
        <span className="flex items-center gap-1.5 text-[11px] font-normal text-muted">
          {open ? "Hide" : "Show"}
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            aria-hidden="true"
            className="transition-transform group-open:rotate-180"
          >
            <path d="M1 3.5 5 7l4-3.5" stroke="currentColor" strokeWidth="1.2" fill="none" />
          </svg>
        </span>
      </summary>

      <dl className="space-y-2 border-t border-line px-4 py-3.5 text-[13px]">
        <Row
          label={`Metal value · ${breakup.netWeight.toFixed(2)} g @ ${rupees(breakup.ratePerGram)}/g`}
          value={rupees(breakup.metalValue)}
        />
        <Row label={`Making charges · ${makingLabelText}`} value={rupees(breakup.making)} />
        {breakup.stoneValue > 0 && (
          <Row label={`Stones · ${stoneName ?? "natural diamond"}`} value={rupees(breakup.stoneValue)} />
        )}
        <Row label="GST @ 3%" value={rupees(breakup.gst)} />
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-2.5">
          <dt className="font-medium text-teal-900">Total</dt>
          <dd className="tabular font-display text-lg text-teal-900">{rupees(breakup.total)}</dd>
        </div>
      </dl>

      <p className="border-t border-line px-4 py-2.5 text-[11px] leading-relaxed text-muted">
        Metal value uses today&apos;s 22K/18K selling rate. Making charges are fixed — not a
        percentage game. Final price is confirmed when the piece is billed.
      </p>
    </details>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="tabular shrink-0 text-ink/85">{value}</dd>
    </div>
  );
}
