import Image from "next/image";
import Link from "next/link";
import { DeleteProductButton } from "@/components/admin/delete-product-button";
import { getCategory } from "@/lib/data";
import { productPrice, rupees, type Karat } from "@/lib/gold-rate";
import type { MakingCharge } from "@/lib/gold-rate";
import { getAllProductsForAdmin } from "@/lib/products";

type SearchParams = Promise<{ saved?: string; deleted?: string }>;

export default async function AdminHome({ searchParams }: { searchParams: SearchParams }) {
  const { saved, deleted } = await searchParams;
  const rows = await getAllProductsForAdmin();

  const published = rows.filter((r) => r.status === "published");
  const drafts = rows.length - published.length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-teal-900">The shelf</h1>
          <p className="mt-1 text-[13px] text-muted">
            {published.length} published{drafts > 0 ? ` · ${drafts} draft` : ""} ·{" "}
            {rows.length} total
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-card bg-teal-900 px-4 py-2.5 text-[12px] font-medium tracking-wide text-ivory transition-colors hover:bg-teal-700"
        >
          Add a piece
        </Link>
      </div>

      {(saved || deleted) && (
        <p
          role="status"
          className="mt-5 rounded-card border border-teal-900/15 bg-teal-900/5 px-4 py-2.5 text-[12px] text-teal-800"
        >
          {deleted ? "Piece deleted." : "Saved. It is live on the site."}
        </p>
      )}

      {rows.length === 0 ? (
        <p className="mt-10 text-[13px] text-muted">
          Nothing on the shelf yet. Add the first piece.
        </p>
      ) : (
        <ul className="mt-6 space-y-2.5">
          {rows.map((row) => {
            const price = productPrice({
              karat: row.karat as Karat,
              netWeight: row.netWeight,
              stoneValue: row.stoneValue ?? undefined,
              making: {
                type: row.makingType,
                value: row.makingValue,
              } as MakingCharge,
            });

            return (
              <li
                key={row.id}
                className="grid grid-cols-[64px_1fr] items-center gap-4 rounded-card border border-line bg-white/70 p-3 sm:grid-cols-[64px_1fr_auto] md:grid-cols-[64px_2fr_1fr_auto_auto]"
              >
                <div className="relative aspect-square overflow-hidden rounded-md bg-[#f3ece0]">
                  <Image
                    src={row.imageUrl}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-[14px] font-medium text-teal-900">{row.name}</p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {getCategory(row.category)?.name ?? row.category} · {row.netWeight.toFixed(2)} g
                    {row.pieces === 0 ? " · made to order" : ` · ${row.pieces} pc`}
                  </p>
                </div>

                <p className="tabular hidden text-[13px] text-ink/80 md:block">{rupees(price)}</p>

                <span
                  className={`hidden w-fit rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] sm:block ${
                    row.status === "published"
                      ? "bg-teal-900/8 text-teal-800"
                      : "bg-gold/12 text-[#8a6a2f]"
                  }`}
                >
                  {row.status}
                </span>

                <div className="col-span-2 flex items-center gap-4 sm:col-span-1 sm:justify-end">
                  <Link
                    href={`/admin/products/${row.id}`}
                    className="text-[12px] text-teal-800 underline decoration-gold underline-offset-4 hover:text-teal-900"
                  >
                    Edit
                  </Link>
                  <DeleteProductButton id={row.id} name={row.name} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
