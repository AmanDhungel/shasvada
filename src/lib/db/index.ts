import "server-only";

import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type DB = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __shasvadaDb?: DB };

/**
 * Returns the database client, or null when DATABASE_URL is not set yet
 * (so the site still builds and runs before Supabase is connected).
 *
 * On Vercel use Supabase's *transaction pooler* URL (port 6543).
 * Prepared statements are turned off because the pooler does not support them.
 */
export function getDb(): DB | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!globalForDb.__shasvadaDb) {
    const client = postgres(url, {
      prepare: false,
      max: 1,
      idle_timeout: 20,
      connect_timeout: 10,
      ssl: url.includes("localhost") || url.includes("127.0.0.1") ? false : "require",
    });
    globalForDb.__shasvadaDb = drizzle(client, { schema });
  }
  return globalForDb.__shasvadaDb;
}

export { schema };
