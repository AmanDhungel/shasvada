"use server";

import { eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  SESSION_DAYS,
  adminConfigured,
  checkPassword,
  createSessionToken,
  verifySessionToken,
} from "@/lib/auth";
import { getDb, schema } from "@/lib/db";

export type LoginState = { error: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!adminConfigured()) {
    return {
      error: "Admin is not set up yet. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET to your environment variables.",
    };
  }
  const password = String(formData.get("password") ?? "");
  if (!(await checkPassword(password))) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return { error: "That password is not right." };
  }
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
  redirect("/admin");
}

export async function logout() {
  const jar = await cookies();
  jar.delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin/login");
}

async function assertAdmin() {
  const jar = await cookies();
  if (!(await verifySessionToken(jar.get(ADMIN_COOKIE)?.value))) redirect("/admin/login");
}

const MESSAGE_STATUSES = ["new", "replied", "archived"] as const;
const BOOKING_STATUSES = ["booked", "rescheduled", "cancelled", "completed", "no_show"] as const;

export async function setMessageStatus(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const db = getDb();
  if (!db || !id || !MESSAGE_STATUSES.includes(status as (typeof MESSAGE_STATUSES)[number])) return;
  await db
    .update(schema.messages)
    .set({ status: status as (typeof MESSAGE_STATUSES)[number] })
    .where(eq(schema.messages.id, id));
  refresh();
}

export async function setBookingStatus(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const db = getDb();
  if (!db || !id || !BOOKING_STATUSES.includes(status as (typeof BOOKING_STATUSES)[number])) return;
  await db
    .update(schema.bookings)
    .set({ status: status as (typeof BOOKING_STATUSES)[number], updatedAt: new Date() })
    .where(eq(schema.bookings.id, id));
  refresh();
}
