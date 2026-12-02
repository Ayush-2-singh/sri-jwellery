import { defineConfig } from "drizzle-kit";

/**
 * Migrations run against whatever DATABASE_URL points at — the local cluster in
 * development, Neon in production. Never hardcode a credential here.
 */
export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "postgres://postgres@127.0.0.1:55432/sri_jewellery",
  },
  strict: true,
  verbose: true,
});
