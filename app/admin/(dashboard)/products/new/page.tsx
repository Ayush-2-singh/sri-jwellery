import type { Metadata } from "next";
import Link from "next/link";
import { ProductForm } from "@/components/admin/product-form";

export const metadata: Metadata = { title: "Add a piece" };

export default function NewProductPage() {
  return (
    <div>
      <Link
        href="/admin"
        className="text-[11px] uppercase tracking-[0.16em] text-muted hover:text-teal-900"
      >
        ← The shelf
      </Link>
      <h1 className="mt-4 font-display text-2xl text-teal-900">Add a piece</h1>
      <p className="mt-1 mb-8 text-[13px] text-muted">
        Weights and making charge, not a price — the price is calculated from today&rsquo;s rate.
      </p>

      <ProductForm />
    </div>
  );
}
