import type { Metadata } from "next";
import { BookingFallback } from "@/components/booking-card";
import { CalEmbed } from "@/components/cal-embed";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a free consultation",
  description:
    "Book a free 30-minute consultation with Shasvada Infotech about AI, websites, apps or marketing for your business.",
  alternates: { canonical: "/book" },
};

const points = [
  "30 minutes on Google Meet, a phone call or WhatsApp",
  "We look at your business and where AI, a new website or marketing could help",
  "You leave with clear next steps and a free quote. No strings.",
];

export default function BookPage() {
  return (
    <div style={{ background: "#f5efe6", color: "#041846", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <SiteNav />
      <main>
        <section
          data-pointer=""
          aria-labelledby="page-title"
          style={{
            position: "relative",
            overflow: "hidden",
            backgroundColor: "#f5efe6",
            backgroundImage: "radial-gradient(rgba(47, 95, 167, 0.16) 1.5px, transparent 1.5px)",
            backgroundSize: "22px 22px",
          }}
        >
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "28px",
              "--d": "14s",
              position: "absolute",
              right: "-90px",
              top: "40px",
              width: "320px",
              height: "320px",
              borderRadius: "50%",
              background: "#c9a14a",
              opacity: "0.16",
            }}
          ></span>
          <div
            style={{
              position: "relative",
              zIndex: 1,
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(40px, 5vw, 72px) 24px clamp(48px, 6vw, 88px)",
              display: "flex",
              flexWrap: "wrap",
              gap: "40px 56px",
              alignItems: "flex-start",
            }}
          >
            <div
              className="sv-rise"
              style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#c8102e",
                }}
              >
                Free · 30 minutes · No strings
              </p>
              <h1
                id="page-title"
                style={{
                  margin: 0,
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(36px, 4.4vw, 56px)",
                  lineHeight: 1.08,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                }}
              >
                Book your free consultation
              </h1>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  fontSize: "17px",
                  lineHeight: "27px",
                  color: "#4a5068",
                }}
              >
                {points.map((p) => (
                  <li key={p} style={{ display: "flex", gap: "12px" }}>
                    <svg
                      aria-hidden="true"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c8102e"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ flex: "none", marginTop: "3px" }}
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              <p style={{ margin: 0, fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                Prefer to talk now? WhatsApp us on{" "}
                <a
                  href={site.whatsapp.link("Hello Shasvada, I would like to book a free consultation.")}
                  target="_blank"
                  rel="noopener"
                  style={{ fontWeight: 600 }}
                >
                  {site.whatsapp.display}
                </a>
                .
              </p>
            </div>
            <div
              className="sv-rise"
              style={{
                animationDelay: ".12s",
                flex: "2 1 560px",
                minWidth: 0,
                boxSizing: "border-box",
                padding: "clamp(16px, 2vw, 24px)",
                borderRadius: "24px",
                border: "1px solid #d9cfbf",
                background: "#fbf8f2",
                boxShadow: "0 24px 60px rgba(4, 24, 70, 0.14)",
              }}
            >
              {site.calLink ? (
                <CalEmbed
                  calLink={site.calLink}
                  calOrigin={site.calOrigin}
                  namespace="consultation-page"
                  layout="month_view"
                  minHeight={640}
                />
              ) : (
                <BookingFallback />
              )}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
