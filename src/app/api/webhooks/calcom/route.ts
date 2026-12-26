import { createHmac, timingSafeEqual } from "node:crypto";
import { after } from "next/server";
import { sendBookingNotification } from "@/lib/email";

/**
 * POST /api/webhooks/calcom
 * In Cal.com: Settings → Developer → Webhooks → New
 *   Subscriber URL: https://YOUR-DOMAIN/api/webhooks/calcom
 *   Secret:         the same value as CALCOM_WEBHOOK_SECRET
 *   Events:         Booking created, Booking rescheduled, Booking cancelled
 *
 * It only emails the team. Bookings are not saved in our database, and the
 * privacy page says so: change that page too if this ever starts saving them.
 */

type Json = Record<string, unknown>;
const obj = (v: unknown): Json => (v && typeof v === "object" && !Array.isArray(v) ? (v as Json) : {});
const str = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim() : null);
const date = (v: unknown): Date | null => {
  const s = str(v);
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
};
/** Cal.com booking-form answers look like { name: { value: "..." } } or plain strings. */
const answer = (responses: Json, ...keys: string[]): string | null => {
  for (const k of keys) {
    const v = responses[k];
    const s = str(v) ?? str(obj(v).value);
    if (s) return s;
  }
  return null;
};

function validSignature(raw: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(header.trim(), "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const secret = process.env.CALCOM_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[calcom] CALCOM_WEBHOOK_SECRET is not set; refusing webhook.");
    return Response.json({ ok: false, error: "Webhook secret not configured" }, { status: 500 });
  }

  const raw = await request.text();
  if (!validSignature(raw, request.headers.get("x-cal-signature-256"), secret)) {
    return Response.json({ ok: false, error: "Invalid signature" }, { status: 401 });
  }

  let body: Json;
  try {
    body = obj(JSON.parse(raw));
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const event = str(body.triggerEvent) ?? "UNKNOWN";
  if (event === "PING") return Response.json({ ok: true, ping: true });

  const handled = ["BOOKING_CREATED", "BOOKING_RESCHEDULED", "BOOKING_CANCELLED"];
  if (!handled.includes(event)) return Response.json({ ok: true, ignored: event });

  const p = obj(body.payload);
  if (!str(p.uid)) return Response.json({ ok: false, error: "Missing booking uid" }, { status: 400 });

  const responses = obj(p.responses);
  const attendee = obj(Array.isArray(p.attendees) ? p.attendees[0] : undefined);
  const location = str(p.location);
  const meetingUrl = str(obj(p.metadata).videoCallUrl) ?? (location?.startsWith("http") ? location : null);

  after(() =>
    sendBookingNotification({
      event,
      title: str(p.title),
      startTime: date(p.startTime),
      attendeeName: str(attendee.name) ?? answer(responses, "name"),
      attendeeEmail: str(attendee.email) ?? answer(responses, "email"),
      attendeePhone: answer(responses, "attendeePhoneNumber", "phone", "whatsapp") ?? str(attendee.phoneNumber),
      attendeeTimeZone: str(attendee.timeZone),
      notes: str(p.additionalNotes) ?? answer(responses, "notes"),
      meetingUrl,
      cancellationReason: str(p.cancellationReason),
    }),
  );

  return Response.json({ ok: true });
}
