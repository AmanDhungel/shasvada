"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { site } from "@/lib/site";
import { ArrowUpRight } from "./icons";

const DOW = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const noop = () => () => {};
const todayKey = () => iso(new Date());
const serverToday = () => null;

/**
 * Public booking page for the Cal.com event, opened on the chosen day. The link may be
 * a full URL ("https://cal.com/team/30min") or just the path ("team/30min"), in which
 * case it goes on cal.com, or on a self-hosted origin when one is set.
 */
function calUrl(day: Date): string | null {
  const link = site.calLink?.trim();
  if (!link) return null;
  let url: URL;
  try {
    if (/^https?:\/\//i.test(link)) {
      url = new URL(link);
    } else {
      const origin = site.calOrigin === "https://app.cal.com" ? "https://cal.com" : site.calOrigin;
      url = new URL(link.replace(/^\/+/, ""), `${origin.replace(/\/$/, "")}/`);
    }
  } catch {
    return null;
  }
  url.searchParams.set("date", iso(day));
  url.searchParams.set("month", iso(day).slice(0, 7));
  return url.toString();
}

/**
 * Pick one of the next five days, then see the free times on Cal.com.
 * Without a Cal.com link configured, the button asks on WhatsApp instead.
 * Dates are worked out in the browser, in the visitor's own time zone.
 */
export function BookingPicker() {
  // Today's date in the browser; null while rendering on the server.
  const today = useSyncExternalStore(noop, todayKey, serverToday);
  const days = useMemo(() => {
    if (!today) return [];
    const [y, m, d] = today.split("-").map(Number);
    return Array.from({ length: 5 }, (_, i) => new Date(y, m - 1, d + i + 1));
  }, [today]);
  const [pick, setPick] = useState(0);

  const sel = days[pick];
  const label = sel
    ? `${LONG[sel.getDay()]} ${sel.getDate()} ${MON[sel.getMonth()].charAt(0)}${MON[sel.getMonth()].slice(1).toLowerCase()}`
    : "";
  const cal = sel ? calUrl(sel) : null;
  const href =
    cal ??
    site.whatsapp.link(
      `Hi Shasvada, I'd like to book a free 30-minute consultation${label ? ` on ${label}` : ""}. What times are free?`,
    );

  return (
    <div>
      <div role="group" aria-label="Choose a day" className="sv-days">
        {days.map((d, i) => (
          <button
            key={iso(d)}
            type="button"
            className="sv-day"
            aria-pressed={i === pick}
            aria-label={`${LONG[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`}
            onClick={() => setPick(i)}
          >
            <span className="dow">{DOW[d.getDay()]}</span>
            <span className="dd">{d.getDate()}</span>
            <span className="mon">{MON[d.getMonth()]}</span>
          </button>
        ))}
      </div>
      <div className="sv-book-go">
        <p>{label ? `${label}. ${cal ? "Times show in your time zone." : "We'll reply with free times on WhatsApp."}` : " "}</p>
        <a href={href} target="_blank" rel="noopener" className="sv-btn">
          {cal ? "See available times" : "Ask for a time on WhatsApp"}
          <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}
