"use client";

import { useEffect } from "react";
import { INTRO_KEY, LOADED_EVENT } from "./boot";

/**
 * For pages other than home, which have no intro: marks the page as loaded
 * straight away (the header slides in, the chat dock wakes up) and reveals
 * `[data-reveal]` blocks as they scroll into view. It also marks the intro as
 * seen, so following a link to the home page does not replay the loader.
 */
export function PageReady() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("sv-js", "sv-loaded", "sv-nointro");
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    window.dispatchEvent(new Event(LOADED_EVENT));

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
