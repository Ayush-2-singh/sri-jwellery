import {
  index,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

/**
 * One row per piece on the shelf.
 *
 * The product row deliberately stores *inputs*, never a price: the price is
 * derived from net weight, making charge and the gold rate at read time. That
 * is what keeps the admin preview and the product page in agreement when the
 * rate moves.
 */
export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    /** URL segment, e.g. "temple-motif-necklace". Editable, must be unique. */
    slug: text("slug").notNull(),

    name: text("name").notNull(),

    /** One of the six CategorySlug values; enforced in app code, not a DB enum. */
    category: text("category").notNull(),

    /** 24K | 22K | 18K — the key into the gold rate table. */
    karat: text("karat").notNull(),

    /** Display string, e.g. "22K yellow gold". */
    metal: text("metal").notNull(),

    /** Grams. Drives metal value; the number the customer actually pays for. */
    netWeight: numeric("net_weight", { precision: 8, scale: 2, mode: "number" }).notNull(),
    grossWeight: numeric("gross_weight", { precision: 8, scale: 2, mode: "number" }).notNull(),

    /** Optional stone line. All three present or all three absent. */
    stoneName: text("stone_name"),
    stoneCount: integer("stone_count"),
    stoneValue: numeric("stone_value", { precision: 10, scale: 2, mode: "number" }),

    /** per-gram | percent | flat */
    makingType: text("making_type").notNull(),
    makingValue: numeric("making_value", { precision: 10, scale: 2, mode: "number" }).notNull(),

    imageUrl: text("image_url").notNull(),
    /** Required: the product page has no caption fallback, so alt text is a field, not a nicety. */
    alt: text("alt").notNull(),

    story: text("story").notNull(),
    occasions: text("occasions").array().notNull().default([]),

    /** Physical pieces on the shelf. 0 means "made to order". */
    pieces: integer("pieces").notNull().default(1),

    /** draft | published */
    status: text("status").notNull().default("draft"),

    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("products_slug_idx").on(table.slug),
    index("products_status_category_idx").on(table.status, table.category),
  ],
);

export type ProductRow = typeof products.$inferSelect;
export type NewProductRow = typeof products.$inferInsert;
