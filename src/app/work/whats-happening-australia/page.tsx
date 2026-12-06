import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export const metadata: Metadata = {
  title: "Case study: What's Happening Australia",
  description:
    "How Shasvada Infotech built What's Happening Australia, a platform for Nepali events, businesses and deals across Australia, and grew its social media to a 200K-view carousel.",
  alternates: { canonical: "/work/whats-happening-australia" },
};

export default function WhaCaseStudyPage() {
  return (
    <div
      style={{
        position: "relative",
        background: "#f5efe6",
        color: "#041846",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
      }}
    >
      <SiteNav current="work" />
      <main>
        <section
          aria-labelledby="page-title"
          data-pointer=""
          style={{
            position: "relative",
            overflow: "hidden",
            backgroundColor: "#f5efe6",
            backgroundImage: "radial-gradient(rgba(47, 95, 167, 0.14) 1.5px, transparent 1.5px)",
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
              right: "-80px",
              top: "24px",
              width: "280px",
              height: "280px",
              borderRadius: "50%",
              background: "#c9a14a",
              opacity: "0.16",
            }}
          ></span>
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "-18px",
              "--d": "12s",
              "--delay": "-5s",
              position: "absolute",
              right: "26%",
              top: "-50px",
              width: "150px",
              height: "150px",
              boxSizing: "border-box",
              borderRadius: "50%",
              border: "18px solid rgba(200, 16, 46, 0.14)",
            }}
          ></span>
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "22px",
              "--d": "7s",
              "--r": "-8deg",
              position: "absolute",
              right: "11%",
              top: "64px",
              width: "60px",
              height: "60px",
              borderRadius: "18px",
              background: "#fbf8f2",
              boxShadow: "0 14px 30px rgba(4, 24, 70, 0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-montserrat), sans-serif",
              fontSize: "19px",
              fontWeight: "700",
              color: "#c8102e",
            }}
          >
            &lt;/&gt;
          </span>
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "-14px",
              "--d": "9s",
              "--delay": "-3s",
              "--r": "8deg",
              position: "absolute",
              right: "20%",
              top: "190px",
              width: "54px",
              height: "54px",
              borderRadius: "16px",
              background: "#041846",
              boxShadow: "0 14px 30px rgba(4, 24, 70, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#d9b45f">
              <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"></path>
              <path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z"></path>
            </svg>
          </span>
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "34px",
              "--d": "8s",
              "--delay": "-2s",
              "--r": "-6deg",
              position: "absolute",
              right: "4%",
              top: "230px",
              width: "54px",
              height: "54px",
              borderRadius: "16px",
              background: "#fbf8f2",
              boxShadow: "0 14px 30px rgba(4, 24, 70, 0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-montserrat), sans-serif",
              fontSize: "17px",
              fontWeight: "700",
              color: "#2f5fa7",
            }}
          >
            {"{"} {"}"}
          </span>
          <div
            style={{
              position: "relative",
              zIndex: "1",
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(40px, 6vw, 80px) 24px clamp(40px, 5vw, 64px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "24px",
            }}
          >
            <nav
              aria-label="Breadcrumb"
              className="sv-rise"
              style={{ fontSize: "14px", lineHeight: "20px", color: "#4a5068" }}
            >
              <Link href="/work" style={{ fontWeight: "600" }}>
                Our work
              </Link>{" "}
              <span aria-hidden="true">/</span> What&apos;s Happening Australia
            </nav>
            <span
              className="sv-rise"
              style={{
                display: "inline-flex",
                alignItems: "center",
                boxSizing: "border-box",
                height: "72px",
                padding: "12px 20px",
                borderRadius: "18px",
                border: "1px solid #d9cfbf",
                background: "#fbf8f2",
                boxShadow: "0 10px 24px rgba(4, 24, 70, 0.08)",
              }}
            >
              <Image
                src="/logos/whats-happening-australia.webp"
                alt="What's Happening Australia logo"
                style={{ display: "block", height: "46px", width: "auto" }}
                width={118}
                height={60}
              />
            </span>
            <p
              className="sv-rise"
              style={{
                margin: "0",
                fontFamily: "var(--font-montserrat), sans-serif",
                fontSize: "12px",
                lineHeight: "16px",
                fontWeight: "600",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#c8102e",
              }}
            >
              Case study · Community platform · Australia
            </p>
            <h1
              id="page-title"
              className="sv-rise"
              style={{
                animationDelay: ".08s",
                margin: "0",
                fontFamily: "var(--font-montserrat), sans-serif",
                fontSize: "clamp(40px, 5vw, 64px)",
                lineHeight: "1.08",
                fontWeight: "600",
                letterSpacing: "-0.01em",
              }}
            >
              What&apos;s Happening Australia
            </h1>
            <p
              className="sv-rise"
              style={{
                animationDelay: ".16s",
                margin: "0",
                maxWidth: "720px",
                fontSize: "18px",
                lineHeight: "28px",
                color: "#4a5068",
              }}
            >
              One home for Nepali concerts, festivals, local businesses and deals across Australia. People find
              what&apos;s on, book services and buy tickets in one place, and businesses get a direct line to the
              community.
            </p>
            <dl
              className="sv-rise"
              style={{ animationDelay: ".24s", margin: "0", display: "flex", flexWrap: "wrap", gap: "16px 48px" }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#4a5068" }}>Our role</dt>
                <dd style={{ margin: "0", fontSize: "16px", lineHeight: "24px", fontWeight: "600" }}>
                  Full-stack build · Social media
                </dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#4a5068" }}>Year</dt>
                <dd style={{ margin: "0", fontSize: "16px", lineHeight: "24px", fontWeight: "600" }}>2026</dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#4a5068" }}>Services</dt>
                <dd style={{ margin: "0", fontSize: "16px", lineHeight: "24px", fontWeight: "600" }}>
                  Web platform · Mobile app · Facebook &amp; Instagram
                </dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#4a5068" }}>Live site</dt>
                <dd style={{ margin: "0", fontSize: "16px", lineHeight: "24px", fontWeight: "600" }}>
                  <a href="https://whaustralia.com/" target="_blank" rel="noopener">
                    whaustralia.com ↗
                  </a>
                </dd>
              </div>
            </dl>
            <div className="sv-rise" style={{ animationDelay: ".32s", display: "flex", flexWrap: "wrap", gap: "12px" }}>
              <a
                href="https://whaustralia.com/"
                target="_blank"
                rel="noopener"
                className="sv-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                  minHeight: "54px",
                  padding: "0 24px",
                  borderRadius: "12px",
                  background: "#c8102e",
                  fontSize: "16px",
                  lineHeight: "20px",
                  fontWeight: "600",
                  color: "#ffffff",
                  textDecoration: "none",
                  boxShadow: "0 10px 24px rgba(200, 16, 46, 0.28)",
                }}
              >
                Visit whaustralia.com ↗
              </a>
              <Link
                href="/contact"
                className="sv-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                  minHeight: "54px",
                  padding: "0 24px",
                  borderRadius: "12px",
                  background: "#041846",
                  fontSize: "16px",
                  lineHeight: "20px",
                  fontWeight: "600",
                  color: "#f5efe6",
                  textDecoration: "none",
                }}
              >
                Start a project like this
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-label="Highlights"
          style={{ position: "relative", overflow: "hidden", background: "#041846", color: "#f5efe6" }}
        >
          <Image
            src="/brand/mark-cream.svg"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              right: "-100px",
              top: "-120px",
              width: "420px",
              height: "auto",
              opacity: "0.06",
            }}
            width={518}
            height={524}
            unoptimized
          />
          <dl
            style={{
              position: "relative",
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(40px, 5vw, 64px) 24px",
              display: "flex",
              flexWrap: "wrap",
              gap: "32px 24px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 220px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column-reverse",
                justifyContent: "flex-end",
                gap: "6px",
                paddingLeft: "20px",
                borderLeft: "3px solid #d9b45f",
              }}
            >
              <dt style={{ fontSize: "15px", lineHeight: "22px", color: "#b7bfd6" }}>views on one carousel we ran</dt>
              <dd
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "48px",
                  lineHeight: "52px",
                  fontWeight: "600",
                  color: "#f5efe6",
                }}
              >
                200.2K
              </dd>
            </div>
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 220px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column-reverse",
                justifyContent: "flex-end",
                gap: "6px",
                paddingLeft: "20px",
                borderLeft: "3px solid #d9b45f",
              }}
            >
              <dt style={{ fontSize: "15px", lineHeight: "22px", color: "#b7bfd6" }}>interactions on that one post</dt>
              <dd
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "48px",
                  lineHeight: "52px",
                  fontWeight: "600",
                  color: "#f5efe6",
                }}
              >
                877
              </dd>
            </div>
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 220px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column-reverse",
                justifyContent: "flex-end",
                gap: "6px",
                paddingLeft: "20px",
                borderLeft: "3px solid #d9b45f",
              }}
            >
              <dt style={{ fontSize: "15px", lineHeight: "22px", color: "#b7bfd6" }}>
                booking slot lock, so no double bookings
              </dt>
              <dd
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "48px",
                  lineHeight: "52px",
                  fontWeight: "600",
                  color: "#f5efe6",
                }}
              >
                15 min
              </dd>
            </div>
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 220px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column-reverse",
                justifyContent: "flex-end",
                gap: "6px",
                paddingLeft: "20px",
                borderLeft: "3px solid #d9b45f",
              }}
            >
              <dt style={{ fontSize: "15px", lineHeight: "22px", color: "#b7bfd6" }}>
                ticket hold while the buyer pays
              </dt>
              <dd
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "48px",
                  lineHeight: "52px",
                  fontWeight: "600",
                  color: "#f5efe6",
                }}
              >
                5 min
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="brief-title">
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 88px) 24px",
              display: "flex",
              flexWrap: "wrap",
              gap: "40px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{ flex: "3 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <p
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#c8102e",
                }}
              >
                The brief
              </p>
              <h2
                id="brief-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                One place for a whole community.
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Give the Nepali community in Australia one place to find concerts, festivals and Nepali-owned
                businesses, book services and buy tickets. Give businesses an easy way to sign up, list what they offer
                and reach that community.
              </p>
            </div>
            <div
              className="sv-reveal"
              style={{
                flex: "2 1 320px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "28px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#fbf8f2",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <h2
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "22px",
                  lineHeight: "30px",
                  fontWeight: "600",
                }}
              >
                What we did
              </h2>
              <ul
                style={{
                  listStyle: "none",
                  margin: "0",
                  padding: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  fontSize: "16px",
                  lineHeight: "26px",
                }}
              >
                <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c8102e"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "none", marginTop: "1px" }}
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                  <span>Built the platform end to end as its full-stack team</span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c8102e"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "none", marginTop: "1px" }}
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                  <span>Started the mobile app for iPhone and Android</span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c8102e"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flex: "none", marginTop: "1px" }}
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                  </svg>
                  <span>Run its Facebook and Instagram</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="built-title"
          className="sv-bgshift"
          style={{ "--to": "#ebe3d6", borderTop: "1px solid #d9cfbf", backgroundColor: "#ebe3d6" }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 88px) 24px",
              display: "flex",
              flexDirection: "column",
              gap: "32px",
            }}
          >
            <div className="sv-reveal" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <p
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#c8102e",
                }}
              >
                What we built
              </p>
              <h2
                id="built-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                Events, bookings and businesses, in one platform.
              </h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 260px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "#041846",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d9b45f"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"></path>
                    <path d="M14 7v2M14 11v2M14 15v2"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "18px",
                    lineHeight: "26px",
                    fontWeight: "600",
                  }}
                >
                  Ticketing with Stripe
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Secure checkout for concerts and events. Each ticket is held for 5 minutes while the buyer pays.
                </p>
              </article>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 260px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "#041846",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d9b45f"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="4" y="4" width="6" height="6" rx="1"></rect>
                    <rect x="14" y="4" width="6" height="6" rx="1"></rect>
                    <rect x="4" y="14" width="6" height="6" rx="1"></rect>
                    <path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18v2M18 14h2"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "18px",
                    lineHeight: "26px",
                    fontWeight: "600",
                  }}
                >
                  QR check-in
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Every ticket gets a QR code that staff scan at the door from a laptop or a phone.
                </p>
              </article>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 260px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "#041846",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d9b45f"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2"></rect>
                    <path d="M3 10h18M8 3v4M16 3v4"></path>
                    <circle cx="12" cy="15.5" r="2.5"></circle>
                    <path d="M12 14.5v1l.8.6"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "18px",
                    lineHeight: "26px",
                    fontWeight: "600",
                  }}
                >
                  Real-time bookings
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Customers book local services online. Each slot is locked for 15 minutes so it can&apos;t be
                  double-booked.
                </p>
              </article>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 260px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "#041846",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d9b45f"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="9" cy="8" r="3.5"></circle>
                    <path d="M2.5 20a6.5 6.5 0 0 1 13 0"></path>
                    <circle cx="17" cy="9" r="2.5"></circle>
                    <path d="M16.5 14.5a5 5 0 0 1 5 5.5"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "18px",
                    lineHeight: "26px",
                    fontWeight: "600",
                  }}
                >
                  Staff and rosters
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Businesses assign services to staff and manage schedules and rosters in the same place.
                </p>
              </article>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 260px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "#041846",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d9b45f"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 20h18"></path>
                    <path d="M6 20v-7M11 20V6M16 20v-10M21 20v-4"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "18px",
                    lineHeight: "26px",
                    fontWeight: "600",
                  }}
                >
                  Analytics dashboard
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  A seven-day analytics view for every business on the platform.
                </p>
              </article>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 260px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "#041846",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d9b45f"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 10v10h16V10"></path>
                    <path d="M3 10l2-6h14l2 6z"></path>
                    <path d="M10 20v-5h4v5"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "18px",
                    lineHeight: "26px",
                    fontWeight: "600",
                  }}
                >
                  Business listings
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Any business in Australia can sign up and list its services, events and deals.
                </p>
              </article>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 260px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "#041846",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d9b45f"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"></path>
                    <path d="M9 12l2 2 4-4"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "18px",
                    lineHeight: "26px",
                    fontWeight: "600",
                  }}
                >
                  Security built in
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Redis-backed rate limiting and protection against CSRF and XSS attacks.
                </p>
              </article>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 260px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "#041846",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d9b45f"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="7" y="2.5" width="10" height="19" rx="2"></rect>
                    <path d="M11 18.5h2"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "18px",
                    lineHeight: "26px",
                    fontWeight: "600",
                  }}
                >
                  Mobile app, in progress
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  A React Native and Expo app so the community can browse and book on the go.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="social-title" style={{ borderTop: "1px solid #d9cfbf" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 88px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "40px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <p
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#c8102e",
                }}
              >
                Social media
              </p>
              <h2
                id="social-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                One carousel. 200,000+ views.
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "28px", color: "#4a5068" }}>
                We run What&apos;s Happening Australia&apos;s Facebook and Instagram. Our carousel announcing Albatross
                Nepal&apos;s IBTIDAA Australia tour, posted on 2 November, passed 200,000 views, 199,000 of them on
                Instagram.
              </p>
              <dl style={{ margin: "0", display: "flex", flexWrap: "wrap", gap: "16px 40px" }}>
                <div style={{ display: "flex", flexDirection: "column-reverse", gap: "2px" }}>
                  <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#4a5068" }}>total views</dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "26px",
                      lineHeight: "32px",
                      fontWeight: "600",
                    }}
                  >
                    200.2K
                  </dd>
                </div>
                <div style={{ display: "flex", flexDirection: "column-reverse", gap: "2px" }}>
                  <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#4a5068" }}>from Instagram</dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "26px",
                      lineHeight: "32px",
                      fontWeight: "600",
                    }}
                  >
                    199K
                  </dd>
                </div>
                <div style={{ display: "flex", flexDirection: "column-reverse", gap: "2px" }}>
                  <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#4a5068" }}>interactions</dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "26px",
                      lineHeight: "32px",
                      fontWeight: "600",
                    }}
                  >
                    877
                  </dd>
                </div>
              </dl>
            </div>
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 520px",
                minWidth: "0",
                position: "relative",
                overflow: "hidden",
                boxSizing: "border-box",
                padding: "clamp(24px, 3vw, 32px)",
                borderRadius: "24px",
                background: "#041846",
                color: "#f5efe6",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <p style={{ margin: "0", fontSize: "13px", lineHeight: "20px", fontWeight: "600", color: "#d9b45f" }}>
                Total views after posting
              </p>
              <svg
                role="img"
                aria-label="Total views climbed from zero to 200,200 in the days after posting."
                viewBox="0 0 560 196"
                style={{ display: "block", width: "100%", height: "auto" }}
              >
                <line x1="0" y1="160" x2="560" y2="160" stroke="#1f3a75" strokeWidth="1"></line>
                <line x1="0" y1="88.6" x2="560" y2="88.6" stroke="#1f3a75" strokeWidth="1" strokeDasharray="3 5"></line>
                <text x="0" y="82" fill="#b7bfd6" fontFamily="Inter, sans-serif" fontSize="12">
                  100K
                </text>
                <path
                  d="M0,160 L56,158.6 L112,131.4 L168,99.3 L224,88.6 L280,82.9 L336,70.7 L392,52.9 L448,42.1 L504,27.9 L556,17.1 L556,160 Z"
                  fill="#d9b45f"
                  fillOpacity="0.14"
                ></path>
                <polyline
                  pathLength="1000"
                  points="0,160 56,158.6 112,131.4 168,99.3 224,88.6 280,82.9 336,70.7 392,52.9 448,42.1 504,27.9 556,17.1"
                  fill="none"
                  stroke="#d9b45f"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  style={{ strokeDasharray: "1000", animation: "sv-draw 2.2s ease-out .3s both" }}
                ></polyline>
                <circle cx="556" cy="17.1" r="5" fill="#f0566a" stroke="#041846" strokeWidth="2"></circle>
                <text
                  x="542"
                  y="14"
                  textAnchor="end"
                  fill="#f5efe6"
                  fontFamily="Montserrat, sans-serif"
                  fontSize="15"
                  fontWeight="600"
                >
                  200.2K
                </text>
                <text x="0" y="184" fill="#b7bfd6" fontFamily="Inter, sans-serif" fontSize="12">
                  Posted 2 Nov
                </text>
                <text x="556" y="184" textAnchor="end" fill="#b7bfd6" fontFamily="Inter, sans-serif" fontSize="12">
                  First week
                </text>
              </svg>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="stack-title"
          className="sv-bgshift"
          style={{ "--to": "#ebe3d6", borderTop: "1px solid #d9cfbf", backgroundColor: "#ebe3d6" }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 88px) 24px",
              display: "flex",
              flexWrap: "wrap",
              gap: "40px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <p
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#c8102e",
                }}
              >
                Built with
              </p>
              <h2
                id="stack-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                A modern, secure stack.
              </h2>
              <ul
                style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "8px" }}
              >
                <li
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "1px solid #d9cfbf",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "22px",
                    fontWeight: "600",
                  }}
                >
                  Next.js
                </li>
                <li
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "1px solid #d9cfbf",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "22px",
                    fontWeight: "600",
                  }}
                >
                  Stripe
                </li>
                <li
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "1px solid #d9cfbf",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "22px",
                    fontWeight: "600",
                  }}
                >
                  Redis
                </li>
                <li
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "1px solid #d9cfbf",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "22px",
                    fontWeight: "600",
                  }}
                >
                  React Native
                </li>
                <li
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "1px solid #d9cfbf",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "22px",
                    fontWeight: "600",
                  }}
                >
                  Expo
                </li>
              </ul>
            </div>
            <div
              className="sv-reveal"
              style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <p
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#c8102e",
                }}
              >
                What&apos;s next
              </p>
              <h2
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                The mobile app.
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "28px", color: "#4a5068" }}>
                We&apos;re building the What&apos;s Happening Australia app with React Native and Expo, so the community
                can find events, book services and carry their tickets on their phone.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="cta-title" data-pointer="">
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(56px, 8vw, 112px) 24px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                position: "relative",
                overflow: "hidden",
                boxSizing: "border-box",
                padding: "clamp(32px, 6vw, 72px)",
                borderRadius: "24px",
                background: "#041846",
                color: "#f5efe6",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "32px",
              }}
            >
              <Image
                src="/brand/mark-cream.svg"
                alt=""
                aria-hidden="true"
                style={{
                  position: "absolute",
                  right: "-80px",
                  top: "-120px",
                  width: "460px",
                  height: "auto",
                  opacity: "0.07",
                }}
                width={518}
                height={524}
                unoptimized
              />
              <div
                style={{
                  position: "relative",
                  flex: "1 1 480px",
                  minWidth: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <p
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: "600",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#d9b45f",
                  }}
                >
                  Your project next
                </p>
                <h2
                  id="cta-title"
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "clamp(32px, 3.4vw, 48px)",
                    lineHeight: "1.12",
                    fontWeight: "600",
                    letterSpacing: "-0.01em",
                    color: "#f5efe6",
                  }}
                >
                  Want a platform like this?
                </h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#b7bfd6" }}>
                  Bookings, tickets, listings or an AI assistant: tell us what you need. The first 30 minutes are free.
                </p>
              </div>
              <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link
                  href="/book"
                  className="sv-btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxSizing: "border-box",
                    minHeight: "54px",
                    padding: "0 24px",
                    borderRadius: "12px",
                    background: "#c8102e",
                    fontSize: "16px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#ffffff",
                    textDecoration: "none",
                    boxShadow: "0 10px 24px rgba(200, 16, 46, 0.35)",
                  }}
                >
                  Book a free consultation
                </Link>
                <Link
                  href="/work"
                  className="sv-btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxSizing: "border-box",
                    minHeight: "54px",
                    padding: "0 24px",
                    borderRadius: "12px",
                    background: "#2f5fa7",
                    fontSize: "16px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#ffffff",
                    textDecoration: "none",
                    boxShadow: "0 10px 24px rgba(47, 95, 167, 0.3)",
                  }}
                >
                  See more of our work
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
