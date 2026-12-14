import Link from "next/link";
import "./eternal.css";

export default function NotFound() {
  return (
    <div className="sv-root" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{ padding: "16px clamp(16px, 3vw, 40px) 0" }}>
        <Link href="/" aria-label="Shasvada home" style={{ display: "inline-flex", padding: "14px 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG logo */}
          <img src="/brand/lockup-silver.svg" alt="Shasvada Infotech" width={104} height={26} />
        </Link>
      </header>
      <main className="sv-wrap" style={{ flex: "1 1 auto", width: "100%", padding: "96px clamp(20px, 3vw, 40px)" }}>
        <p className="sv-kicker">404 — NOT FOUND</p>
        <h1
          className="sv-display"
          style={{
            margin: "28px 0 0",
            fontSize: "clamp(44px, 8vw, 120px)",
            lineHeight: 0.92,
            textTransform: "uppercase",
            fontWeight: 250,
          }}
        >
          This page
          <br />
          <span style={{ fontWeight: 800 }}>has moved on.</span>
        </h1>
        <p style={{ margin: "32px 0 0", maxWidth: "32em", fontSize: "18px", color: "var(--mist)" }}>
          Everything now lives on one page: our services, our work and how to reach us.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 28px", marginTop: "36px" }}>
          <Link href="/" className="sv-btn">
            Go to the home page
          </Link>
          <Link href="/#contact" className="sv-link">
            Contact us
          </Link>
        </div>
      </main>
    </div>
  );
}
