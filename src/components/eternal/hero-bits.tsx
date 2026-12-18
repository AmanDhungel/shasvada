"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { onLoaded } from "./motion-director";

// Typographic apostrophe: reads better, and is never escaped to &#x27; in the HTML.
const WORDS = ["We", "build", "what’s", "next."] as const;
/** Characters typed before each word starts (spaces between words count). */
const OFFSETS = [0, 2, 7, 13];
const TOTAL = 18;
const PAUSES: Record<number, number> = { 7: 260, 13: 260 };

/**
 * "We build what's next." typed out after the intro. The server renders the
 * full text; with JS on, CSS hides it until typing starts so nothing flashes.
 * It is the hero's slogan, not its heading: the H1 names what we do and where.
 * Spaces between the lines keep the text readable as "We build what's next."
 */
export function TypedHeadline() {
  const [typed, setTyped] = useState(TOTAL);
  const [caret, setCaret] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0;
    let alive = true;
    const off = onLoaded(() => {
      setStarted(true);
      if (reduce) {
        setTyped(TOTAL);
        return;
      }
      let n = 0;
      setTyped(0);
      setCaret(true);
      const step = () => {
        if (!alive) return;
        n += 1;
        setTyped(n);
        if (n < TOTAL) t = window.setTimeout(step, 58 + Math.random() * 46 + (PAUSES[n] || 0));
        else t = window.setTimeout(() => alive && setCaret(false), 2800);
      };
      t = window.setTimeout(step, 320);
    });
    return () => {
      alive = false;
      off();
      clearTimeout(t);
    };
  }, []);

  let cur = 0;
  OFFSETS.forEach((o, i) => {
    if (typed > o) cur = i;
  });

  const word = (i: number, cls: string) => {
    const w = WORDS[i];
    const k = Math.max(0, Math.min(typed - OFFSETS[i], w.length));
    return (
      <span className={`w ${cls}`}>
        <span>{w.slice(0, k)}</span>
        {caret && cur === i ? (
          <span className="sv-caret-w" aria-hidden="true">
            <span className="sv-caret" />
          </span>
        ) : null}
        <span className="rest">{w.slice(k)}</span>
      </span>
    );
  };

  return (
    <p className={`sv-h1 sv-hero-out sv-mb${started ? " is-typing" : ""}`}>
      <span className="ln ln-1">
        {word(0, "thin")}
        <Fragment> </Fragment>
        {word(1, "thin")}
      </span>
      {" "}
      <span className="ln">{word(2, "bold")}</span>{" "}
      <span className="ln indent">{word(3, "bold")}</span>
    </p>
  );
}

/** The hero's primary button drifts toward the cursor. */
export function MagnetLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.28;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.4;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
  };
  return (
    <a ref={ref} href={href} className={className} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </a>
  );
}
