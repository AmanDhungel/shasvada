"use client";

import { useEffect, useRef, useState } from "react";
import type { Service, Step } from "@/lib/landing";
import { midSentence } from "./text";

/* ── services ─────────────────────────────────────────────────────────── */

/** Desktop: hover a row to preview it. Phones: tap a row to open it. */
export function ServiceList({ items }: { items: Service[] }) {
  const [hover, setHover] = useState(0);
  const [open, setOpen] = useState(0);

  return (
    <ul className="sv-svc-list">
      {items.map((s, i) => (
        <li key={s.num} className={hover === i ? "is-on" : undefined} onMouseEnter={() => setHover(i)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative transparent render */}
          <img className="sv-svc-prev sv-float" src={s.img} alt="" aria-hidden="true" loading="lazy" />
          <a
            href={`/services/${s.slug}`}
            className="sv-svc-row sv-fade"
            style={{ "--i": i } as React.CSSProperties}
            onFocus={() => setHover(i)}
          >
            <span aria-hidden="true" className="sv-svc-bar" />
            <span className="sv-svc-num">{s.num}</span>
            <span className="sv-svc-title">{s.title}</span>
            <span className="sv-svc-desc">{s.desc}</span>
            <svg className="sv-svc-arrow" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
              <path d="M6 22L22 6M10 6h12v12" fill="none" stroke="#E8E9E6" strokeWidth="1.5" />
            </svg>
          </a>
          <button
            type="button"
            className="sv-svc-toggle"
            aria-expanded={open === i}
            aria-controls={`svc-${s.num}`}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span className="n">{s.num}</span>
            <span className="t">{s.title}</span>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M9 2v14M2 9h14" fill="none" stroke="#E8E9E6" strokeWidth="1.4" />
            </svg>
          </button>
          <div id={`svc-${s.num}`} className="sv-svc-panel" hidden={open !== i}>
            <p>{s.desc}</p>
            <a href={`/services/${s.slug}`} className="sv-link sv-svc-more">
              More about {midSentence(s.title)}
            </a>
            {/* eslint-disable-next-line @next/next/no-img-element -- decorative transparent render */}
            <img src={s.img} alt="" aria-hidden="true" loading="lazy" />
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ── counters ─────────────────────────────────────────────────────────── */

const ease = (x: number) => 1 - Math.pow(1 - x, 3);

/**
 * A number that counts up as it scrolls into view. `span` is how much of the
 * screen height the count takes. Renders the final value on the server.
 */
export function CountUp({
  to,
  decimals = 0,
  pad = 0,
  suffix = "",
  span = 0.75,
}: {
  to: number;
  decimals?: number;
  pad?: number;
  suffix?: string;
  span?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (v: number) => {
    const s = v.toFixed(decimals);
    return (pad ? s.padStart(pad, "0") : s) + suffix;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight - r.top) / (window.innerHeight * span), 0), 1);
      const v = decimals ? to * ease(p) : Math.round(to * ease(p));
      el.textContent = fmt(v);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
    // fmt only depends on these props
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, decimals, pad, suffix, span]);

  return <span ref={ref}>{fmt(to)}</span>;
}

/* ── process ──────────────────────────────────────────────────────────── */

/** The four steps; the line fills and the steps light up as you scroll through. */
export function ProcessTrack({ items }: { items: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [proc, setProc] = useState(0);

  useEffect(() => {
    const section = document.getElementById("process");
    if (!section) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = section.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        const t = (window.innerHeight * 0.75 - r.top) / Math.max(r.height, 1);
        setProc(Math.min(Math.max(t, 0), 1));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    ref.current?.style.setProperty("--proc", proc.toFixed(3));
    const tag = document.getElementById("process-pct");
    if (tag) tag.textContent = `PROGRESS ${String(Math.round(proc * 100)).padStart(2, "0")}%`;
  }, [proc]);

  const active = Math.min(items.length - 1, Math.floor(proc * items.length));
  return (
    <div ref={ref} className="sv-proc">
      <div aria-hidden="true" className="sv-proc-line" />
      <div aria-hidden="true" className="sv-proc-fill" />
      <ol>
        {items.map((st, i) => (
          <li
            key={st.num}
            className={`sv-fade${i < active ? " is-done" : i === active ? " is-active" : ""}`}
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="num" aria-hidden="true">
              {st.num}
            </span>
            <span aria-hidden="true" className="node" />
            <h3>{st.title}</h3>
            <p>
              <span className="sv-d-only">{st.desc}</span>
              <span className="sv-m-only">{st.short}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── work carousel (phones) ───────────────────────────────────────────── */

/** Horizontal swipe list with a position line and "01 / 05" counter. */
export function WorkSwipe({ count, children }: { count: number; children: React.ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0);
  const [index, setIndex] = useState(1);

  const onScroll = () => {
    const el = list.current;
    if (!el) return;
    const max = Math.max(el.scrollWidth - el.clientWidth, 1);
    const p = el.scrollLeft / max;
    setPos(p);
    setIndex(Math.min(count, Math.round(p * (count - 1)) + 1));
  };

  return (
    <>
      <div className="sv-swipe-meta sv-head-pad" aria-hidden="true">
        <span>
          {String(index).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <span>SWIPE</span>
      </div>
      <div ref={list} className="sv-swipe" onScroll={onScroll} tabIndex={0} aria-label="Selected work, scroll sideways">
        {children}
      </div>
      <div aria-hidden="true" className="sv-swipe-track">
        <span style={{ transform: `translateX(${(pos * 400).toFixed(1)}%)` }} />
      </div>
    </>
  );
}
