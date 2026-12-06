import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { NavKey } from "@/lib/site";

const links: { key: NavKey; href: string; label: string }[] = [
  { key: "home", href: "/", label: "Home" },
  { key: "services", href: "/services", label: "Services" },
  { key: "work", href: "/work", label: "Work" },
  { key: "contact", href: "/contact", label: "Contact" },
];

const linkStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  boxSizing: "border-box",
  minHeight: "44px",
  padding: "0 14px",
  fontSize: "15px",
  lineHeight: "20px",
  fontWeight: "500",
  color: "#041846",
  textDecoration: "none",
};

export function SiteNav({ current }: { current?: NavKey }) {
  return (
    <header
      style={{
        background: "#f5efe6",
        borderBottom: "1px solid #d9cfbf",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        color: "#041846",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "14px 24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px 32px",
        }}
      >
        <Link href="/" style={{ display: "flex", alignItems: "center", minHeight: "48px", textDecoration: "none" }}>
          <Image
            src="/brand/lockup-navy.svg"
            alt="Shasvada Infotech, home"
            style={{ height: "44px", width: "auto", display: "block" }}
            width={797}
            height={200}
            unoptimized
            priority
          />
        </Link>
        <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 4px" }}>
          {links.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              aria-current={current === l.key ? "page" : undefined}
              style={{ ...linkStyle, borderBottom: `2px solid ${current === l.key ? "#c8102e" : "transparent"}` }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/book"
            style={{
              display: "inline-flex",
              alignItems: "center",
              boxSizing: "border-box",
              minHeight: "44px",
              marginLeft: "8px",
              padding: "0 20px",
              borderRadius: "8px",
              background: "#c8102e",
              fontSize: "15px",
              lineHeight: "20px",
              fontWeight: "600",
              color: "#ffffff",
              textDecoration: "none",
            }}
          >
            Free consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
