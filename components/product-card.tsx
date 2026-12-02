import Image from "next/image";
import Link from "next/link";
import type { CatalogueProduct } from "@/lib/data";
import { makingLabel, rupees } from "@/lib/gold-rate";

export function ProductCard({ product }: { product: CatalogueProduct }) {
  return (
    <article className="group">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="zoom-frame relative aspect-[4/5] overflow-hidden rounded-card bg-[#f3ece0]">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="mt-4">
          <h3 className="font-display text-lg leading-snug text-teal-900">{product.name}</h3>
          <p className="mt-1 text-[13px] text-muted">
            {product.metal} · {product.weightLabel}
          </p>
          <p className="tabular mt-2 text-[15px] font-medium text-ink">
            {rupees(product.price)}
            <span className="ml-1.5 text-[11px] font-normal text-muted">incl. GST</span>
          </p>
          <p className="mt-0.5 text-[11px] text-muted/90">
            Making {makingLabel(product.making)}
          </p>
        </div>
      </Link>
    </article>
  );
}
