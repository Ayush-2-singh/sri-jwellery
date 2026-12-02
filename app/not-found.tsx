import Link from "next/link";
import { Ornament } from "@/components/ornament";

export default function NotFound() {
  return (
    <section className="section">
      <div className="shell flex max-w-xl flex-col items-center gap-5 text-center">
        <Ornament className="w-10 text-gold" />
        <h1 className="text-teal-900">That shelf isn&apos;t here</h1>
        <p className="text-[15px] leading-relaxed text-muted">
          The page may have moved, or the piece may already be with its owner. Most things are still
          in the showcase.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/collections"
            className="rounded-card bg-teal-900 px-6 py-3.5 text-[13px] font-medium text-ivory"
          >
            Browse collections
          </Link>
          <Link
            href="/visit"
            className="rounded-card border border-teal-900/25 px-6 py-3.5 text-[13px] font-medium text-teal-900"
          >
            Visit us
          </Link>
        </div>
      </div>
    </section>
  );
}
