import "server-only";

import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { normalizeDatabaseUrl } from "./url";

type DB = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __shasvadaDb?: DB };

/**
 * Returns the database client, or null when DATABASE_URL is not set yet
 * (so the site still builds and runs before Supabase is connected).
 *
 * On Vercel use Supabase's *transaction pooler* URL (port 6543).
 * Prepared statements are turned off because the pooler does not support them.
 *
 * Never throws: a malformed DATABASE_URL is logged and treated as "no database",
 * so the contact form still emails the team.
 */
export function getDb(): DB | null {
  const raw = process.env.DATABASE_URL;
  if (!raw) return null;
  if (!globalForDb.__shasvadaDb) {
    try {
      const url = normalizeDatabaseUrl(raw);
      const client = postgres(url, {
        prepare: false,
        max: 1,
        idle_timeout: 20,
        connect_timeout: 10,
        ssl: url.includes("localhost") || url.includes("127.0.0.1") ? false : "require",
      });
      globalForDb.__shasvadaDb = drizzle(client, { schema });
    } catch (err) {
      console.error("[db] DATABASE_URL could not be used:", err instanceof Error ? err.message : err);
      return null;
    }
  }
  return globalForDb.__shasvadaDb;
}

export { schema };
