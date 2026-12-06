"use client";

import { useEffect } from "react";

/**
 * Mouse-follow effects from the design, done with one set of listeners:
 * - sections marked data-pointer get --mx / --my (-1..1), used by .sv-par and .sv-par-tilt
 * - cards with .sv-mtilt get --rx / --ry / --lift for a 3D tilt
 * Skipped on touch screens and when the user prefers reduced motion.
 */
export function PointerEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    let section: HTMLElement | null = null;
    let card: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const resetSection = (el: HTMLElement | null) => {
      el?.style.setProperty("--mx", "0");
      el?.style.setProperty("--my", "0");
    };
    const resetCard = (el: HTMLElement | null) => {
      el?.style.setProperty("--rx", "0deg");
      el?.style.setProperty("--ry", "0deg");
      el?.style.setProperty("--lift", "0px");
    };

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;

      const nextSection = (target?.closest("[data-pointer]") as HTMLElement | null) ?? null;
      if (nextSection !== section) {
        resetSection(section);
        section = nextSection;
      }
      if (section) {
        const r = section.getBoundingClientRect();
        section.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
        section.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
      }

      const nextCard = (target?.closest(".sv-mtilt") as HTMLElement | null) ?? null;
      if (nextCard !== card) {
        resetCard(card);
        card = nextCard;
      }
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", (x * 10).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-y * 8).toFixed(2) + "deg");
        card.style.setProperty("--lift", "-6px");
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      resetSection(section);
      resetCard(card);
      section = null;
      card = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      onLeave();
    };
  }, []);

  return null;
}
