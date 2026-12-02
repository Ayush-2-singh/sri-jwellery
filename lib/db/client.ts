import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

/**
 * A single pooled connection reused across invocations in the same serverless
 * instance. Kept on `globalThis` so Next's dev-mode module reloading does not
 * open a new pool on every edit.
 */
const globalForPg = globalThis as unknown as { __sriPool?: Pool };

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Run `npm run db:local` for a project-local Postgres, or set the Neon connection string from the Vercel dashboard.",
    );
  }
  return new Pool({
    connectionString,
    max: 5,
    // Neon's pooled endpoint needs TLS; a local cluster does not.
    ssl: /neon\.tech|sslmode=require/.test(connectionString)
      ? { rejectUnauthorized: false }
      : undefined,
  });
}

export const pool = globalForPg.__sriPool ?? createPool();
if (process.env.NODE_ENV !== "production") globalForPg.__sriPool = pool;

export const db = drizzle(pool, { schema });
export { schema };
