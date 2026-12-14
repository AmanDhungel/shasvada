"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

/** Sticky header: glass background once scrolled, a reading-progress line, and a menu on phones. */
export function SiteHeader() {
  const nav = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [current, setCurrent] = useState("top");

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const doc = document.scrollingElement || document.documentElement;
        const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
        setScrolled(doc.scrollTop > 40);
        nav.current?.style.setProperty("--progress", String(Math.min(doc.scrollTop / max, 1)));
        // The current section is the last one whose top has passed a third of the screen.
        let id = "top";
        for (const l of links) {
          const el = document.getElementById(l.id);
          if (el && el.getBoundingClientRect().top < window.innerHeight / 3) id = l.id;
        }
        setCurrent(id);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const close = () => setMenu(false);

  return (
    <div className="sv-header sv-nav">
      <nav ref={nav} aria-label="Main" className={`sv-navbar${scrolled ? " is-scrolled" : ""}`}>
        <a href="#top" aria-label="Shasvada home" className="sv-brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo */}
          <img src="/brand/lockup-silver.svg" alt="Shasvada Infotech" width={104} height={26} />
        </a>
        <div className="sv-navlinks sv-d-only">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={current === l.id ? "is-current" : undefined}
              aria-current={current === l.id ? "true" : undefined}
            >
              {l.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="sv-btn sv-navcta sv-d-only">
          Start a Project
        </a>
        <button
          type="button"
          className="sv-menubtn sv-m-only"
          aria-expanded={menu}
          aria-controls="sv-menu"
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? "CLOSE" : "MENU"}
          <span aria-hidden="true" className="bars">
            <span />
            <span />
          </span>
        </button>
        <div aria-hidden="true" className="sv-progress sv-d-only" />
      </nav>
      {menu ? (
        <div id="sv-menu" className="sv-menu sv-m-only">
          {links.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} className="item" onClick={close}>
              {l.label}
              <span>{String(i + 1).padStart(2, "0")}</span>
            </a>
          ))}
          <a href="#contact" className="sv-btn" onClick={close}>
            Start a Project
          </a>
        </div>
      ) : null}
    </div>
  );
}
