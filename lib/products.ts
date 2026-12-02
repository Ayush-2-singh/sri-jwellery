import { and, asc, desc, eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import type { CatalogueProduct, CategorySlug } from "./data";
import { db } from "./db/client";
import { products as table, type ProductRow } from "./db/schema";
import { productPrice, type Karat, type MakingCharge } from "./gold-rate";

/**
 * The catalogue, read from Postgres.
 *
 * Every read carries the `products` cache tag; every admin mutation calls
 * `revalidateTag("products")`. That is the whole invalidation story — no cron,
 * no polling, and no path for a draft row to reach the public site because the
 * filter is in the query.
 */

function toProduct(row: ProductRow): CatalogueProduct {
  const stone =
    row.stoneName && row.stoneCount !== null && row.stoneValue !== null
      ? { name: row.stoneName, count: row.stoneCount, value: row.stoneValue }
      : undefined;

  const making: MakingCharge =
    row.makingType === "per-gram"
      ? { type: "per-gram", value: row.makingValue }
      : row.makingType === "percent"
        ? { type: "percent", value: row.makingValue }
        : { type: "flat", value: row.makingValue };

  const karat = row.karat as Karat;

  return {
    slug: row.slug,
    name: row.name,
    category: row.category as CategorySlug,
    karat,
    metal: row.metal,
    netWeight: row.netWeight,
    grossWeight: row.grossWeight,
    stone,
    making,
    image: row.imageUrl,
    alt: row.alt,
    story: row.story,
    occasions: row.occasions,
    pieces: row.pieces,
    price: productPrice({
      karat,
      netWeight: row.netWeight,
      stoneValue: row.stoneValue ?? undefined,
      making,
    }),
    weightLabel: `${row.netWeight.toFixed(2)} g`,
  } satisfies CatalogueProduct;
}

export async function getProducts(): Promise<CatalogueProduct[]> {
  "use cache";
  cacheTag("products");

  const rows = await db
    .select()
    .from(table)
    .where(eq(table.status, "published"))
    .orderBy(asc(table.category), desc(table.createdAt));

  return rows.map(toProduct);
}

export async function getProduct(slug: string): Promise<CatalogueProduct | undefined> {
  "use cache";
  cacheTag("products");

  const [row] = await db
    .select()
    .from(table)
    .where(and(eq(table.slug, slug), eq(table.status, "published")))
    .limit(1);

  return row ? toProduct(row) : undefined;
}

export async function productsIn(category: CategorySlug): Promise<CatalogueProduct[]> {
  "use cache";
  cacheTag("products");

  const rows = await db
    .select()
    .from(table)
    .where(and(eq(table.status, "published"), eq(table.category, category)))
    .orderBy(desc(table.createdAt));

  return rows.map(toProduct);
}

/** Category tiles on /collections show how many pieces each shelf actually holds. */
export async function productCounts(): Promise<Record<string, number>> {
  "use cache";
  cacheTag("products");

  const rows = await db
    .select({ category: table.category })
    .from(table)
    .where(eq(table.status, "published"));

  const counts: Record<string, number> = {};
  for (const row of rows) counts[row.category] = (counts[row.category] ?? 0) + 1;
  return counts;
}

/** Admin-only reads: drafts included. Never called from a public page. */
export async function getAllProductsForAdmin() {
  return db.select().from(table).orderBy(desc(table.createdAt));
}

export async function getProductRowForAdmin(id: string) {
  const [row] = await db.select().from(table).where(eq(table.id, id)).limit(1);
  return row;
}

