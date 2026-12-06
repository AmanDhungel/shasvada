import { createHmac, timingSafeEqual } from "node:crypto";
import { eq } from "drizzle-orm";
import { after } from "next/server";
import { getDb, schema } from "@/lib/db";
import type { NewBooking } from "@/lib/db/schema";
import { sendBookingNotification } from "@/lib/email";

/**
 * POST /api/webhooks/calcom
 * In Cal.com: Settings → Developer → Webhooks → New
 *   Subscriber URL: https://YOUR-DOMAIN/api/webhooks/calcom
 *   Secret:         the same value as CALCOM_WEBHOOK_SECRET
 *   Events:         Booking created, Booking rescheduled, Booking cancelled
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
  const uid = str(p.uid);
  if (!uid) return Response.json({ ok: false, error: "Missing booking uid" }, { status: 400 });

  const responses = obj(p.responses);
  const attendee = obj(Array.isArray(p.attendees) ? p.attendees[0] : undefined);
  const location = str(p.location);
  const meetingUrl = str(obj(p.metadata).videoCallUrl) ?? (location?.startsWith("http") ? location : null);

  const row: NewBooking = {
    calUid: uid,
    status: event === "BOOKING_CANCELLED" ? "cancelled" : "booked",
    title: str(p.title),
    eventType: str(p.type) ?? str(p.eventTitle),
    startTime: date(p.startTime),
    endTime: date(p.endTime),
    attendeeName: str(attendee.name) ?? answer(responses, "name"),
    attendeeEmail: str(attendee.email) ?? answer(responses, "email"),
    attendeePhone: answer(responses, "attendeePhoneNumber", "phone", "whatsapp") ?? str(attendee.phoneNumber),
    attendeeTimeZone: str(attendee.timeZone),
    notes: str(p.additionalNotes) ?? answer(responses, "notes"),
    location,
    meetingUrl,
    cancellationReason: str(p.cancellationReason),
    raw: body,
    updatedAt: new Date(),
  };

  const db = getDb();
  if (db) {
    await db
      .insert(schema.bookings)
      .values(row)
      .onConflictDoUpdate({
        target: schema.bookings.calUid,
        set: {
          status: row.status,
          title: row.title,
          eventType: row.eventType,
          startTime: row.startTime,
          endTime: row.endTime,
          attendeeName: row.attendeeName,
          attendeeEmail: row.attendeeEmail,
          attendeePhone: row.attendeePhone,
          attendeeTimeZone: row.attendeeTimeZone,
          notes: row.notes,
          location: row.location,
          meetingUrl: row.meetingUrl,
          cancellationReason: row.cancellationReason,
          raw: row.raw,
          updatedAt: new Date(),
        },
      });

    // A reschedule creates a new booking; mark the old one so it isn't double-counted.
    const originalUid = str(p.rescheduleUid) ?? str(p.fromReschedule);
    if (event === "BOOKING_RESCHEDULED" && originalUid && originalUid !== uid) {
      await db
        .update(schema.bookings)
        .set({ status: "rescheduled", updatedAt: new Date() })
        .where(eq(schema.bookings.calUid, originalUid));
    }
  } else {
    console.warn("[calcom] DATABASE_URL is not set; booking not stored:", uid);
  }

  after(() =>
    sendBookingNotification({
      event,
      title: row.title,
      startTime: row.startTime ?? null,
      attendeeName: row.attendeeName,
      attendeeEmail: row.attendeeEmail,
      attendeePhone: row.attendeePhone,
      attendeeTimeZone: row.attendeeTimeZone,
      notes: row.notes,
      meetingUrl: row.meetingUrl,
      cancellationReason: row.cancellationReason,
    }),
  );

  return Response.json({ ok: true });
}
