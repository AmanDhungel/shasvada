import { and, count, eq, gt } from "drizzle-orm";
import { after } from "next/server";
import { getDb, schema } from "@/lib/db";
import { sendContactAutoReply, sendContactNotification } from "@/lib/email";
import { clientIp, hashIp } from "@/lib/request";
import { contactSchema } from "@/lib/validation";

const WINDOW_MINUTES = 10;
const MAX_PER_WINDOW = 5;

/**
 * POST /api/contact
 * Validates an enquiry from the contact form or the chat assistant, saves it to the `messages` table and emails the
 * team through Resend (plus a thank-you email to the sender if they gave one).
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? "Please check the form and try again.";
    return Response.json({ ok: false, error: first }, { status: 422 });
  }
  const data = parsed.data;

  // Bots fill every field, including the hidden one. Pretend it worked.
  if (data.website) return Response.json({ ok: true });

  const ipHash = hashIp(clientIp(request.headers));
  const db = getDb();

  const email = {
    name: data.name,
    business: data.business || null,
    phone: data.phone,
    email: data.email || null,
    services: data.services,
    message: data.message || null,
    source: data.source,
  };

  let savedId: string | null = null;
  if (db) {
    try {
      const since = new Date(Date.now() - WINDOW_MINUTES * 60_000);
      const [recent] = await db
        .select({ n: count() })
        .from(schema.messages)
        .where(and(eq(schema.messages.ipHash, ipHash), gt(schema.messages.createdAt, since)));
      if ((recent?.n ?? 0) >= MAX_PER_WINDOW) {
        return Response.json(
          { ok: false, error: "You've sent a few messages already. Please wait a little, or message us on WhatsApp." },
          { status: 429 },
        );
      }
      const [row] = await db
        .insert(schema.messages)
        .values({ ...email, ipHash, userAgent: request.headers.get("user-agent")?.slice(0, 300) ?? null })
        .returning({ id: schema.messages.id });
      savedId = row?.id ?? null;
    } catch (err) {
      console.error("[contact] database error, falling back to email only:", err);
    }
  } else {
    console.warn("[contact] DATABASE_URL is not set; the message was not stored.");
  }

  if (!savedId) {
    // Not stored, so the email is the only copy: send it before answering.
    const delivered = await sendContactNotification(email);
    if (!delivered) {
      return Response.json(
        { ok: false, error: "We couldn't send your message right now. Please message us on WhatsApp." },
        { status: 503 },
      );
    }
    after(() => sendContactAutoReply(email));
    return Response.json({ ok: true });
  }

  // Saved: send the emails after responding so the visitor isn't kept waiting.
  const id = savedId;
  after(async () => {
    const delivered = await sendContactNotification(email);
    if (delivered && db) {
      await db.update(schema.messages).set({ emailSent: true }).where(eq(schema.messages.id, id));
    }
    await sendContactAutoReply(email);
  });

  return Response.json({ ok: true });
}
