import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { getProductRowForAdmin } from "@/lib/products";

export const metadata: Metadata = { title: "Edit a piece" };

type Params = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Params) {
  const { id } = await params;
  const row = await getProductRowForAdmin(id);
  if (!row) notFound();

  return (
    <div>
      <Link
        href="/admin"
        className="text-[11px] uppercase tracking-[0.16em] text-muted hover:text-teal-900"
      >
        ← The shelf
      </Link>
      <h1 className="mt-4 font-display text-2xl text-teal-900">{row.name}</h1>
      <p className="mt-1 mb-8 text-[13px] text-muted">
        {row.status === "published" ? "Live on the site." : "Draft — nobody can see this yet."}
      </p>

      <ProductForm product={row} />
    </div>
  );
}
