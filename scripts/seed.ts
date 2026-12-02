/**
 * Seeds the six pieces that used to live in `lib/data.ts`.
 *
 * Idempotent: re-running skips rows whose slug already exists, so it is safe
 * after a partial failure and safe to run against a database someone has since
 * edited by hand.
 *
 *   npm run db:seed
 */
import { db, pool } from "../lib/db/client";
import { products } from "../lib/db/schema";
import { seedProducts } from "./seed-data";

async function main() {
  const rows = seedProducts.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    karat: p.karat,
    metal: p.metal,
    netWeight: p.netWeight,
    grossWeight: p.grossWeight,
    stoneName: p.stone?.name ?? null,
    stoneCount: p.stone?.count ?? null,
    stoneValue: p.stone?.value ?? null,
    makingType: p.making.type,
    makingValue: p.making.value,
    imageUrl: p.image,
    alt: p.alt,
    story: p.story,
    occasions: [...p.occasions],
    pieces: p.pieces,
    status: "published",
  }));

  const inserted = await db
    .insert(products)
    .values(rows)
    .onConflictDoNothing({ target: products.slug })
    .returning({ slug: products.slug });

  console.log(`seeded ${inserted.length} of ${rows.length} pieces`);
  console.log(
    inserted.length === rows.length
      ? "all rows new"
      : `already present: ${rows
          .map((r) => r.slug)
          .filter((s) => !inserted.some((i) => i.slug === s))
          .join(", ")}`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
