/**
 * Gold rate + price maths.
 *
 * The rate is a dated, hand-maintained entry — never scraped. If the date is
 * stale the UI says so rather than pretending the number is live.
 */

export const rateAsOf = "2026-12-02";
export const rateAsOfLabel = "2 December 2026";
export const rateUpdatedAt = "10:30 AM";

/** Indicative selling rate per gram, ₹. Final price is confirmed at billing. */
export const rates = {
  "24K": 7830,
  "22K": 7180,
  "18K": 5875,
} as const;

export type Karat = keyof typeof rates;

export const gstRate = 0.03;

/** Last eight trading days of the 22K rate, newest last. */
export const rateHistory = [
  { date: "25 Nov", rate: 7095 },
  { date: "26 Nov", rate: 7110 },
  { date: "27 Nov", rate: 7102 },
  { date: "28 Nov", rate: 7140 },
  { date: "29 Nov", rate: 7158 },
  { date: "30 Nov", rate: 7172 },
  { date: "1 Dec", rate: 7166 },
  { date: "2 Dec", rate: 7180 },
] as const;

export type MakingCharge =
  | { type: "per-gram"; value: number }
  | { type: "percent"; value: number }
  | { type: "flat"; value: number };

export type BreakupInput = {
  karat: Karat;
  netWeight: number;
  stoneValue?: number;
  making: MakingCharge;
};

export type Breakup = {
  metalValue: number;
  making: number;
  stoneValue: number;
  gst: number;
  total: number;
  ratePerGram: number;
  netWeight: number;
};

const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function rupees(value: number) {
  return INR.format(Math.round(value));
}

export function priceBreakup({
  karat,
  netWeight,
  stoneValue = 0,
  making,
}: BreakupInput): Breakup {
  const ratePerGram = rates[karat];
  const metalValue = ratePerGram * netWeight;

  let makingValue: number;
  if (making.type === "per-gram") makingValue = making.value * netWeight;
  else if (making.type === "percent") makingValue = (metalValue * making.value) / 100;
  else makingValue = making.value;

  const taxable = metalValue + makingValue + stoneValue;
  const gst = taxable * gstRate;

  return {
    metalValue,
    making: makingValue,
    stoneValue,
    gst,
    total: taxable + gst,
    ratePerGram,
    netWeight,
  };
}

/** Total price for a product, rounded the way a shop counter rounds. */
export function productPrice(input: BreakupInput) {
  return Math.round(priceBreakup(input).total);
}

/**
 * Exchange estimate. Our published promise: full metal value at the buying
 * rate, no making-charge clawback and no "melting loss".
 */
export function exchangeEstimate(grams: number, karat: Karat) {
  const metalValue = rates[karat] * grams;
  return { grams, karat, metalValue, payable: metalValue };
}

export function makingLabel(making: MakingCharge) {
  if (making.type === "per-gram") return `${rupees(making.value)} per gram`;
  if (making.type === "percent") return `${making.value}% of metal value`;
  return `${rupees(making.value)} flat`;
}

export function rateChange() {
  const first = rateHistory[0].rate;
  const last = rateHistory[rateHistory.length - 1].rate;
  const diff = last - first;
  return { diff, pct: (diff / first) * 100 };
}
