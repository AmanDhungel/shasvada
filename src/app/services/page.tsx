import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI for your business, AI training, AI-powered websites and apps, web and mobile development, hosting, branding, SEO and social media marketing from Shasvada Infotech in Bhaktapur, Nepal.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div style={{ background: "#f5efe6", color: "#041846", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <SiteNav current="services" />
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
              padding: "clamp(48px, 7vw, 96px) 24px clamp(40px, 5vw, 64px)",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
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
              Services
            </p>
            <h1
              id="page-title"
              className="sv-rise"
              style={{
                animationDelay: ".08s",
                margin: "0",
                maxWidth: "820px",
                fontFamily: "var(--font-montserrat), sans-serif",
                fontSize: "clamp(40px, 5vw, 64px)",
                lineHeight: "1.08",
                fontWeight: "600",
                letterSpacing: "-0.01em",
              }}
            >
              AI, software and marketing. One team.
            </h1>
            <p
              className="sv-rise"
              style={{
                animationDelay: ".16s",
                margin: "0",
                maxWidth: "680px",
                fontSize: "18px",
                lineHeight: "28px",
                color: "#4a5068",
              }}
            >
              Start with AI, pick one service, or let us handle all of it. Every project starts with a free 30-minute
              consultation, and you get a clear price and timeline before any work begins.
            </p>
            <nav
              className="sv-rise"
              aria-label="Services on this page"
              style={{ animationDelay: ".24s", display: "flex", flexWrap: "wrap", gap: "8px", paddingTop: "8px" }}
            >
              <a
                href="#ai"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "8px",
                  border: "1px solid #041846",
                  background: "#041846",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "600",
                  color: "#f5efe6",
                  textDecoration: "none",
                }}
              >
                AI for your business
              </a>
              <a
                href="#ai-training"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "8px",
                  border: "1px solid #041846",
                  background: "#041846",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "600",
                  color: "#f5efe6",
                  textDecoration: "none",
                }}
              >
                AI training
              </a>
              <a
                href="#ai-web"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "8px",
                  border: "1px solid #041846",
                  background: "#041846",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "600",
                  color: "#f5efe6",
                  textDecoration: "none",
                }}
              >
                AI-powered websites &amp; apps
              </a>
              <a
                href="#web"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "8px",
                  border: "1px solid #8a8270",
                  background: "#fbf8f2",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "500",
                  color: "#041846",
                  textDecoration: "none",
                }}
              >
                Websites &amp; web apps
              </a>
              <a
                href="#apps"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "8px",
                  border: "1px solid #8a8270",
                  background: "#fbf8f2",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "500",
                  color: "#041846",
                  textDecoration: "none",
                }}
              >
                Apps &amp; custom software
              </a>
              <a
                href="#hosting"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "8px",
                  border: "1px solid #8a8270",
                  background: "#fbf8f2",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "500",
                  color: "#041846",
                  textDecoration: "none",
                }}
              >
                Hosting &amp; care
              </a>
              <a
                href="#brand"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "8px",
                  border: "1px solid #8a8270",
                  background: "#fbf8f2",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "500",
                  color: "#041846",
                  textDecoration: "none",
                }}
              >
                UI/UX &amp; branding
              </a>
              <a
                href="#seo"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "8px",
                  border: "1px solid #8a8270",
                  background: "#fbf8f2",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "500",
                  color: "#041846",
                  textDecoration: "none",
                }}
              >
                SEO &amp; Google Maps
              </a>
              <a
                href="#social"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 16px",
                  borderRadius: "8px",
                  border: "1px solid #8a8270",
                  background: "#fbf8f2",
                  fontSize: "14px",
                  lineHeight: "20px",
                  fontWeight: "500",
                  color: "#041846",
                  textDecoration: "none",
                }}
              >
                Social media &amp; ads
              </a>
            </nav>
          </div>
        </section>

        <section id="ai" aria-labelledby="ai-title" style={{ borderTop: "1px solid #d9cfbf" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "32px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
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
                    <rect x="6" y="6" width="12" height="12" rx="2"></rect>
                    <path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3"></path>
                    <path d="M10 10h4v4h-4z"></path>
                  </svg>
                </div>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: "4px",
                    background: "#041846",
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: "600",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#d9b45f",
                  }}
                >
                  Top service
                </span>
              </div>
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
                01 · AI
              </p>
              <h2
                id="ai-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                AI for your business
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                We find where AI can save you time and money, then build it into the way you already work: chatbots that
                answer customers, automated paperwork and reports, and smart replies on WhatsApp and email.
              </p>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                <strong style={{ fontWeight: "600", color: "#041846" }}>Free quote</strong> after your consultation
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                Ask about AI →
              </Link>
            </div>
            <div
              className="sv-reveal sv-mtilt"
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "32px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#fbf8f2",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#4a5068",
                }}
              >
                What&apos;s included
              </h3>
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
                  <span>AI audit: where AI fits in your business</span>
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
                  <span>Chatbots for your website, WhatsApp and Messenger</span>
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
                  <span>Automated documents, data entry and reports</span>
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
                  <span>Connected to the tools you already use</span>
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
                  <span>Handover, training and support</span>
                </li>
              </ul>
              <div
                style={{
                  borderTop: "1px solid #d9cfbf",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Good for</p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Businesses with repetitive work: enquiries, bookings, data entry and reports.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="ai-training"
          aria-labelledby="ai-training-title"
          className="sv-bgshift"
          style={{ "--to": "#ebe3d6", borderTop: "1px solid #d9cfbf", backgroundColor: "#ebe3d6" }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "32px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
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
                    <rect x="3" y="4" width="18" height="12" rx="2"></rect>
                    <path d="M8 20h8M12 16v4"></path>
                    <path d="M7 12l3-3 3 2 4-4"></path>
                  </svg>
                </div>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: "4px",
                    background: "#041846",
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: "600",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#d9b45f",
                  }}
                >
                  Top service
                </span>
              </div>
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
                02 · AI
              </p>
              <h2
                id="ai-training-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                AI training for your team
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Practical workshops that teach owners and staff to use AI tools like ChatGPT, Claude and Gemini for
                writing, research, customer replies, marketing and daily admin, safely.
              </p>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                <strong style={{ fontWeight: "600", color: "#041846" }}>Free quote</strong> after your consultation
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                Ask about AI training →
              </Link>
            </div>
            <div
              className="sv-reveal sv-mtilt"
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "32px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#f5efe6",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#4a5068",
                }}
              >
                What&apos;s included
              </h3>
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
                  <span>Workshop built around your industry</span>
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
                  <span>Hands-on practice with real tasks from your business</span>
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
                  <span>Prompt templates your team can reuse</span>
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
                  <span>Safe use: privacy and checking AI answers</span>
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
                  <span>Follow-up Q&amp;A session</span>
                </li>
              </ul>
              <div
                style={{
                  borderTop: "1px solid #d9cfbf",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Good for</p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Owners and teams who want to save hours every week without hiring more people.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="ai-web" aria-labelledby="ai-web-title" style={{ borderTop: "1px solid #d9cfbf" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "32px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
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
                    <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                    <path d="M3 9h18"></path>
                    <path d="M12 11.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"></path>
                  </svg>
                </div>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: "4px",
                    background: "#041846",
                    fontSize: "12px",
                    lineHeight: "16px",
                    fontWeight: "600",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#d9b45f",
                  }}
                >
                  Top service
                </span>
              </div>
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
                03 · AI
              </p>
              <h2
                id="ai-web-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                AI-powered websites &amp; web apps
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Websites and apps with AI built in: assistants that answer customer questions around the clock, smart
                search, personalised suggestions and content tools for your team.
              </p>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                <strong style={{ fontWeight: "600", color: "#041846" }}>Free quote</strong> after your consultation
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                Ask about an AI-powered site →
              </Link>
            </div>
            <div
              className="sv-reveal sv-mtilt"
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "32px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#fbf8f2",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#4a5068",
                }}
              >
                What&apos;s included
              </h3>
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
                  <span>AI assistant trained on your business information</span>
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
                  <span>Smart search and recommendations</span>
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
                  <span>Leads sent straight to WhatsApp or email</span>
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
                  <span>Built with React, Next.js and Node.js</span>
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
                  <span>Hosting, monitoring and ongoing improvements</span>
                </li>
              </ul>
              <div
                style={{
                  borderTop: "1px solid #d9cfbf",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Good for</p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Businesses that answer the same questions every day, and anyone who wants their website working around
                  the clock.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="web"
          aria-labelledby="web-title"
          className="sv-bgshift"
          style={{ "--to": "#ebe3d6", borderTop: "1px solid #d9cfbf", backgroundColor: "#ebe3d6" }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "32px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "#ebe3d6",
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
                  stroke="#041846"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                  <path d="M3 9h18"></path>
                  <path d="M10 12.5l-2 2 2 2M14 12.5l2 2-2 2"></path>
                </svg>
              </div>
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
                04 · Build
              </p>
              <h2
                id="web-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                Websites &amp; web apps
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Fast, mobile-first websites and web apps that show up on Google and turn visitors into enquiries. Built
                with React, Next.js and Node.js.
              </p>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                <strong style={{ fontWeight: "600", color: "#041846" }}>Free quote</strong> after your consultation
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                Ask about a website →
              </Link>
            </div>
            <div
              className="sv-reveal sv-mtilt"
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "32px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#f5efe6",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#4a5068",
                }}
              >
                What&apos;s included
              </h3>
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
                  <span>Page designs you approve before we build</span>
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
                  <span>Mobile-first, fast-loading build</span>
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
                  <span>WhatsApp button, contact form and Google Maps</span>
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
                  <span>On-page SEO and Google Search Console setup</span>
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
                  <span>Training so you can update your own content</span>
                </li>
              </ul>
              <div
                style={{
                  borderTop: "1px solid #d9cfbf",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Good for</p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Shops, clinics, schools, restaurants, travel and trekking agencies: any business that needs to be
                  found online.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="apps" aria-labelledby="apps-title" style={{ borderTop: "1px solid #d9cfbf" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "32px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "#ebe3d6",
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
                  stroke="#041846"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="7" y="2.5" width="10" height="19" rx="2"></rect>
                  <path d="M11 18.5h2"></path>
                </svg>
              </div>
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
                05 · Build
              </p>
              <h2
                id="apps-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                Apps &amp; custom software
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Android and iOS apps, booking systems, dashboards and internal tools, built around how your business
                actually works.
              </p>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                <strong style={{ fontWeight: "600", color: "#041846" }}>Free quote</strong> after your consultation
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                Ask about an app →
              </Link>
            </div>
            <div
              className="sv-reveal sv-mtilt"
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "32px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#fbf8f2",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#4a5068",
                }}
              >
                What&apos;s included
              </h3>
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
                  <span>Scoping session and written requirements</span>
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
                  <span>Clickable prototype before development</span>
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
                  <span>Admin dashboard for your team</span>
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
                  <span>Demos at every milestone</span>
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
                  <span>Testing, app store release and handover</span>
                </li>
              </ul>
              <div
                style={{
                  borderTop: "1px solid #d9cfbf",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Good for</p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Businesses replacing spreadsheets, paper forms or a tool that no longer fits.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="hosting"
          aria-labelledby="hosting-title"
          className="sv-bgshift"
          style={{ "--to": "#ebe3d6", borderTop: "1px solid #d9cfbf", backgroundColor: "#ebe3d6" }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "32px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "#ebe3d6",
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
                  stroke="#041846"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7.5 18.5h9a4 4 0 0 0 .6-7.96 5.5 5.5 0 0 0-10.6 1.2A3.5 3.5 0 0 0 7.5 18.5z"></path>
                </svg>
              </div>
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
                06 · Run
              </p>
              <h2
                id="hosting-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                Hosting &amp; care
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Reliable hosting on AWS, with backups, security updates and someone to call when something breaks.
              </p>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                <strong style={{ fontWeight: "600", color: "#041846" }}>Free quote</strong> after your consultation
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                Ask about hosting →
              </Link>
            </div>
            <div
              className="sv-reveal sv-mtilt"
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "32px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#f5efe6",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#4a5068",
                }}
              >
                What&apos;s included
              </h3>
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
                  <span>AWS hosting, domain and SSL setup</span>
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
                  <span>Regular backups</span>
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
                  <span>Security and software updates</span>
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
                  <span>Uptime monitoring</span>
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
                  <span>Small content updates every month</span>
                </li>
              </ul>
              <div
                style={{
                  borderTop: "1px solid #d9cfbf",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Good for</p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Every site we build, and existing sites that need a dependable home.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="brand" aria-labelledby="brand-title" style={{ borderTop: "1px solid #d9cfbf" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "32px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "#ebe3d6",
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
                  stroke="#041846"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3l8 4.5-8 4.5-8-4.5z"></path>
                  <path d="M4 12l8 4.5 8-4.5"></path>
                  <path d="M4 16.5l8 4.5 8-4.5"></path>
                </svg>
              </div>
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
                07 · Design
              </p>
              <h2
                id="brand-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                UI/UX &amp; branding
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Logos, brand systems and interfaces people find easy to use, so your business looks as good as the work
                you do.
              </p>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                <strong style={{ fontWeight: "600", color: "#041846" }}>Free quote</strong> after your consultation
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                Ask about branding →
              </Link>
            </div>
            <div
              className="sv-reveal sv-mtilt"
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "32px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#fbf8f2",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#4a5068",
                }}
              >
                What&apos;s included
              </h3>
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
                  <span>Logo and brand identity</span>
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
                  <span>Colour, type and usage guide</span>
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
                  <span>Website and app interface design</span>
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
                  <span>Social media post templates</span>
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
                  <span>Print-ready cards, flyers and signboards</span>
                </li>
              </ul>
              <div
                style={{
                  borderTop: "1px solid #d9cfbf",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Good for</p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  New businesses, and established ones whose look no longer matches who they are.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="seo"
          aria-labelledby="seo-title"
          className="sv-bgshift"
          style={{ "--to": "#ebe3d6", borderTop: "1px solid #d9cfbf", backgroundColor: "#ebe3d6" }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "32px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "#ebe3d6",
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
                  stroke="#041846"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="6.5"></circle>
                  <path d="M16 16l4.5 4.5"></path>
                </svg>
              </div>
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
                08 · Grow
              </p>
              <h2
                id="seo-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                SEO &amp; Google Maps
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Get found when customers search. We fix the technical basics, write useful content and set up your
                Google Business Profile so you show on Maps.
              </p>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                <strong style={{ fontWeight: "600", color: "#041846" }}>Free quote</strong> after your consultation
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                Ask about SEO →
              </Link>
            </div>
            <div
              className="sv-reveal sv-mtilt"
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "32px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#f5efe6",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#4a5068",
                }}
              >
                What&apos;s included
              </h3>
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
                  <span>Website SEO audit</span>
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
                  <span>Google Business Profile setup and upkeep</span>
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
                  <span>Keyword research for your area</span>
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
                  <span>On-page fixes and a content plan</span>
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
                  <span>Monthly ranking and traffic report</span>
                </li>
              </ul>
              <div
                style={{
                  borderTop: "1px solid #d9cfbf",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Good for</p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Local businesses that want calls and visits from people nearby.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="social" aria-labelledby="social-title" style={{ borderTop: "1px solid #d9cfbf" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: "32px 64px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                flex: "1 1 380px",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "#ebe3d6",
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
                  stroke="#041846"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1z"></path>
                  <path d="M17 9.5a3.5 3.5 0 0 1 0 5"></path>
                  <path d="M19.5 7a7 7 0 0 1 0 10"></path>
                </svg>
              </div>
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
                09 · Grow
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
                Social media &amp; ads
              </h2>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Content for Facebook, Instagram and TikTok, plus Meta and Google ads with real targeting and tracking.
                Not just boosting a post.
              </p>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                <strong style={{ fontWeight: "600", color: "#041846" }}>Free quote</strong> after your consultation (ad
                spend extra)
              </p>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                Ask about social media →
              </Link>
            </div>
            <div
              className="sv-reveal sv-mtilt"
              style={{
                flex: "1 1 440px",
                minWidth: "0",
                boxSizing: "border-box",
                padding: "32px",
                borderRadius: "20px",
                border: "1px solid #d9cfbf",
                background: "#fbf8f2",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "12px",
                  lineHeight: "16px",
                  fontWeight: "600",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#4a5068",
                }}
              >
                What&apos;s included
              </h3>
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
                  <span>Content calendar and post designs</span>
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
                  <span>Facebook, Instagram and TikTok management</span>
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
                  <span>Meta and Google ad campaigns</span>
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
                  <span>Pixel and conversion tracking setup</span>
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
                  <span>Monthly results report</span>
                </li>
              </ul>
              <div
                style={{
                  borderTop: "1px solid #d9cfbf",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Good for</p>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Businesses ready to grow enquiries with a steady, measurable budget.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="cta-title" data-pointer="" style={{ borderTop: "1px solid #d9cfbf" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(56px, 8vw, 112px) 24px",
            }}
          >
            <div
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
                  Not sure what you need?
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
                  Tell us the goal. We&apos;ll suggest the <span style={{ color: "#d9b45f" }}>plan.</span>
                </h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#b7bfd6" }}>
                  Book your free 30-minute consultation. No strings.
                </p>
              </div>
              <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href={site.whatsapp.link()}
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
                  Chat on WhatsApp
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
                    background: "#2f5fa7",
                    fontSize: "16px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#ffffff",
                    textDecoration: "none",
                    boxShadow: "0 10px 24px rgba(47, 95, 167, 0.3)",
                  }}
                >
                  Send a message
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
