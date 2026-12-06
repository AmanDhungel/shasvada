import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from Shasvada Infotech: What's Happening Australia, Maa Kali Hardware, SS Store and Suppliers, Skippy Education, 365 Migration Hub, DIDVERI, Flyoura and more, plus the social media we manage.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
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
            className="sv-rise"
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
              Our work
            </p>
            <h1
              id="page-title"
              style={{
                margin: "0",
                maxWidth: "820px",
                fontFamily: "var(--font-montserrat), sans-serif",
                fontSize: "clamp(40px, 5vw, 64px)",
                lineHeight: "1.08",
                fontWeight: "600",
                letterSpacing: "-0.01em",
              }}
            >
              Work that <span style={{ boxShadow: "inset 0 -0.24em 0 rgba(201, 161, 74, 0.55)" }}>lasts.</span>
            </h1>
            <p style={{ margin: "0", maxWidth: "680px", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
              Case studies from the websites, platforms and social media we have delivered for businesses in Nepal,
              Australia and America.
            </p>
            <dl style={{ margin: "0", display: "flex", flexWrap: "wrap", gap: "16px 48px" }}>
              <div style={{ display: "flex", flexDirection: "column-reverse", gap: "4px" }}>
                <dt style={{ fontSize: "14px", lineHeight: "20px", color: "#4a5068" }}>websites and platforms</dt>
                <dd
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "40px",
                    lineHeight: "44px",
                    fontWeight: "600",
                  }}
                >
                  10
                </dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column-reverse", gap: "4px" }}>
                <dt style={{ fontSize: "14px", lineHeight: "20px", color: "#4a5068" }}>brands served</dt>
                <dd
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "40px",
                    lineHeight: "44px",
                    fontWeight: "600",
                  }}
                >
                  13
                </dd>
              </div>
              <div style={{ display: "flex", flexDirection: "column-reverse", gap: "4px" }}>
                <dt style={{ fontSize: "14px", lineHeight: "20px", color: "#4a5068" }}>views on one carousel</dt>
                <dd
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "40px",
                    lineHeight: "44px",
                    fontWeight: "600",
                  }}
                >
                  200K+
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section aria-labelledby="cases-title" style={{ borderTop: "1px solid #d9cfbf" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(48px, 6vw, 80px) 24px",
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
                Case studies
              </p>
              <h2
                id="cases-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(28px, 2.6vw, 36px)",
                  lineHeight: "1.2",
                  fontWeight: "600",
                }}
              >
                What we built, and why.
              </h2>
            </div>

            <article
              className="sv-reveal"
              style={{
                position: "relative",
                overflow: "hidden",
                boxSizing: "border-box",
                padding: "clamp(24px, 4vw, 48px)",
                borderRadius: "24px",
                background: "#041846",
                color: "#f5efe6",
                display: "flex",
                flexWrap: "wrap",
                gap: "32px 56px",
              }}
            >
              <Image
                src="/brand/mark-cream.svg"
                alt=""
                aria-hidden="true"
                style={{
                  position: "absolute",
                  right: "-90px",
                  bottom: "-120px",
                  width: "460px",
                  height: "auto",
                  opacity: "0.06",
                }}
                width={518}
                height={524}
                unoptimized
              />
              <div
                style={{
                  position: "relative",
                  flex: "3 1 480px",
                  minWidth: "0",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "16px",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    boxSizing: "border-box",
                    height: "64px",
                    padding: "10px 18px",
                    borderRadius: "16px",
                    background: "#fbf8f2",
                  }}
                >
                  <Image
                    src="/logos/whats-happening-australia.webp"
                    alt="What's Happening Australia logo"
                    style={{ display: "block", height: "42px", width: "auto" }}
                    width={118}
                    height={60}
                  />
                </span>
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
                  Featured · Community platform · Australia
                </p>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "clamp(28px, 2.8vw, 40px)",
                    lineHeight: "1.15",
                    fontWeight: "600",
                    color: "#f5efe6",
                  }}
                >
                  What&apos;s Happening Australia
                </h3>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "28px", color: "#b7bfd6" }}>
                  One home for Nepali concerts, festivals, local businesses and deals across Australia. We built the
                  platform end to end, from real-time bookings and Stripe ticketing with QR check-in to the analytics
                  dashboard, and we run its Facebook and Instagram.
                </p>
                <ul
                  aria-label="Built with"
                  style={{
                    listStyle: "none",
                    margin: "0",
                    padding: "0",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                  }}
                >
                  <li
                    style={{
                      padding: "6px 12px",
                      borderRadius: "8px",
                      border: "1px solid #1f3a75",
                      background: "#0b2258",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Next.js
                  </li>
                  <li
                    style={{
                      padding: "6px 12px",
                      borderRadius: "8px",
                      border: "1px solid #1f3a75",
                      background: "#0b2258",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Stripe
                  </li>
                  <li
                    style={{
                      padding: "6px 12px",
                      borderRadius: "8px",
                      border: "1px solid #1f3a75",
                      background: "#0b2258",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Redis
                  </li>
                  <li
                    style={{
                      padding: "6px 12px",
                      borderRadius: "8px",
                      border: "1px solid #1f3a75",
                      background: "#0b2258",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    React Native
                  </li>
                  <li
                    style={{
                      padding: "6px 12px",
                      borderRadius: "8px",
                      border: "1px solid #1f3a75",
                      background: "#0b2258",
                      fontSize: "14px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Expo
                  </li>
                </ul>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}>
                  <Link
                    href="/work/whats-happening-australia"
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
                    Read the case study →
                  </Link>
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
                      background: "#2f5fa7",
                      fontSize: "16px",
                      lineHeight: "20px",
                      fontWeight: "600",
                      color: "#ffffff",
                      textDecoration: "none",
                      boxShadow: "0 10px 24px rgba(47, 95, 167, 0.3)",
                    }}
                  >
                    Visit whaustralia.com ↗
                  </a>
                </div>
              </div>
              <dl
                style={{
                  position: "relative",
                  flex: "2 1 300px",
                  minWidth: "0",
                  margin: "0",
                  display: "flex",
                  flexWrap: "wrap",
                  alignContent: "center",
                  gap: "24px",
                }}
              >
                <div
                  style={{
                    flex: "1 1 130px",
                    display: "flex",
                    flexDirection: "column-reverse",
                    gap: "4px",
                    paddingLeft: "16px",
                    borderLeft: "3px solid #d9b45f",
                  }}
                >
                  <dt style={{ fontSize: "14px", lineHeight: "20px", color: "#b7bfd6" }}>views on one carousel</dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "36px",
                      lineHeight: "40px",
                      fontWeight: "600",
                    }}
                  >
                    200.2K
                  </dd>
                </div>
                <div
                  style={{
                    flex: "1 1 130px",
                    display: "flex",
                    flexDirection: "column-reverse",
                    gap: "4px",
                    paddingLeft: "16px",
                    borderLeft: "3px solid #d9b45f",
                  }}
                >
                  <dt style={{ fontSize: "14px", lineHeight: "20px", color: "#b7bfd6" }}>interactions on that post</dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "36px",
                      lineHeight: "40px",
                      fontWeight: "600",
                    }}
                  >
                    877
                  </dd>
                </div>
                <div
                  style={{
                    flex: "1 1 130px",
                    display: "flex",
                    flexDirection: "column-reverse",
                    gap: "4px",
                    paddingLeft: "16px",
                    borderLeft: "3px solid #d9b45f",
                  }}
                >
                  <dt style={{ fontSize: "14px", lineHeight: "20px", color: "#b7bfd6" }}>booking slot lock</dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "36px",
                      lineHeight: "40px",
                      fontWeight: "600",
                    }}
                  >
                    15 min
                  </dd>
                </div>
                <div
                  style={{
                    flex: "1 1 130px",
                    display: "flex",
                    flexDirection: "column-reverse",
                    gap: "4px",
                    paddingLeft: "16px",
                    borderLeft: "3px solid #d9b45f",
                  }}
                >
                  <dt style={{ fontSize: "14px", lineHeight: "20px", color: "#b7bfd6" }}>
                    ticket check-in at the door
                  </dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "36px",
                      lineHeight: "40px",
                      fontWeight: "600",
                    }}
                  >
                    QR
                  </dd>
                </div>
              </dl>
            </article>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 480px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "140px",
                    boxSizing: "border-box",
                    padding: "24px",
                    background: "#041846",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      bottom: "-80px",
                      width: "220px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
                  <span
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      height: "56px",
                      minWidth: "56px",
                      maxWidth: "46%",
                      padding: "8px 14px",
                      borderRadius: "14px",
                      background: "#fbf8f2",
                      boxShadow: "0 8px 20px rgba(2, 15, 48, 0.35)",
                    }}
                  >
                    <Image
                      src="/logos/maa-kali-hardware.png"
                      alt="Maa Kali Hardware logo"
                      style={{
                        display: "block",
                        height: "36px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={64}
                      height={64}
                    />
                  </span>
                  <p
                    style={{
                      position: "relative",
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
                    E-commerce · 2022
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(18px, 1.6vw, 22px)",
                      lineHeight: "1.3",
                      fontWeight: "600",
                      color: "#f5efe6",
                      overflowWrap: "anywhere",
                    }}
                  >
                    nationalhomedecor.com.np
                  </p>
                </div>
                <div
                  style={{
                    flex: "1 1 auto",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "14px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "500",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    Hardware retail · Bhaktapur, Nepal
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    Maa Kali Hardware
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      The brief
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                      A family hardware and home-solutions store, open since 1998, wanted its 12,000+ products online so
                      customers across the Kathmandu Valley could browse, order and ask for quotes.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      What we built
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "0",
                        padding: "0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "15px",
                        lineHeight: "24px",
                      }}
                    >
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Online store and catalogue with categories and cart
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        eSewa payments
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Admin panel for products, blog posts and messages
                      </li>
                    </ul>
                  </div>
                  <ul
                    aria-label="Built with"
                    style={{
                      listStyle: "none",
                      margin: "0",
                      padding: "0",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      Next.js
                    </li>
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      Node.js
                    </li>
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      TypeScript
                    </li>
                  </ul>
                  <a
                    href="https://nationalhomedecor.com.np/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Visit nationalhomedecor.com.np (opens in a new tab)"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      marginTop: "auto",
                      fontSize: "15px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </article>

              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 480px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "140px",
                    boxSizing: "border-box",
                    padding: "24px",
                    background: "#041846",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      bottom: "-80px",
                      width: "220px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
                  <span
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      height: "56px",
                      minWidth: "56px",
                      maxWidth: "46%",
                      padding: "8px 14px",
                      borderRadius: "14px",
                      background: "#fbf8f2",
                      boxShadow: "0 8px 20px rgba(2, 15, 48, 0.35)",
                    }}
                  >
                    <Image
                      src="/logos/ss-store-and-suppliers.svg"
                      alt="SS Store and Suppliers logo"
                      style={{
                        display: "block",
                        height: "38px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={40}
                      height={40}
                      unoptimized
                    />
                  </span>
                  <p
                    style={{
                      position: "relative",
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
                    E-commerce · 2023–24
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(18px, 1.6vw, 22px)",
                      lineHeight: "1.3",
                      fontWeight: "600",
                      color: "#f5efe6",
                      overflowWrap: "anywhere",
                    }}
                  >
                    ssstoreandsuppliers.com
                  </p>
                </div>
                <div
                  style={{
                    flex: "1 1 auto",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "14px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "500",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    Security · Bardibas, Nepal
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    SS Store and Suppliers
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      The brief
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                      A CCTV and security camera dealer needed an online store that makes buying simple and gets found
                      in local search.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      What we built
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "0",
                        padding: "0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "15px",
                        lineHeight: "24px",
                      }}
                    >
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Online store for cameras, DVR/NVR systems and full setups
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Streamlined checkout
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Technical SEO and smooth GSAP animations
                      </li>
                    </ul>
                  </div>
                  <ul
                    aria-label="Built with"
                    style={{
                      listStyle: "none",
                      margin: "0",
                      padding: "0",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      React
                    </li>
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      GSAP
                    </li>
                  </ul>
                  <a
                    href="https://www.ssstoreandsuppliers.com/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Visit ssstoreandsuppliers.com (opens in a new tab)"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      marginTop: "auto",
                      fontSize: "15px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </article>

              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 480px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "140px",
                    boxSizing: "border-box",
                    padding: "24px",
                    background: "#041846",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      bottom: "-80px",
                      width: "220px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
                  <span
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      height: "56px",
                      minWidth: "56px",
                      maxWidth: "46%",
                      padding: "8px 14px",
                      borderRadius: "14px",
                      background: "#fbf8f2",
                      boxShadow: "0 8px 20px rgba(2, 15, 48, 0.35)",
                    }}
                  >
                    <Image
                      src="/logos/skippy-education.webp"
                      alt="Skippy Education logo"
                      style={{
                        display: "block",
                        height: "38px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={117}
                      height={64}
                    />
                  </span>
                  <p
                    style={{
                      position: "relative",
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
                    Website + Facebook
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(18px, 1.6vw, 22px)",
                      lineHeight: "1.3",
                      fontWeight: "600",
                      color: "#f5efe6",
                      overflowWrap: "anywhere",
                    }}
                  >
                    skippyeducation.com
                  </p>
                </div>
                <div
                  style={{
                    flex: "1 1 auto",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "14px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "500",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    Education · Canberra, Australia
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    Skippy Education
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      The brief
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                      A study and visa consultancy needed one clear place for international students to explore
                      Australian study options and start their application.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      What we built
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "0",
                        padding: "0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "15px",
                        lineHeight: "24px",
                      }}
                    >
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Pages for counselling, admissions, visas and scholarships
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Pre-departure briefings and accommodation help
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Facebook page management
                      </li>
                    </ul>
                  </div>
                  <ul
                    aria-label="Built with"
                    style={{
                      listStyle: "none",
                      margin: "0",
                      padding: "0",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      Next.js
                    </li>
                  </ul>
                  <a
                    href="https://skippyeducation.com/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Visit skippyeducation.com (opens in a new tab)"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      marginTop: "auto",
                      fontSize: "15px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </article>

              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 480px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "140px",
                    boxSizing: "border-box",
                    padding: "24px",
                    background: "#041846",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      bottom: "-80px",
                      width: "220px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
                  <span
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      height: "56px",
                      minWidth: "56px",
                      maxWidth: "46%",
                      padding: "8px 14px",
                      borderRadius: "14px",
                      background: "#fbf8f2",
                      boxShadow: "0 8px 20px rgba(2, 15, 48, 0.35)",
                    }}
                  >
                    <Image
                      src="/logos/365-migration-hub.webp"
                      alt="365 Migration Hub logo"
                      style={{
                        display: "block",
                        height: "40px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={84}
                      height={64}
                    />
                  </span>
                  <p
                    style={{
                      position: "relative",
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
                    Website
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(18px, 1.6vw, 22px)",
                      lineHeight: "1.3",
                      fontWeight: "600",
                      color: "#f5efe6",
                      overflowWrap: "anywhere",
                    }}
                  >
                    365migrationhub.com.au
                  </p>
                </div>
                <div
                  style={{
                    flex: "1 1 auto",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "14px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "500",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    Migration · Sydney, Australia
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    365 Migration Hub
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      The brief
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                      A MARA-registered migration agency needed a trustworthy site that explains every visa pathway it
                      handles.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      What we built
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "0",
                        padding: "0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "15px",
                        lineHeight: "24px",
                      }}
                    >
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Pages for student, skilled, partner and family visas
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Visa refusals, ART appeals, and health and character waivers
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Employer sponsorship and regional visas
                      </li>
                    </ul>
                  </div>
                  <a
                    href="https://365migrationhub.com.au/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Visit 365migrationhub.com.au (opens in a new tab)"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      marginTop: "auto",
                      fontSize: "15px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </article>

              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 480px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "140px",
                    boxSizing: "border-box",
                    padding: "24px",
                    background: "#041846",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      bottom: "-80px",
                      width: "220px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
                  <span
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      height: "56px",
                      minWidth: "56px",
                      maxWidth: "46%",
                      padding: "8px 14px",
                      borderRadius: "14px",
                      background: "#fbf8f2",
                      boxShadow: "0 8px 20px rgba(2, 15, 48, 0.35)",
                    }}
                  >
                    <Image
                      src="/logos/didveri.webp"
                      alt="DIDVERI logo"
                      style={{
                        display: "block",
                        height: "40px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={82}
                      height={72}
                    />
                  </span>
                  <p
                    style={{
                      position: "relative",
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
                    Web platform
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(18px, 1.6vw, 22px)",
                      lineHeight: "1.3",
                      fontWeight: "600",
                      color: "#f5efe6",
                      overflowWrap: "anywhere",
                    }}
                  >
                    didveri.com
                  </p>
                </div>
                <div
                  style={{
                    flex: "1 1 auto",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "14px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "500",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    Identity tech
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    DIDVERI
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      The brief
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                      A digital ID verification product needed a simple way for customers to prove who they are, and for
                      compliance teams to check it.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      What we built
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "0",
                        padding: "0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "15px",
                        lineHeight: "24px",
                      }}
                    >
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Short, live, recorded video check with a photo ID
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Review and approval flow for compliance teams
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Built to support KYC and AML checks
                      </li>
                    </ul>
                  </div>
                  <ul
                    aria-label="Built with"
                    style={{
                      listStyle: "none",
                      margin: "0",
                      padding: "0",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      Next.js
                    </li>
                  </ul>
                  <a
                    href="https://www.didveri.com/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Visit didveri.com (opens in a new tab)"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      marginTop: "auto",
                      fontSize: "15px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </article>

              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 480px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "140px",
                    boxSizing: "border-box",
                    padding: "24px",
                    background: "#041846",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      bottom: "-80px",
                      width: "220px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
                  <span
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      height: "56px",
                      minWidth: "56px",
                      maxWidth: "46%",
                      padding: "8px 14px",
                      borderRadius: "14px",
                      background: "#fbf8f2",
                      boxShadow: "0 8px 20px rgba(2, 15, 48, 0.35)",
                    }}
                  >
                    <Image
                      src="/logos/flyoura.webp"
                      alt="Flyoura logo"
                      style={{
                        display: "block",
                        height: "22px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={240}
                      height={39}
                    />
                  </span>
                  <p
                    style={{
                      position: "relative",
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
                    Booking website
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(18px, 1.6vw, 22px)",
                      lineHeight: "1.3",
                      fontWeight: "600",
                      color: "#f5efe6",
                      overflowWrap: "anywhere",
                    }}
                  >
                    flyoura.com
                  </p>
                </div>
                <div
                  style={{
                    flex: "1 1 auto",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "14px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "500",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    Travel
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    Flyoura
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      The brief
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                      A flight booking service needed fast fare search that travellers can trust, with no surprises at
                      checkout.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      What we built
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "0",
                        padding: "0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "15px",
                        lineHeight: "24px",
                      }}
                    >
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Live fare comparison across airlines worldwide
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Baggage and fare rules shown before booking
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Bookings confirmed without creating an account
                      </li>
                    </ul>
                  </div>
                  <ul
                    aria-label="Built with"
                    style={{
                      listStyle: "none",
                      margin: "0",
                      padding: "0",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      Next.js
                    </li>
                  </ul>
                  <a
                    href="https://www.flyoura.com/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Visit flyoura.com (opens in a new tab)"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      marginTop: "auto",
                      fontSize: "15px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </article>

              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 480px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "140px",
                    boxSizing: "border-box",
                    padding: "24px",
                    background: "#041846",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      bottom: "-80px",
                      width: "220px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
                  <span
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      height: "56px",
                      minWidth: "56px",
                      maxWidth: "46%",
                      padding: "8px 14px",
                      borderRadius: "14px",
                      background: "#fbf8f2",
                      boxShadow: "0 8px 20px rgba(2, 15, 48, 0.35)",
                    }}
                  >
                    <Image
                      src="/logos/pirka-canberra.webp"
                      alt="Pirka logo"
                      style={{
                        display: "block",
                        height: "40px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={48}
                      height={64}
                    />
                  </span>
                  <p
                    style={{
                      position: "relative",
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
                    Website
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(18px, 1.6vw, 22px)",
                      lineHeight: "1.3",
                      fontWeight: "600",
                      color: "#f5efe6",
                      overflowWrap: "anywhere",
                    }}
                  >
                    pirkacanberra.com
                  </p>
                </div>
                <div
                  style={{
                    flex: "1 1 auto",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "14px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "500",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    Café · Canberra, Australia
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    Pirka
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      The brief
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                      A city-centre café in Canberra needed a simple site that shows its menu and brings people through
                      the door.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      What we built
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "0",
                        padding: "0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "15px",
                        lineHeight: "24px",
                      }}
                    ></ul>
                  </div>
                  <ul
                    aria-label="Built with"
                    style={{
                      listStyle: "none",
                      margin: "0",
                      padding: "0",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      Next.js
                    </li>
                  </ul>
                  <a
                    href="https://www.pirkacanberra.com/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Visit pirkacanberra.com (opens in a new tab)"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      marginTop: "auto",
                      fontSize: "15px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </article>

              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 480px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "140px",
                    boxSizing: "border-box",
                    padding: "24px",
                    background: "#041846",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      bottom: "-80px",
                      width: "220px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
                  <span
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      height: "56px",
                      minWidth: "56px",
                      maxWidth: "46%",
                      padding: "8px 14px",
                      borderRadius: "14px",
                      background: "#fbf8f2",
                      boxShadow: "0 8px 20px rgba(2, 15, 48, 0.35)",
                    }}
                  >
                    <Image
                      src="/logos/deswits.webp"
                      alt="Deswits logo"
                      style={{
                        display: "block",
                        height: "38px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={59}
                      height={64}
                    />
                  </span>
                  <p
                    style={{
                      position: "relative",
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
                    Website
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(18px, 1.6vw, 22px)",
                      lineHeight: "1.3",
                      fontWeight: "600",
                      color: "#f5efe6",
                      overflowWrap: "anywhere",
                    }}
                  >
                    deswits.com
                  </p>
                </div>
                <div
                  style={{
                    flex: "1 1 auto",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "14px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "500",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    Blockchain &amp; IT services
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    Deswits
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      The brief
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                      A blockchain and IT services company needed a site that explains several business lines clearly
                      and builds trust.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      What we built
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "0",
                        padding: "0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "15px",
                        lineHeight: "24px",
                      }}
                    >
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Blockchain-verified startup investing
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Software, cloud and consulting services
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Affiliate program for creators and partners
                      </li>
                    </ul>
                  </div>
                  <a
                    href="https://www.deswits.com/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Visit deswits.com (opens in a new tab)"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      marginTop: "auto",
                      fontSize: "15px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </article>

              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 480px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    height: "140px",
                    boxSizing: "border-box",
                    padding: "24px",
                    background: "#041846",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      bottom: "-80px",
                      width: "220px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
                  <span
                    style={{
                      position: "absolute",
                      zIndex: "1",
                      top: "18px",
                      right: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      height: "56px",
                      minWidth: "56px",
                      maxWidth: "46%",
                      padding: "8px 14px",
                      borderRadius: "14px",
                      background: "#fbf8f2",
                      boxShadow: "0 8px 20px rgba(2, 15, 48, 0.35)",
                    }}
                  >
                    <Image
                      src="/logos/ramworks.svg"
                      alt="RamWorks logo"
                      style={{
                        display: "block",
                        height: "24px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={156}
                      height={28}
                      unoptimized
                    />
                  </span>
                  <p
                    style={{
                      position: "relative",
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
                    Web app
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(18px, 1.6vw, 22px)",
                      lineHeight: "1.3",
                      fontWeight: "600",
                      color: "#f5efe6",
                      overflowWrap: "anywhere",
                    }}
                  >
                    ramworks.app
                  </p>
                </div>
                <div
                  style={{
                    flex: "1 1 auto",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "14px",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "500",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    Property &amp; maintenance software · Nepal
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    RamWorks
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      The brief
                    </p>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                      One place for a rentals and repair business to run rentals, maintenance jobs, customers, vendors
                      and staff.
                    </p>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <p
                      style={{ margin: "0", fontSize: "13px", lineHeight: "18px", fontWeight: "600", color: "#c8102e" }}
                    >
                      What we built
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "0",
                        padding: "0",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        fontSize: "15px",
                        lineHeight: "24px",
                      }}
                    >
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Workspace for rentals, maintenance requests, tasks and documents
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        CRM for customers, vendors, leads and service history
                      </li>
                      <li style={{ display: "flex", gap: "10px" }}>
                        <svg
                          aria-hidden="true"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#041846"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ flex: "none", marginTop: "2px" }}
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                        </svg>
                        Repair jobs tracked in real time, with HR and technician scheduling
                      </li>
                    </ul>
                  </div>
                  <ul
                    aria-label="Built with"
                    style={{
                      listStyle: "none",
                      margin: "0",
                      padding: "0",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                    }}
                  >
                    <li
                      style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        background: "#ebe3d6",
                        fontSize: "13px",
                        lineHeight: "20px",
                        fontWeight: "500",
                      }}
                    >
                      Next.js
                    </li>
                  </ul>
                  <a
                    href="https://www.ramworks.app/"
                    target="_blank"
                    rel="noopener"
                    aria-label="Visit ramworks.app (opens in a new tab)"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      marginTop: "auto",
                      fontSize: "15px",
                      lineHeight: "24px",
                      fontWeight: "600",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="social-title"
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
              flexDirection: "column",
              gap: "32px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "12px 24px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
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
                  Grow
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
                  Social media we manage
                </h2>
              </div>
              <Link
                href="/work/whats-happening-australia"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "44px",
                  fontSize: "16px",
                  lineHeight: "24px",
                  fontWeight: "600",
                }}
              >
                See the 200K-view carousel →
              </Link>
            </div>
            <ul
              style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "24px" }}
            >
              <li
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 200px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px" }}>
                  <span style={{ display: "flex", alignItems: "center", height: "48px" }}>
                    <Image
                      src="/logos/whats-happening-australia.webp"
                      alt=""
                      style={{
                        display: "block",
                        height: "40px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={118}
                      height={60}
                    />
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "18px",
                      lineHeight: "26px",
                      fontWeight: "600",
                    }}
                  >
                    What&apos;s Happening Australia
                  </span>
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "4px",
                      background: "#ebe3d6",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Facebook
                  </span>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "4px",
                      background: "#ebe3d6",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Instagram
                  </span>
                </span>
              </li>
              <li
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 200px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px" }}>
                  <span style={{ display: "flex", alignItems: "center", height: "48px" }}>
                    <Image
                      src="/logos/bamboo-home-support.webp"
                      alt=""
                      style={{
                        display: "block",
                        height: "44px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={187}
                      height={64}
                    />
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "18px",
                      lineHeight: "26px",
                      fontWeight: "600",
                    }}
                  >
                    Bamboo Home Support
                  </span>
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "4px",
                      background: "#ebe3d6",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Facebook
                  </span>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "4px",
                      background: "#ebe3d6",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Instagram
                  </span>
                </span>
              </li>
              <li
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 200px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px" }}>
                  <span style={{ display: "flex", alignItems: "center", height: "48px" }}>
                    <Image
                      src="/logos/bamboo-nursing.webp"
                      alt=""
                      style={{
                        display: "block",
                        height: "44px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={176}
                      height={60}
                    />
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "18px",
                      lineHeight: "26px",
                      fontWeight: "600",
                    }}
                  >
                    Bamboo Nursing
                  </span>
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "4px",
                      background: "#ebe3d6",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Facebook
                  </span>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "4px",
                      background: "#ebe3d6",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Instagram
                  </span>
                </span>
              </li>
              <li
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 200px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px" }}>
                  <span style={{ display: "flex", alignItems: "center", height: "48px" }}>
                    <Image
                      src="/logos/navigatewell.webp"
                      alt=""
                      style={{
                        display: "block",
                        height: "40px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={235}
                      height={60}
                    />
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "18px",
                      lineHeight: "26px",
                      fontWeight: "600",
                    }}
                  >
                    NavigateWell
                  </span>
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "4px",
                      background: "#ebe3d6",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Facebook
                  </span>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "4px",
                      background: "#ebe3d6",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Instagram
                  </span>
                </span>
              </li>
              <li
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 200px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "24px",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px" }}>
                  <span style={{ display: "flex", alignItems: "center", height: "48px" }}>
                    <Image
                      src="/logos/skippy-education.webp"
                      alt=""
                      style={{
                        display: "block",
                        height: "44px",
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                      width={117}
                      height={64}
                    />
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "18px",
                      lineHeight: "26px",
                      fontWeight: "600",
                    }}
                  >
                    Skippy Education
                  </span>
                </span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "4px",
                      background: "#ebe3d6",
                      fontSize: "13px",
                      lineHeight: "20px",
                      fontWeight: "500",
                    }}
                  >
                    Facebook
                  </span>
                </span>
              </li>
            </ul>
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
                  Let&apos;s build something that <span style={{ color: "#d9b45f" }}>lasts.</span>
                </h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#b7bfd6" }}>
                  Book your free 30-minute consultation. No strings.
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
                <a
                  href={site.whatsapp.link()}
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
                    background: "#2f5fa7",
                    fontSize: "16px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#ffffff",
                    textDecoration: "none",
                    boxShadow: "0 10px 24px rgba(47, 95, 167, 0.3)",
                  }}
                >
                  Chat on WhatsApp
                </a>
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
