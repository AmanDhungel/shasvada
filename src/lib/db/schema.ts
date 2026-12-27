import { boolean, index, jsonb, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/**
 * Database schema (Supabase PostgreSQL).
 * Row Level Security is enabled with no policies, so these tables are NOT
 * readable through Supabase's public API keys. The website talks to Postgres
 * directly from the server with DATABASE_URL.
 */

export const messageStatus = pgEnum("message_status", ["new", "replied", "archived"]);
export const bookingStatus = pgEnum("booking_status", ["booked", "rescheduled", "cancelled", "completed", "no_show"]);

/** Messages sent from the contact form or the chat. Deleted at 12 months old by /api/cron/delete-old-messages. */
export const messages = pgTable(
  "messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    name: text("name").notNull(),
    business: text("business"),
    phone: text("phone").notNull(),
    email: text("email"),
    services: text("services").array().notNull().default([]),
    message: text("message"),
    /** "contact_form" or "chat" (MESSAGE_SOURCES in lib/validation.ts) */
    source: text("source").notNull().default("contact_form"),
    status: messageStatus("status").notNull().default("new"),
    /** Whether the notification email to the team went out through Resend. */
    emailSent: boolean("email_sent").notNull().default(false),
    /** SHA-256 of the sender's IP, used only for rate limiting. */
    ipHash: text("ip_hash"),
    userAgent: text("user_agent"),
  },
  (t) => [index("messages_created_at_idx").on(t.createdAt), index("messages_ip_hash_idx").on(t.ipHash, t.createdAt)],
).enableRLS();

/** Consultations booked through Cal.com. No longer filled: the webhook only emails the team. Older rows stay. */
export const bookings = pgTable(
  "bookings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    calUid: text("cal_uid").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    status: bookingStatus("status").notNull().default("booked"),
    title: text("title"),
    eventType: text("event_type"),
    startTime: timestamp("start_time", { withTimezone: true }),
    endTime: timestamp("end_time", { withTimezone: true }),
    attendeeName: text("attendee_name"),
    attendeeEmail: text("attendee_email"),
    attendeePhone: text("attendee_phone"),
    attendeeTimeZone: text("attendee_time_zone"),
    notes: text("notes"),
    location: text("location"),
    meetingUrl: text("meeting_url"),
    cancellationReason: text("cancellation_reason"),
    /** Last webhook payload from Cal.com, kept for reference. */
    raw: jsonb("raw"),
  },
  (t) => [index("bookings_start_time_idx").on(t.startTime)],
).enableRLS();

export type Message = typeof messages.$inferSelect;
export type NewMessage = typeof messages.$inferInsert;
export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
