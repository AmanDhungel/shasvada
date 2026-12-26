import "server-only";

import { Resend } from "resend";
import { site } from "@/lib/site";

/**
 * Email through Resend.
 * RESEND_API_KEY      API key from resend.com
 * RESEND_FROM_EMAIL   a sender on a domain you verified in Resend, e.g. "Shasvada Infotech <hello@yourdomain.com>"
 *                     (for quick tests you can use "Shasvada <onboarding@resend.dev>", which only delivers to your own Resend account email)
 * CONTACT_TO_EMAIL    where new enquiries and bookings are sent (comma-separated for several people)
 */

let client: Resend | null | undefined;
function resend(): Resend | null {
  if (client === undefined) client = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
  return client;
}

const from = () => process.env.RESEND_FROM_EMAIL || "Shasvada Infotech <onboarding@resend.dev>";
const team = () =>
  (process.env.CONTACT_TO_EMAIL ?? "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);

export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

function layout(title: string, inner: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f5efe6;font-family:Arial,Helvetica,sans-serif;color:#041846">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5efe6;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fbf8f2;border:1px solid #d9cfbf;border-radius:16px;overflow:hidden">
<tr><td style="background:#041846;padding:20px 28px;color:#f5efe6;font-size:18px;font-weight:bold;letter-spacing:.04em">SHASVADA INFOTECH</td></tr>
<tr><td style="padding:28px">
<h1 style="margin:0 0 16px;font-size:22px;line-height:30px;color:#041846">${escapeHtml(title)}</h1>
${inner}
</td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #d9cfbf;font-size:12px;line-height:18px;color:#4a5068">${escapeHtml(site.name)} · ${escapeHtml(site.address)} · WhatsApp ${escapeHtml(site.whatsapp.display)}</td></tr>
</table></td></tr></table></body></html>`;
}

function rows(items: [string, string | null | undefined][]): string {
  const body = items
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;font-size:14px;color:#4a5068;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:6px 0;font-size:15px;color:#041846;white-space:pre-line">${escapeHtml(v!)}</td></tr>`,
    )
    .join("");
  return `<table role="presentation" cellpadding="0" cellspacing="0">${body}</table>`;
}

