"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type NavLink = { id: string; label: string; href: string };

/** On the home page most links scroll to a section; elsewhere they open the matching page. */
const homeLinks: NavLink[] = [
  { id: "top", label: "Home", href: "/#top" },
  { id: "about", label: "About", href: "/#about" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

const pageLinks: NavLink[] = [
  { id: "top", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/#about" },
  { id: "services", label: "Services", href: "/services" },
  { id: "work", label: "Work", href: "/work" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

const CTA = { label: "Book a free call", href: "/#book" };

/** Menu text and links for a page that is not in English. */
export type HeaderText = {
  home: string;
  links: NavLink[];
  cta: { label: string; href: string };
  menu: string;
  close: string;
  nav: string;
};

/**
 * Sticky header: glass background once scrolled, a reading-progress line, and a menu on phones.
 * On the home page the current section is tracked as you scroll; on other pages pass `current`.
 */
export function SiteHeader({ current: fixed, text }: { current?: "services" | "work" | "blog" | "privacy"; text?: HeaderText } = {}) {
  const home = !fixed && !text;
  const links = text?.links ?? (home ? homeLinks : pageLinks);
  const cta = text?.cta ?? CTA;
  const nav = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [tracked, setTracked] = useState("top");
  const current = text ? undefined : (fixed ?? tracked);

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
        if (!home) return;
        // The current section is the last one whose top has passed a third of the screen.
        let id = "top";
        for (const l of homeLinks) {
          const el = document.getElementById(l.id);
          if (el && el.getBoundingClientRect().top < window.innerHeight / 3) id = l.id;
        }
        setTracked(id);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [home]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const close = () => setMenu(false);

  return (
    <div className="sv-header sv-nav">
      <nav ref={nav} aria-label={text?.nav ?? "Main"} className={`sv-navbar${scrolled ? " is-scrolled" : ""}`}>
        <a href={text?.home ?? (home ? "/#top" : "/")} aria-label={text ? "Shasvada Infotech" : "Shasvada Infotech home"} className="sv-brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo */}
          <img src="/brand/lockup-silver.svg" alt="Shasvada Infotech" width={104} height={26} />
        </a>
        <div className="sv-navlinks sv-d-only">
          {links.map((l) => (
            <a
              key={l.id}
              href={l.href}
              className={current === l.id ? "is-current" : undefined}
              aria-current={current === l.id ? (home ? "true" : "page") : undefined}
            >
              {l.label}
            </a>
          ))}
        </div>
        <Link href={cta.href} className="sv-btn sv-navcta sv-d-only">
          {cta.label}
        </Link>
        <button
          type="button"
          className="sv-menubtn sv-m-only"
          aria-expanded={menu}
          aria-controls="sv-menu"
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? (text?.close ?? "CLOSE") : (text?.menu ?? "MENU")}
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
            <a key={l.id} href={l.href} className="item" onClick={close}>
              {l.label}
              <span>{String(i + 1).padStart(2, "0")}</span>
            </a>
          ))}
          <Link href={cta.href} className="sv-btn" onClick={close}>
            {cta.label}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
