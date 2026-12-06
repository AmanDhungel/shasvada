CREATE TYPE "public"."booking_status" AS ENUM('booked', 'rescheduled', 'cancelled', 'completed', 'no_show');--> statement-breakpoint
CREATE TYPE "public"."message_status" AS ENUM('new', 'replied', 'archived');--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"cal_uid" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" "booking_status" DEFAULT 'booked' NOT NULL,
	"title" text,
	"event_type" text,
	"start_time" timestamp with time zone,
	"end_time" timestamp with time zone,
	"attendee_name" text,
	"attendee_email" text,
	"attendee_phone" text,
	"attendee_time_zone" text,
	"notes" text,
	"location" text,
	"meeting_url" text,
	"cancellation_reason" text,
	"raw" jsonb,
	CONSTRAINT "bookings_cal_uid_unique" UNIQUE("cal_uid")
);
--> statement-breakpoint
ALTER TABLE "bookings" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text NOT NULL,
	"business" text,
	"phone" text NOT NULL,
	"email" text,
	"services" text[] DEFAULT '{}' NOT NULL,
	"message" text,
	"source" text DEFAULT 'contact_form' NOT NULL,
	"status" "message_status" DEFAULT 'new' NOT NULL,
	"email_sent" boolean DEFAULT false NOT NULL,
	"ip_hash" text,
	"user_agent" text
);
--> statement-breakpoint
ALTER TABLE "messages" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE INDEX "bookings_start_time_idx" ON "bookings" USING btree ("start_time");--> statement-breakpoint
CREATE INDEX "messages_created_at_idx" ON "messages" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "messages_ip_hash_idx" ON "messages" USING btree ("ip_hash","created_at");