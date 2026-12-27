import { and, count, desc, eq, gt, sql } from "drizzle-orm";
import Image from "next/image";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense, type CSSProperties } from "react";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import type { Booking, Message } from "@/lib/db/schema";
import { serviceLabels } from "@/lib/email";
import { logout, setBookingStatus, setMessageStatus } from "./actions";

export const metadata = { title: "Inbox" };

const fmt = (d: Date | null) =>
  d
    ? new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kathmandu" }).format(
        d,
      )
    : "—";

const card: CSSProperties = {
  boxSizing: "border-box",
  padding: "20px",
  borderRadius: "16px",
  border: "1px solid #d9cfbf",
  background: "#fbf8f2",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};
const h2: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-montserrat), sans-serif",
  fontSize: "20px",
  lineHeight: "28px",
  fontWeight: 600,
};
const pill = (bg: string, fg: string): CSSProperties => ({
  display: "inline-block",
  padding: "2px 10px",
  borderRadius: "999px",
  background: bg,
  color: fg,
  fontSize: "12px",
  lineHeight: "20px",
  fontWeight: 600,
  textTransform: "capitalize",
});
const smallBtn: CSSProperties = {
  minHeight: "36px",
  padding: "0 12px",
  borderRadius: "8px",
  border: "1px solid #8a8270",
  background: "#f5efe6",
  color: "#041846",
  fontFamily: "inherit",
  fontSize: "13px",
  fontWeight: 600,
  cursor: "pointer",
};

const statusColour: Record<string, [string, string]> = {
  new: ["#c8102e", "#ffffff"],
  replied: ["#2f5fa7", "#ffffff"],
  archived: ["#ebe3d6", "#4a5068"],
  booked: ["#2f5fa7", "#ffffff"],
  rescheduled: ["#ebe3d6", "#4a5068"],
  cancelled: ["#ebe3d6", "#c8102e"],
  completed: ["#041846", "#f5efe6"],
  no_show: ["#ebe3d6", "#4a5068"],
};

export default function AdminPage() {
  return (
    <main
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "24px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "28px",
      }}
    >
      <header
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <Image
          src="/brand/lockup-navy.svg"
          alt="Shasvada Infotech"
          width={797}
          height={200}
          style={{ height: "36px", width: "auto" }}
        />
        <form action={logout}>
          <button type="submit" style={smallBtn}>
            Sign out
          </button>
        </form>
      </header>
      <Suspense fallback={<p style={{ color: "#4a5068" }}>Loading inbox…</p>}>
        <Inbox />
      </Suspense>
    </main>
  );
}

async function Inbox() {
  const jar = await cookies();
  if (!(await verifySessionToken(jar.get(ADMIN_COOKIE)?.value))) redirect("/admin/login");

  const db = getDb();
  if (!db) {
    return (
      <div style={card}>
        <h2 style={h2}>Database not connected</h2>
        <p style={{ margin: 0, color: "#4a5068" }}>
          Add DATABASE_URL (your Supabase connection string) to the environment variables, then run the migration. See
          README.md.
        </p>
      </div>
    );
  }

  const [messages, bookings, [upcomingRow]] = await Promise.all([
    db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt)).limit(100),
    db.select().from(schema.bookings).orderBy(desc(schema.bookings.startTime)).limit(100),
    db
      .select({ n: count() })
      .from(schema.bookings)
      .where(and(eq(schema.bookings.status, "booked"), gt(schema.bookings.startTime, sql`now()`))),
  ]);
  const fresh = messages.filter((m) => m.status === "new").length;
  const upcoming = upcomingRow?.n ?? 0;

  return (
    <>
      <section style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        <Stat label="New messages" value={fresh} />
        {bookings.length ? <Stat label="Upcoming consultations" value={upcoming} /> : null}
        <Stat label="Messages (last 100)" value={messages.length} />
      </section>

      {/* Bookings are no longer saved here. This shows any that were saved before. */}
      {bookings.length ? (
        <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <h2 style={h2}>Consultations</h2>
          {bookings.map((b) => (
            <BookingCard key={b.id} b={b} />
          ))}
        </section>
      ) : null}

      <section style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <h2 style={h2}>Messages</h2>
        {messages.length === 0 ? (
          <Empty text="No messages yet. They appear here when someone sends the contact form." />
        ) : null}
        {messages.map((m) => (
          <MessageCard key={m.id} m={m} />
        ))}
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ ...card, flex: "1 1 200px", gap: "4px" }}>
      <span
        style={{
          fontFamily: "var(--font-montserrat), sans-serif",
          fontSize: "32px",
          lineHeight: "40px",
          fontWeight: 600,
        }}
      >
        {value}
      </span>
      <span style={{ fontSize: "14px", color: "#4a5068" }}>{label}</span>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <p style={{ ...card, color: "#4a5068", margin: 0 }}>{text}</p>;
}

