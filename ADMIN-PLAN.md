# Admin Panel — Plan

> Goal: the shop owner adds a new piece to the site from a phone, with a photo,
> and it appears on the collection page without a developer, a deploy, or a
> WhatsApp message.

Today the catalogue is `lib/data.ts` — six products in a TypeScript file. Adding
a seventh means editing code, committing, and pushing. That is the thing this
plan removes.

---

## §1 Scope

**In v1**

| Capability | Detail |
|---|---|
| Admin login | One password, one session cookie. No user management. |
| Product list | Photo, name, category, weight, live price, stock, published state. |
| Add / edit product | Every field the PDP renders, including the price inputs. |
| Delete product | Soft-safe: confirmation, then hard delete. |
| Photo upload | JPG/PNG/WebP up to 8 MB, stored on a CDN, served through `next/image`. |
| Stock count | `pieces` integer. `0` shows "Made to order" instead of "In stock". |
| Publish / draft | Draft rows never reach the public site. |
| Live price preview | The same maths as `lib/gold-rate.ts`, recomputed as the owner types. |

**Deliberately out of v1**

- Orders, customers, invoices, payments. The site sells by WhatsApp, and that
  does not change this week.
- Multi-user admin, roles, audit log. One shop, one owner, one password.
- Editing the gold rate from admin. It is a dated, hand-entered number; it stays
  a code change until it actually becomes a daily chore.
- Multiple photos per piece. The PDP is designed around one honest photograph.
  A gallery is a §10 item.

---

## §2 Where the data lives

Products have to survive a deploy, and Vercel's filesystem does not. So: a real
database.

**Postgres (Neon, via the Vercel Marketplace) + Drizzle ORM.**

Why this and not the alternatives:

- *SQLite / a JSON file in the repo* — Vercel's runtime filesystem is read-only
  apart from `/tmp`, which is per-instance and disposable. Writes would vanish.
- *A headless CMS* (Sanity, Contentful) — a good fit for editorial pages, wrong
  shape here. The site's whole argument is a published price breakup computed
  from weights and a live gold rate. In a CMS that maths either lives in the CMS
  or gets duplicated; in a database the product row is just inputs.
- *Firebase / DynamoDB* — no relational shape, and every price query becomes a
  client-side filter.
- *Supabase* — equivalent for this job. Neon wins only because the Vercel
  Marketplace wires `DATABASE_URL` into the project in one command.

Drizzle over Prisma: no generate step, no engine binary in the serverless bundle,
and the schema is plain TypeScript the rest of `lib/` can import types from.

Connection uses `@neondatabase/serverless` over HTTP, which is the shape
serverless functions want — no pool to exhaust.

---

## §3 Who gets in

One admin. A password hash in an environment variable, and a signed cookie.

- `ADMIN_PASSWORD_HASH` — scrypt hash, never the password itself.
- Login compares with `timingSafeEqual` after deriving the key.
- Session is `HMAC-SHA256(email + expiry, SESSION_SECRET)` in an `HttpOnly`,
  `Secure`, `SameSite=Lax` cookie, 7 days.
- Middleware guards every `/admin/*` path except `/admin/login`.
- Login is rate-limited in-process (5 tries / 15 min per IP). Best effort on
  serverless — it is a speed bump, not a wall.

Why not NextAuth / Clerk / Better Auth: those solve *many users, many
providers*. This is one person with one password. Adding an auth service adds a
dependency, an account, a dashboard, and a failure mode, and removes nothing.

Honest limitation: a single shared password cannot be revoked per device. If the
owner ever needs that, §10 has the migration.

---

## §4 Schema

```ts
products
  id            uuid    pk
  slug          text    unique          // URL, derived from name, editable
  name          text
  category      text                    // one of the six CategorySlug values
  karat         text                    // 24K | 22K | 18K
  metal         text                    // display string, e.g. "22K yellow gold"
  net_weight    numeric(8,2)            // grams — drives metal value
  gross_weight  numeric(8,2)
  stone_name    text    null
  stone_count   int     null
  stone_value   numeric(10,2) null      // ₹, tax-exclusive
  making_type   text                    // per-gram | percent | flat
  making_value  numeric(10,2)
  image_url     text
  alt           text                    // required — the PDP has no caption fallback
  story         text
  occasions     text[]                  // Wedding | Festive | Everyday | Gifting
  pieces        int     default 1       // stock on the shelf
  status        text    default 'draft' // draft | published
  created_at    timestamptz
  updated_at    timestamptz
```

`categories` stays in code. There are six, they have editorial copy, and adding
a seventh is a design decision, not a data entry.

---

## §5 Admin UI

```
/admin/login      password only
/admin            product table + "Add a piece"
/admin/products/new
/admin/products/[id]
```

The form is grouped the way the vendor thinks, not the way the schema is shaped:

1. **The piece** — name, category, occasion, story
2. **The gold** — karat, net weight, gross weight, making charge
3. **The stones** — optional; hidden until "has stones" is ticked
4. **The photo** — upload, alt text, preview crop
5. **The shelf** — pieces, publish toggle

A live price panel sits beside the form and updates as weights change, using
`priceBreakup()` so admin and PDP can never disagree.

Styling reuses the site's Temple Teal tokens — this is the shop's back office,
not a second brand. Denser spacing, same type.

---

## §6 How the public site reads it

- `lib/products.ts` replaces the `products` array in `lib/data.ts`, returning
  `Promise<CatalogueProduct[]>`, cached under the `products` tag.
- Every admin mutation calls `revalidateTag("products")`.
- Homepage, `/collections`, `/collections/[category]`, `/product/[slug]` and
  `generateMetadata` become async.
- `generateStaticParams` stays for categories (six, fixed). Products switch to
  on-demand rendering with `dynamicParams` — new pieces must not need a deploy.
- Draft rows are filtered in the query, not in the component, so a leak is
  impossible rather than unlikely.

---

## §7 Migration

A one-shot `scripts/seed.ts` inserts the six existing products verbatim,
pointing at the images already in `public/images/`. It is idempotent
(`on conflict do nothing`), so it is safe to run twice.

After that `lib/data.ts` keeps only the editorial exports — `proofPoints`,
`segments`, `signatureCollections`, `giftEdits`, `karigars`, `categories`.

---

## §8 Environment

| Var | Source |
|---|---|
| `DATABASE_URL` | Neon, written by `vercel integration add neon` |
| `ADMIN_PASSWORD_HASH` | generated locally, set via `vercel env add` |
| `SESSION_SECRET` | 32 random bytes, hex |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob |

`.env.local` for development, Vercel env for production. Nothing secret is
committed; `.gitignore` already covers `.env*`.

---

## §9 Verification

1. `tsc --noEmit` and `eslint` clean.
2. `next build` — 23 routes still build.
3. Unauthenticated `GET /admin` → redirect to `/admin/login`; no product data in
   the HTML.
4. Wrong password → 401, no cookie. Correct → cookie set, `/admin` renders.
5. Create a product in the UI → appears on `/collections/[category]` and its PDP
   within one revalidation, price matching the preview.
6. Delete it → 404 on the PDP, gone from the shelf.
7. Draft product → never reachable publicly, including by direct URL.
8. Existing six products still render with unchanged prices.

---

## §10 After v1

- Multiple photos, ordered gallery per piece.
- Gold-rate editing from admin with a dated history row per change.
- Per-device sessions (swap the shared password for a `users` table).
- Bulk publish/unpublish and CSV import for a full inventory count.
- A low-stock view — `pieces <= 1` across the shop on the admin home.