async function send(opts: {
  to: string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<boolean> {
  const r = resend();
  if (!r || opts.to.length === 0) {
    console.warn("[email] skipped (RESEND_API_KEY or recipient missing):", opts.subject);
    return false;
  }
  const { error } = await r.emails.send({
    from: from(),
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
    text: opts.text,
    ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
  });
  if (error) {
    console.error("[email] Resend error:", error);
    return false;
  }
  return true;
}

export type ContactEmail = {
  name: string;
  business?: string | null;
  phone: string;
  email?: string | null;
  services: string[];
  message?: string | null;
  /** "chat" when it was sent from the chat assistant */
  source?: string;
};

export const serviceLabels: Record<string, string> = {
  ai: "AI for my business",
  "ai-training": "AI training",
  website: "Website",
  app: "App or software",
  branding: "Branding",
  growth: "SEO & social media",
  hosting: "Hosting & support",
  seo: "SEO & Google Maps",
  social: "Social media & ads",
  unsure: "Not sure yet",
};

/** Tells the team about a new enquiry. Reply-To is the sender, so "Reply" in your inbox answers them. */
export async function sendContactNotification(m: ContactEmail): Promise<boolean> {
  const services = m.services.map((s) => serviceLabels[s] ?? s).join(", ");
  const fromChat = m.source === "chat";
  const heading = fromChat ? `New chat enquiry from ${m.name}` : `New enquiry from ${m.name}`;
  const waDigits = m.phone.replace(/\D/g, "");
  const waLink = waDigits ? `https://wa.me/${waDigits}` : null;
  const html = layout(
    heading,
    rows([
      ["Name", m.name],
      ["Business", m.business],
      ["Phone / WhatsApp", m.phone],
      ["Email", m.email],
      ["Needs", services],
      ["Message", m.message],
      ["Sent from", fromChat ? "The chat on your website" : null],
    ]) +
      (waLink
        ? `<p style="margin:20px 0 0"><a href="${escapeHtml(waLink)}" style="display:inline-block;background:#2f5fa7;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 18px;border-radius:10px">Reply on WhatsApp</a></p>`
        : ""),
  );
  const text = [
    heading,
    fromChat ? "Sent from: the chat on your website" : "",
    m.business ? `Business: ${m.business}` : "",
    m.phone ? `Phone / WhatsApp: ${m.phone}` : "",
    m.email ? `Email: ${m.email}` : "",
    services ? `Needs: ${services}` : "",
    m.message ? `\n${m.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return send({
    to: team(),
    subject: `${fromChat ? "New chat enquiry" : "New enquiry"}: ${m.name}${m.business ? ` (${m.business})` : ""}`,
    html,
    text,
    replyTo: m.email || undefined,
  });
}

/** Thank-you email to the person who wrote in (only if they gave an email). */
export async function sendContactAutoReply(m: ContactEmail): Promise<boolean> {
  if (!m.email || process.env.RESEND_AUTOREPLY === "false") return false;
  const first = m.name.trim().split(/\s+/)[0] || "there";
  const html = layout(
    `Thank you, ${first}. We got your message.`,
    `<p style="margin:0 0 14px;font-size:15px;line-height:24px">We'll reply on WhatsApp or by email, usually within one working day, to set up your free 30-minute consultation.</p>
<p style="margin:0 0 14px;font-size:15px;line-height:24px">In a hurry? Message us on WhatsApp: <a href="${escapeHtml(site.whatsapp.link())}" style="color:#2f5fa7;font-weight:bold">${escapeHtml(site.whatsapp.display)}</a></p>
<p style="margin:0;font-size:15px;line-height:24px">Shasvada Infotech</p>`,
  );
  const text = `Thank you, ${first}. We got your message.\n\nWe'll reply on WhatsApp or by email, usually within one working day, to set up your free 30-minute consultation.\nIn a hurry? WhatsApp us on ${site.whatsapp.display}.\n\nShasvada Infotech`;
  return send({ to: [m.email], subject: "We got your message: Shasvada Infotech", html, text, replyTo: team()[0] });
}

export type BookingEmail = {
  event: string;
  title?: string | null;
  startTime?: Date | null;
  attendeeName?: string | null;
  attendeeEmail?: string | null;
  attendeePhone?: string | null;
  attendeeTimeZone?: string | null;
  notes?: string | null;
  meetingUrl?: string | null;
  cancellationReason?: string | null;
};

const eventTitle: Record<string, string> = {
  BOOKING_CREATED: "New consultation booked",
  BOOKING_RESCHEDULED: "Consultation rescheduled",
  BOOKING_CANCELLED: "Consultation cancelled",
};

/** Tells the team about a Cal.com booking change. Cal.com itself emails the visitor. */
export async function sendBookingNotification(b: BookingEmail): Promise<boolean> {
  const when = b.startTime
    ? new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Kathmandu" }).format(
        b.startTime,
      ) + " (Nepal time)"
    : null;
  const heading = eventTitle[b.event] ?? `Booking update: ${b.event}`;
  const html = layout(
    heading,
    rows([
      ["When", when],
      ["Name", b.attendeeName],
      ["Email", b.attendeeEmail],
      ["Phone", b.attendeePhone],
      ["Their time zone", b.attendeeTimeZone],
      ["Notes", b.notes],
      ["Meeting link", b.meetingUrl],
      ["Reason", b.cancellationReason],
    ]),
  );
  const text = [
    heading,
    when && `When: ${when}`,
    b.attendeeName && `Name: ${b.attendeeName}`,
    b.attendeeEmail && `Email: ${b.attendeeEmail}`,
    b.attendeePhone && `Phone: ${b.attendeePhone}`,
    b.notes && `Notes: ${b.notes}`,
  ]
    .filter(Boolean)
    .join("\n");
  return send({
    to: team(),
    subject: `${heading}: ${b.attendeeName ?? "visitor"}`,
    html,
    text,
    replyTo: b.attendeeEmail || undefined,
  });
}
