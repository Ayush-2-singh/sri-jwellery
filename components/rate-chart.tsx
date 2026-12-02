import { rateChange, rateHistory, rupees } from "@/lib/gold-rate";

const W = 640;
const H = 180;
const PAD = { top: 16, right: 12, bottom: 26, left: 52 };

export function RateChart() {
  const values = rateHistory.map((d) => d.rate);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const { diff, pct } = rateChange();

  const x = (i: number) =>
    PAD.left + (i * (W - PAD.left - PAD.right)) / (rateHistory.length - 1);
  const y = (v: number) =>
    PAD.top + (1 - (v - min) / span) * (H - PAD.top - PAD.bottom);

  const line = rateHistory.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(d.rate)}`).join(" ");
  const area = `${line} L${x(rateHistory.length - 1)},${H - PAD.bottom} L${x(0)},${H - PAD.bottom} Z`;
  const last = rateHistory[rateHistory.length - 1];

  return (
    <figure>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <figcaption className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
          22K per gram · last 8 days
        </figcaption>
        <p className="tabular text-[13px]">
          <span className={diff >= 0 ? "text-teal-700" : "text-sindoor"}>
            {diff >= 0 ? "▲" : "▼"} {rupees(Math.abs(diff))} ({pct.toFixed(1)}%)
          </span>
          <span className="ml-2 text-muted">over the period</span>
        </p>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full"
        role="img"
        aria-label={`22K gold rate from ${rupees(rateHistory[0].rate)} to ${rupees(last.rate)} per gram over eight days`}
      >
        <defs>
          <linearGradient id="rate-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1c5a56" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#1c5a56" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[max, (max + min) / 2, min].map((v) => (
          <g key={v}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(v)}
              y2={y(v)}
              stroke="#e6dfd2"
              strokeWidth="1"
              strokeDasharray={v === (max + min) / 2 ? "3 4" : undefined}
            />
            <text x={PAD.left - 8} y={y(v) + 3.5} textAnchor="end" fontSize="10" fill="#6b6459">
              {Math.round(v).toLocaleString("en-IN")}
            </text>
          </g>
        ))}

        <path d={area} fill="url(#rate-fill)" />
        <path d={line} fill="none" stroke="#1c5a56" strokeWidth="1.75" strokeLinecap="round" />

        <circle cx={x(rateHistory.length - 1)} cy={y(last.rate)} r="3.5" fill="#9e2b25" />

        {rateHistory.map((d, i) => (
          <text
            key={d.date}
            x={x(i)}
            y={H - 8}
            textAnchor="middle"
            fontSize="10"
            fill="#6b6459"
          >
            {d.date}
          </text>
        ))}
      </svg>
    </figure>
  );
}