function StatusButtons({
  id,
  current,
  options,
  action,
}: {
  id: string;
  current: string;
  options: string[];
  action: (f: FormData) => Promise<void>;
}) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
      {options
        .filter((o) => o !== current)
        .map((o) => (
          <form key={o} action={action}>
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="status" value={o} />
            <button type="submit" style={smallBtn}>
              Mark {o.replace("_", " ")}
            </button>
          </form>
        ))}
    </div>
  );
}

function MessageCard({ m }: { m: Message }) {
  const [bg, fg] = statusColour[m.status] ?? ["#ebe3d6", "#041846"];
  const wa = `https://wa.me/${m.phone.replace(/\D/g, "")}`;
  return (
    <article style={card}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 12px" }}>
        <strong style={{ fontSize: "17px" }}>{m.name}</strong>
        {m.business ? <span style={{ color: "#4a5068" }}>{m.business}</span> : null}
        <span style={pill(bg, fg)}>{m.status}</span>
        {m.source === "chat" ? (
          <span style={{ ...pill("#ebe3d6", "#041846"), textTransform: "none" }}>From the website chat</span>
        ) : null}
        <span style={{ marginLeft: "auto", fontSize: "13px", color: "#4a5068" }}>{fmt(m.createdAt)}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px", fontSize: "15px" }}>
        {m.phone ? (
          <a href={wa} target="_blank" rel="noopener">
            WhatsApp {m.phone}
          </a>
        ) : null}
        {m.email ? <a href={`mailto:${m.email}`}>{m.email}</a> : null}
      </div>
      {m.services.length ? (
        <p style={{ margin: 0, fontSize: "14px", color: "#4a5068" }}>
          Needs: {m.services.map((s) => serviceLabels[s] ?? s).join(", ")}
        </p>
      ) : null}
      {m.message ? (
        <p style={{ margin: 0, fontSize: "15px", lineHeight: "24px", whiteSpace: "pre-wrap" }}>{m.message}</p>
      ) : null}
      {!m.emailSent ? (
        <p style={{ margin: 0, fontSize: "12px", color: "#8a8270" }}>
          Email notification was not sent for this message.
        </p>
      ) : null}
      <StatusButtons id={m.id} current={m.status} options={["new", "replied", "archived"]} action={setMessageStatus} />
    </article>
  );
}

function BookingCard({ b }: { b: Booking }) {
  const [bg, fg] = statusColour[b.status] ?? ["#ebe3d6", "#041846"];
  return (
    <article style={card}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 12px" }}>
        <strong style={{ fontSize: "17px" }}>{b.attendeeName ?? "Visitor"}</strong>
        <span style={pill(bg, fg)}>{b.status.replace("_", " ")}</span>
        <span style={{ marginLeft: "auto", fontSize: "14px", fontWeight: 600 }}>{fmt(b.startTime)} (Nepal)</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px", fontSize: "15px" }}>
        {b.attendeeEmail ? <a href={`mailto:${b.attendeeEmail}`}>{b.attendeeEmail}</a> : null}
        {b.attendeePhone ? (
          <a href={`https://wa.me/${b.attendeePhone.replace(/\D/g, "")}`} target="_blank" rel="noopener">
            WhatsApp {b.attendeePhone}
          </a>
        ) : null}
        {b.meetingUrl ? (
          <a href={b.meetingUrl} target="_blank" rel="noopener">
            Meeting link
          </a>
        ) : null}
      </div>
      {b.notes ? (
        <p style={{ margin: 0, fontSize: "15px", lineHeight: "24px", whiteSpace: "pre-wrap" }}>{b.notes}</p>
      ) : null}
      {b.cancellationReason ? (
        <p style={{ margin: 0, fontSize: "14px", color: "#c8102e" }}>Reason: {b.cancellationReason}</p>
      ) : null}
      <StatusButtons
        id={b.id}
        current={b.status}
        options={["booked", "completed", "no_show", "cancelled"]}
        action={setBookingStatus}
      />
    </article>
  );
}
