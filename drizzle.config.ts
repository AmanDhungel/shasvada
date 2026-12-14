import { defineConfig } from "drizzle-kit";
import { normalizeDatabaseUrl } from "./src/lib/db/url";

/**
 * drizzle-kit settings.
 *   npm run db:generate  -> writes SQL migrations to ./drizzle from src/lib/db/schema.ts
 *   npm run db:migrate   -> applies them to DATABASE_URL (use Supabase's *session* URL, port 5432, for this)
 */
export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: normalizeDatabaseUrl(process.env.DIRECT_DATABASE_URL ?? process.env.DATABASE_URL ?? ""),
  },
  strict: true,
  verbose: true,
});
