import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

export default function NotFound() {
  return (
    <div style={{ background: "#f5efe6", color: "#041846", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <SiteNav />
      <main
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "96px 24px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "18px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: "var(--font-montserrat), sans-serif",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#c8102e",
          }}
        >
          404
        </p>
        <h1
          style={{
            margin: 0,
            fontFamily: "var(--font-montserrat), sans-serif",
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1.1,
            fontWeight: 600,
          }}
        >
          We couldn&apos;t find that page.
        </h1>
        <p style={{ margin: 0, fontSize: "17px", lineHeight: "28px", color: "#4a5068" }}>
          It may have moved. Head back home, or tell us what you were looking for.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link
            href="/"
            className="sv-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "52px",
              padding: "0 24px",
              borderRadius: "12px",
              background: "#c8102e",
              color: "#ffffff",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Go to the home page
          </Link>
          <Link
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "52px",
              padding: "0 8px",
              fontWeight: 600,
            }}
          >
            Contact us
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
