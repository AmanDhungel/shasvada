import { lt, sql } from "drizzle-orm";
import { connection } from "next/server";
import { getDb, schema } from "@/lib/db";

/**
 * GET /api/cron/delete-old-messages
 * Vercel calls this once a day (see vercel.json). It permanently deletes contact
 * form messages that are more than 12 months old, as the privacy page promises.
 *
 * The age is fixed here and measured by the database's own clock, and nothing in
 * the request can change it. So a call at any time, by anyone, only removes what
 * is already due. If CRON_SECRET is set in Vercel, other callers are refused too.
 */
export async function GET(request: Request) {
  // Never run while the site is being built.
  await connection();

  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const db = getDb();
  if (!db) return Response.json({ ok: true });

  try {
    const deleted = await db
      .delete(schema.messages)
      .where(lt(schema.messages.createdAt, sql`now() - interval '12 months'`))
      .returning({ id: schema.messages.id });
    console.log(`[cron] deleted ${deleted.length} messages more than 12 months old`);
  } catch (err) {
    console.error("[cron] could not delete old messages:", err);
    return Response.json({ ok: false }, { status: 500 });
  }
  return Response.json({ ok: true });
}
