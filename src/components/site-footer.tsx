import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/lib/site";

const heading: CSSProperties = {
  margin: "0",
  fontFamily: "var(--font-montserrat), sans-serif",
  fontSize: "12px",
  lineHeight: "16px",
  fontWeight: "600",
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: "#d9b45f",
};
const list: CSSProperties = {
  listStyle: "none",
  margin: "0",
  padding: "0",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  fontSize: "15px",
  lineHeight: "24px",
};
const link: CSSProperties = { color: "#f5efe6", textDecoration: "none" };
const socialLink: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  minHeight: "44px",
  color: "#f5efe6",
  textDecoration: "none",
};

const serviceLinks = [
  ["/services#ai", "AI for your business"],
  ["/services#ai-training", "AI training"],
  ["/services#ai-web", "AI-powered websites & apps"],
  ["/services#web", "Websites & web apps"],
  ["/services#seo", "SEO & Google Maps"],
  ["/services#social", "Social media & ads"],
] as const;

const companyLinks = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/work", "Work"],
  ["/contact", "Contact"],
  ["/book", "Free consultation"],
] as const;

export function SiteFooter() {
  const socials: { label: string; href: string }[] = [];
  for (const [label, href] of [
    ["Facebook", site.social.facebook],
    ["Instagram", site.social.instagram],
    ["TikTok", site.social.tiktok],
    ["YouTube", site.social.youtube],
  ] as const) {
    if (href) socials.push({ label, href });
  }

  return (
    <footer style={{ background: "#041846", fontFamily: "var(--font-inter), system-ui, sans-serif", color: "#f5efe6" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "64px 24px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "48px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 32px" }}>
          <div style={{ flex: "2 1 280px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <Image
              src="/brand/lockup-cream.svg"
              alt="Shasvada Infotech"
              style={{ height: "48px", width: "auto", display: "block", alignSelf: "flex-start" }}
              width={797}
              height={200}
              unoptimized
            />
            <p style={{ margin: "0", maxWidth: "340px", fontSize: "15px", lineHeight: "24px", color: "#b7bfd6" }}>
              AI, software and marketing, one team. AI tools, websites, apps, SEO and ads, built to last.
            </p>
            <p
              lang="ne"
              style={{
                margin: "0",
                fontFamily: "var(--font-tiro), 'Noto Serif Devanagari', serif",
                fontSize: "28px",
                lineHeight: "40px",
                color: "#d9b45f",
              }}
            >
              शास्वद
            </p>
          </div>
          <div style={{ flex: "1 1 150px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={heading}>Services</h2>
            <ul style={list}>
              {serviceLinks.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} style={link}>
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" style={{ color: "#d9b45f", fontWeight: "600", textDecoration: "none" }}>
                  All services →
                </Link>
              </li>
            </ul>
          </div>
          <div style={{ flex: "1 1 150px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={heading}>Company</h2>
            <ul style={list}>
              {companyLinks.map(([href, label]) => (
                <li key={label}>
                  <Link href={href} style={link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div style={{ flex: "1 1 220px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={heading}>Get in touch</h2>
            <ul style={{ ...list, color: "#b7bfd6" }}>
              <li>
                WhatsApp{" "}
                <a
                  href={site.whatsapp.link()}
                  target="_blank"
                  rel="noopener"
                  style={{ color: "#f5efe6", fontWeight: "600", textDecoration: "none" }}
                >
                  {site.whatsapp.display}
                </a>
              </li>
              <li>{site.address}</li>
              {site.email ? (
                <li>
                  <a href={`mailto:${site.email}`} style={{ color: "#f5efe6", textDecoration: "none" }}>
                    {site.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid #1f3a75",
            paddingTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px 24px",
            fontSize: "13px",
            lineHeight: "20px",
            color: "#b7bfd6",
          }}
        >
          <p style={{ margin: "0" }}>© 2026 Shasvada Infotech. All rights reserved.</p>
          {socials.length > 0 ? (
            <nav aria-label="Social media" style={{ display: "flex", flexWrap: "wrap", gap: "4px 20px" }}>
              {socials.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener" style={socialLink}>
                  {label}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
