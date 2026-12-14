"use client";

import { useEffect, useState } from "react";
import { INTRO_KEY, LOADED_EVENT } from "./boot";

export function isLoaded() {
  return typeof document !== "undefined" && document.documentElement.classList.contains("sv-loaded");
}

/** Calls `fn` once the intro has finished (or right away if it already has). */
export function onLoaded(fn: () => void): () => void {
  if (isLoaded()) {
    fn();
    return () => {};
  }
  window.addEventListener(LOADED_EVENT, fn, { once: true });
  return () => window.removeEventListener(LOADED_EVENT, fn);
}

/**
 * The page's motion: the intro loader, section reveals (adds `is-in` to
 * `[data-reveal]` once seen and the intro is done), scroll-driven CSS only
 * when the page is long enough, and a motion blur on headings while
 * scrolling fast.
 */
export function MotionDirector() {
  const [loader, setLoader] = useState<"show" | "leaving" | "gone">("show");

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("sv-js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const skipIntro = html.classList.contains("sv-nointro");
    const timers: number[] = [];

    const setScrolly = () => {
      const doc = document.scrollingElement || html;
      html.classList.toggle("sv-scrolly", doc.scrollHeight > window.innerHeight * 1.5);
    };
    setScrolly();
    window.addEventListener("resize", setScrolly);

    /* reveals */
    const seen = new Set<Element>();
    const reveal = () => seen.forEach((el) => el.classList.add("is-in"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            seen.add(e.target);
            io.unobserve(e.target);
          }
        }
        if (html.classList.contains("sv-loaded")) reveal();
      },
      { threshold: 0.06, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    /* intro */
    let done = false;
    const finish = (instant: boolean) => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
      html.classList.add("sv-loaded");
      reveal();
      window.dispatchEvent(new Event(LOADED_EVENT));
      if (instant) setLoader("gone");
      else {
        setLoader("leaving");
        timers.push(window.setTimeout(() => setLoader("gone"), 650));
      }
    };
    if (skipIntro || reduce) {
      // CSS already hides the loader (.sv-nointro); let the nav slide in after first paint.
      timers.push(window.setTimeout(() => finish(true), 60));
    } else {
      timers.push(window.setTimeout(() => finish(false), 4400));
    }
    const skip = () => finish(false);
    window.addEventListener("sv:skip-intro", skip);

    /* motion blur on fast scroll */
    let raf = 0;
    if (!reduce) {
      const blur = document.getElementById("sv-mblur-g");
      const root = document.getElementById("top");
      const doc = document.scrollingElement || html;
      let lastY = doc.scrollTop;
      let lastT = performance.now();
      let vel = 0;
      let on = false;
      const max = window.matchMedia("(max-width: 760px)").matches ? 5 : 7;
      const loop = (now: number) => {
        const y = doc.scrollTop;
        const dt = Math.max(now - lastT, 1);
        const v = (Math.abs(y - lastY) / dt) * 16;
        lastY = y;
        lastT = now;
        vel += (v - vel) * 0.25;
        const amt = Math.min(vel * 0.2, max);
        if (blur && root) {
          if (amt > 0.35) {
            blur.setAttribute("stdDeviation", `0 ${amt.toFixed(2)}`);
            if (!on) {
              root.style.setProperty("--sv-mbf", "url(#sv-mblur)");
              on = true;
            }
          } else if (on) {
            root.style.setProperty("--sv-mbf", "none");
            on = false;
          }
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      timers.forEach((t) => clearTimeout(t));
      io.disconnect();
      window.removeEventListener("resize", setScrolly);
      window.removeEventListener("sv:skip-intro", skip);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (loader === "gone") return null;
  return (
    <div
      className={`sv-loader${loader === "leaving" ? " is-done" : ""}`}
      role="status"
      aria-label="Loading Shasvada"
      onClick={() => window.dispatchEvent(new Event("sv:skip-intro"))}
    >
      <div aria-hidden="true" className="sv-loader-glow sv-amb-light" />
      <div aria-hidden="true" className="sv-loader-words">
        <span className="sv-word" style={{ "--i": 0 } as React.CSSProperties}>
          AI &amp; Automation
        </span>
        <span className="sv-word" style={{ "--i": 1 } as React.CSSProperties}>
          Web &amp; Apps
        </span>
        <span className="sv-word" style={{ "--i": 2 } as React.CSSProperties}>
          Software
        </span>
        <span className="sv-word" style={{ "--i": 3 } as React.CSSProperties}>
          Brand &amp; Growth
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny SVG logo */}
        <img className="sv-lmark" src="/brand/lockup-silver.svg" alt="" />
      </div>
      <div aria-hidden="true" className="sv-lbar-track">
        <div className="sv-lbar" />
      </div>
    </div>
  );
}
