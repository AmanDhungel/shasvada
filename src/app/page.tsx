import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { AgentChat } from "@/components/agent-chat";
import { BookingCard } from "@/components/booking-card";
import { rowA, rowB } from "@/lib/clients";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <div
      style={{
        position: "relative",
        background: "#f5efe6",
        color: "#041846",
        fontFamily: "var(--font-inter), system-ui, sans-serif",
      }}
    >
      <SiteNav current="home" />
      <main>
        <section
          id="top"
          data-pointer=""
          aria-labelledby="hero-title"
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
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "-18px",
              "--d": "11s",
              "--delay": "-3s",
              "--r": "14deg",
              position: "absolute",
              left: "40%",
              bottom: "210px",
              width: "110px",
              height: "110px",
              borderRadius: "28px",
              background: "rgba(47, 95, 167, 0.14)",
            }}
          ></span>
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "22px",
              "--d": "12s",
              "--delay": "-5s",
              position: "absolute",
              left: "-60px",
              top: "110px",
              width: "170px",
              height: "170px",
              boxSizing: "border-box",
              borderRadius: "50%",
              border: "20px solid rgba(200, 16, 46, 0.16)",
            }}
          ></span>
          <div
            style={{
              position: "relative",
              zIndex: "1",
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(40px, 5vw, 72px) 24px 0",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px 64px" }}>
              <div
                style={{
                  position: "relative",
                  flex: "1 1 520px",
                  minWidth: "0",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "24px",
                }}
              >
                <p
                  className="sv-rise"
                  style={{
                    margin: "0",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "6px 14px 6px 10px",
                    borderRadius: "999px",
                    border: "1px solid #d9cfbf",
                    background: "#fbf8f2",
                    fontSize: "13px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#041846",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: "9px",
                      height: "9px",
                      borderRadius: "999px",
                      background: "#c8102e",
                      animation: "sv-pulse 1.6s ease-out infinite",
                    }}
                  ></span>
                  Now booking free AI consultations
                </p>
                <h1
                  id="hero-title"
                  className="sv-rise"
                  style={{
                    animationDelay: ".08s",
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "clamp(40px, 5vw, 66px)",
                    lineHeight: "1.06",
                    fontWeight: "600",
                    letterSpacing: "-0.015em",
                    color: "#041846",
                  }}
                >
                  AI, websites and marketing that{" "}
                  <span style={{ position: "relative", display: "inline-block", color: "#c8102e" }}>
                    grow
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: "0",
                        right: "0",
                        bottom: "0.04em",
                        height: "0.16em",
                        borderRadius: "4px",
                        background: "#d9b45f",
                        transformOrigin: "left center",
                        animation: "sv-underline .9s cubic-bezier(.2,.7,.2,1) .7s both",
                        zIndex: "-1",
                      }}
                    ></span>
                  </span>{" "}
                  your business.
                </h1>
                <p
                  className="sv-rise"
                  style={{
                    animationDelay: ".16s",
                    margin: "0",
                    maxWidth: "560px",
                    fontSize: "18px",
                    lineHeight: "29px",
                    color: "#4a5068",
                  }}
                >
                  Shasvada Infotech puts AI to work in your business, builds your website and apps, and runs the
                  marketing that brings customers in. Your first 30 minutes with us are free.
                </p>
                <div
                  className="sv-rise"
                  style={{ animationDelay: ".24s", display: "flex", flexWrap: "wrap", gap: "12px" }}
                >
                  <a
                    href="#book"
                    className="sv-btn"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      boxSizing: "border-box",
                      minHeight: "56px",
                      padding: "0 26px",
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
                    Book a free consultation{" "}
                    <span className="sv-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                  <a
                    href={site.whatsapp.link()}
                    target="_blank"
                    rel="noopener"
                    className="sv-btn"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      boxSizing: "border-box",
                      minHeight: "56px",
                      padding: "0 24px",
                      borderRadius: "12px",
                      background: "#2f5fa7",
                      fontSize: "16px",
                      lineHeight: "20px",
                      fontWeight: "600",
                      color: "#ffffff",
                      textDecoration: "none",
                      boxShadow: "0 10px 24px rgba(47, 95, 167, 0.25)",
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 20l1.3-3.9A8 8 0 1 1 8.2 19z"></path>
                      <path d="M9.2 8.6c.2 2.6 2.2 4.8 4.9 5.4l1-1.2 1.6.8-.3 1.5c-3.8.3-7.4-3.2-7.2-7l1.5-.4.8 1.6z"></path>
                    </svg>
                    WhatsApp us
                  </a>
                </div>
                <div
                  className="sv-rise"
                  style={{
                    animationDelay: ".32s",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "12px 16px",
                  }}
                >
                  <div aria-hidden="true" style={{ display: "flex" }}>
                    <span
                      style={{
                        width: "44px",
                        height: "44px",
                        boxSizing: "border-box",
                        padding: "7px",
                        borderRadius: "999px",
                        border: "2px solid #d9cfbf",
                        background: "#fbf8f2",
                        boxShadow: "0 0 0 3px #f5efe6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        src="/logos/whats-happening-australia.webp"
                        alt=""
                        style={{ display: "block", maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                        width={118}
                        height={60}
                      />
                    </span>
                    <span
                      style={{
                        marginLeft: "-8px",
                        width: "44px",
                        height: "44px",
                        boxSizing: "border-box",
                        padding: "7px",
                        borderRadius: "999px",
                        border: "2px solid #d9cfbf",
                        background: "#fbf8f2",
                        boxShadow: "0 0 0 3px #f5efe6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        src="/logos/365-migration-hub.webp"
                        alt=""
                        style={{ display: "block", maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                        width={84}
                        height={64}
                      />
                    </span>
                    <span
                      style={{
                        marginLeft: "-8px",
                        width: "44px",
                        height: "44px",
                        boxSizing: "border-box",
                        padding: "7px",
                        borderRadius: "999px",
                        border: "2px solid #d9cfbf",
                        background: "#fbf8f2",
                        boxShadow: "0 0 0 3px #f5efe6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        src="/logos/didveri.webp"
                        alt=""
                        style={{ display: "block", maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                        width={82}
                        height={72}
                      />
                    </span>
                    <span
                      style={{
                        marginLeft: "-8px",
                        width: "44px",
                        height: "44px",
                        boxSizing: "border-box",
                        padding: "7px",
                        borderRadius: "999px",
                        border: "2px solid #d9cfbf",
                        background: "#fbf8f2",
                        boxShadow: "0 0 0 3px #f5efe6",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        src="/logos/deswits.webp"
                        alt=""
                        style={{ display: "block", maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                        width={59}
                        height={64}
                      />
                    </span>
                    <span
                      style={{
                        width: "44px",
                        height: "44px",
                        marginLeft: "-8px",
                        boxSizing: "border-box",
                        borderRadius: "999px",
                        border: "2px solid #d9cfbf",
                        background: "#d9b45f",
                        boxShadow: "0 0 0 3px #f5efe6",
                        color: "#041846",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--font-montserrat), sans-serif",
                        fontSize: "13px",
                        fontWeight: "700",
                      }}
                    >
                      +9
                    </span>
                  </div>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "#4a5068" }}>
                    <strong style={{ color: "#041846" }}>Trusted by 13 brands</strong> in Nepal, Australia and America
                    <br />
                    200K+ views on a single carousel
                  </p>
                </div>
                <span
                  className="sv-deco sv-float sv-par"
                  aria-hidden="true"
                  style={{
                    "--depth": "-14px",
                    "--d": "7s",
                    "--delay": "-2s",
                    "--r": "8deg",
                    position: "absolute",
                    right: "-20px",
                    bottom: "-6px",
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    background: "#fbf8f2",
                    boxShadow: "0 12px 28px rgba(4, 24, 70, 0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "18px",
                    fontWeight: "700",
                    color: "#2f5fa7",
                    pointerEvents: "none",
                  }}
                >
                  {"{"} {"}"}
                </span>
              </div>

              <div className="sv-par-tilt" style={{ position: "relative", flex: "1 1 400px", minWidth: "0" }}>
                <span
                  className="sv-deco sv-float sv-par"
                  aria-hidden="true"
                  style={{
                    "--depth": "34px",
                    "--d": "6s",
                    "--r": "-8deg",
                    position: "absolute",
                    zIndex: "2",
                    top: "-28px",
                    right: "-14px",
                    width: "64px",
                    height: "64px",
                    borderRadius: "18px",
                    background: "#fbf8f2",
                    boxShadow: "0 14px 30px rgba(4, 24, 70, 0.16)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "20px",
                    fontWeight: "700",
                    color: "#c8102e",
                    pointerEvents: "none",
                  }}
                >
                  &lt;/&gt;
                </span>
                <span
                  className="sv-deco sv-float sv-par"
                  aria-hidden="true"
                  style={{
                    "--depth": "-24px",
                    "--d": "8s",
                    "--delay": "-3s",
                    "--r": "6deg",
                    position: "absolute",
                    zIndex: "2",
                    top: "42%",
                    left: "-34px",
                    width: "58px",
                    height: "58px",
                    borderRadius: "18px",
                    background: "#041846",
                    boxShadow: "0 14px 30px rgba(4, 24, 70, 0.22)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none",
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="#d9b45f">
                    <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"></path>
                    <path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z"></path>
                  </svg>
                </span>
                <span
                  className="sv-deco sv-float sv-par"
                  aria-hidden="true"
                  style={{
                    "--depth": "18px",
                    "--d": "9s",
                    "--delay": "-5s",
                    "--r": "-4deg",
                    position: "absolute",
                    zIndex: "2",
                    bottom: "-24px",
                    right: "-18px",
                    width: "58px",
                    height: "58px",
                    borderRadius: "18px",
                    background: "#fbf8f2",
                    boxShadow: "0 14px 30px rgba(4, 24, 70, 0.16)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none",
                  }}
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2f5fa7"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 20h18"></path>
                    <path d="M6 20v-6M11 20V9M16 20v-9M21 20V5"></path>
                  </svg>
                </span>
                <BookingCard />
              </div>
            </div>

            <AgentChat />
          </div>
        </section>

        <section aria-labelledby="clients-title" style={{ borderBottom: "1px solid #d9cfbf", background: "#fbf8f2" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "36px 24px 12px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px 24px",
            }}
          >
            <h2
              id="clients-title"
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
              Trusted by 13 brands in Nepal, Australia and America
            </h2>
            <Link
              href="/work"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                fontSize: "15px",
                lineHeight: "24px",
                fontWeight: "600",
              }}
            >
              See our work →
            </Link>
          </div>
          <div
            className="sv-marquee"
            style={{
              overflow: "hidden",
              padding: "8px 0 36px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
              maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <div
              className="sv-track"
              style={{ display: "flex", width: "max-content", animation: "sv-marquee-left 42s linear infinite" }}
            >
              <ul aria-label="Clients" style={{ listStyle: "none", margin: "0", padding: "0", display: "flex" }}>
                {rowA.map((c, i) => (
                  <Fragment key={i}>
                    <li
                      className="sv-logo"
                      style={{
                        flex: "none",
                        marginRight: "16px",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        boxSizing: "border-box",
                        height: "76px",
                        padding: "0 26px",
                        borderRadius: "16px",
                        border: "1px solid #d9cfbf",
                        background: "#f5efe6",
                      }}
                    >
                      <Image
                        src={c.logo}
                        alt={c.name}
                        style={{
                          display: "block",
                          height: c.h,
                          width: "auto",
                          maxWidth: "170px",
                          objectFit: "contain",
                        }}
                        width={c.width}
                        height={c.height}
                      />
                      {c.showName ? (
                        <>
                          <span
                            style={{
                              fontFamily: "var(--font-montserrat), sans-serif",
                              fontSize: "17px",
                              lineHeight: "24px",
                              fontWeight: "600",
                              color: "#041846",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {c.name}
                          </span>
                        </>
                      ) : null}
                    </li>
                  </Fragment>
                ))}
              </ul>
              <ul aria-hidden="true" style={{ listStyle: "none", margin: "0", padding: "0", display: "flex" }}>
                {rowA.map((c, i) => (
                  <Fragment key={i}>
                    <li
                      className="sv-logo"
                      style={{
                        flex: "none",
                        marginRight: "16px",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        boxSizing: "border-box",
                        height: "76px",
                        padding: "0 26px",
                        borderRadius: "16px",
                        border: "1px solid #d9cfbf",
                        background: "#f5efe6",
                      }}
                    >
                      <Image
                        src={c.logo}
                        alt=""
                        style={{
                          display: "block",
                          height: c.h,
                          width: "auto",
                          maxWidth: "170px",
                          objectFit: "contain",
                        }}
                        width={c.width}
                        height={c.height}
                      />
                      {c.showName ? (
                        <>
                          <span
                            style={{
                              fontFamily: "var(--font-montserrat), sans-serif",
                              fontSize: "17px",
                              lineHeight: "24px",
                              fontWeight: "600",
                              color: "#041846",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {c.name}
                          </span>
                        </>
                      ) : null}
                    </li>
                  </Fragment>
                ))}
              </ul>
            </div>
            <div
              className="sv-track"
              style={{ display: "flex", width: "max-content", animation: "sv-marquee-right 46s linear infinite" }}
            >
              <ul aria-label="More clients" style={{ listStyle: "none", margin: "0", padding: "0", display: "flex" }}>
                {rowB.map((c, i) => (
                  <Fragment key={i}>
                    <li
                      className="sv-logo"
                      style={{
                        flex: "none",
                        marginRight: "16px",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        boxSizing: "border-box",
                        height: "76px",
                        padding: "0 26px",
                        borderRadius: "16px",
                        border: "1px solid #d9cfbf",
                        background: "#f5efe6",
                      }}
                    >
                      <Image
                        src={c.logo}
                        alt={c.name}
                        style={{
                          display: "block",
                          height: c.h,
                          width: "auto",
                          maxWidth: "170px",
                          objectFit: "contain",
                        }}
                        width={c.width}
                        height={c.height}
                      />
                      {c.showName ? (
                        <>
                          <span
                            style={{
                              fontFamily: "var(--font-montserrat), sans-serif",
                              fontSize: "17px",
                              lineHeight: "24px",
                              fontWeight: "600",
                              color: "#041846",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {c.name}
                          </span>
                        </>
                      ) : null}
                    </li>
                  </Fragment>
                ))}
              </ul>
              <ul aria-hidden="true" style={{ listStyle: "none", margin: "0", padding: "0", display: "flex" }}>
                {rowB.map((c, i) => (
                  <Fragment key={i}>
                    <li
                      className="sv-logo"
                      style={{
                        flex: "none",
                        marginRight: "16px",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        boxSizing: "border-box",
                        height: "76px",
                        padding: "0 26px",
                        borderRadius: "16px",
                        border: "1px solid #d9cfbf",
                        background: "#f5efe6",
                      }}
                    >
                      <Image
                        src={c.logo}
                        alt=""
                        style={{
                          display: "block",
                          height: c.h,
                          width: "auto",
                          maxWidth: "170px",
                          objectFit: "contain",
                        }}
                        width={c.width}
                        height={c.height}
                      />
                      {c.showName ? (
                        <>
                          <span
                            style={{
                              fontFamily: "var(--font-montserrat), sans-serif",
                              fontSize: "17px",
                              lineHeight: "24px",
                              fontWeight: "600",
                              color: "#041846",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {c.name}
                          </span>
                        </>
                      ) : null}
                    </li>
                  </Fragment>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          id="services"
          data-pointer=""
          aria-labelledby="services-title"
          className="sv-bgshift"
          style={{ "--to": "#ebe3d6", position: "relative", overflow: "hidden", backgroundColor: "#ebe3d6" }}
        >
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "-30px",
              "--d": "9s",
              "--r": "-10deg",
              position: "absolute",
              left: "3%",
              top: "90px",
              width: "58px",
              height: "58px",
              borderRadius: "18px",
              background: "#fbf8f2",
              boxShadow: "0 14px 30px rgba(4, 24, 70, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-montserrat), sans-serif",
              fontSize: "18px",
              fontWeight: "700",
              color: "#2f5fa7",
            }}
          >
            &lt;/&gt;
          </span>
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "28px",
              "--d": "10s",
              "--delay": "-4s",
              "--r": "8deg",
              position: "absolute",
              right: "4%",
              top: "70px",
              width: "52px",
              height: "52px",
              borderRadius: "16px",
              background: "#fbf8f2",
              boxShadow: "0 14px 30px rgba(4, 24, 70, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-montserrat), sans-serif",
              fontSize: "16px",
              fontWeight: "700",
              color: "#c8102e",
            }}
          >
            AI
          </span>
          <div
            style={{
              position: "relative",
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(56px, 8vw, 112px) 24px",
              display: "flex",
              flexDirection: "column",
              gap: "40px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "16px 24px",
              }}
            >
              <div
                style={{
                  flex: "1 1 520px",
                  minWidth: "0",
                  maxWidth: "760px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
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
                    color: "#2f5fa7",
                  }}
                >
                  What we do
                </p>
                <h2
                  id="services-title"
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "clamp(32px, 3.4vw, 48px)",
                    lineHeight: "1.12",
                    fontWeight: "600",
                    letterSpacing: "-0.01em",
                  }}
                >
                  AI first. Everything your business needs online.
                </h2>
              </div>
              <Link
                href="/services"
                className="sv-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  minHeight: "48px",
                  padding: "0 20px",
                  borderRadius: "12px",
                  background: "#041846",
                  fontSize: "15px",
                  lineHeight: "20px",
                  fontWeight: "600",
                  color: "#f5efe6",
                  textDecoration: "none",
                }}
              >
                See all services{" "}
                <span className="sv-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "2 1 620px",
                  minWidth: "0",
                  position: "relative",
                  overflow: "hidden",
                  boxSizing: "border-box",
                  padding: "clamp(24px, 3vw, 36px)",
                  borderRadius: "24px",
                  background: "#041846",
                  color: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "18px",
                }}
              >
                <div
                  className="sv-deco"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    right: "24px",
                    top: "20px",
                    width: "170px",
                    height: "170px",
                    perspective: "600px",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: "55px",
                      top: "55px",
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: "radial-gradient(circle at 35% 30%, #d9b45f, #c9a14a 55%, #0b2258)",
                    }}
                  ></span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      borderRadius: "50%",
                      border: "2px solid rgba(217, 180, 95, 0.6)",
                      animation: "sv-orbit 7s linear infinite",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        top: "-7px",
                        left: "calc(50% - 7px)",
                        width: "14px",
                        height: "14px",
                        borderRadius: "50%",
                        background: "#f0566a",
                      }}
                    ></span>
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "18px",
                      borderRadius: "50%",
                      border: "1.5px solid rgba(143, 176, 227, 0.6)",
                      animation: "sv-orbit2 11s linear infinite",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        bottom: "-6px",
                        left: "calc(50% - 6px)",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        background: "#8fb0e3",
                      }}
                    ></span>
                  </span>
                </div>
                <span
                  style={{
                    position: "relative",
                    padding: "4px 12px",
                    borderRadius: "999px",
                    background: "#d9b45f",
                    fontSize: "12px",
                    lineHeight: "18px",
                    fontWeight: "700",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#041846",
                  }}
                >
                  Top services
                </span>
                <h3
                  style={{
                    position: "relative",
                    margin: "0",
                    maxWidth: "460px",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "clamp(26px, 2.4vw, 34px)",
                    lineHeight: "1.2",
                    fontWeight: "600",
                    color: "#f5efe6",
                  }}
                >
                  Put AI to work in your business.
                </h3>
                <ul
                  style={{
                    position: "relative",
                    listStyle: "none",
                    margin: "0",
                    padding: "0",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "14px",
                      borderRadius: "16px",
                      background: "#0b2258",
                      border: "1px solid #1f3a75",
                    }}
                  >
                    <span
                      style={{
                        flex: "none",
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: "#c8102e",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        aria-hidden="true"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="6" y="6" width="12" height="12" rx="2"></rect>
                        <path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3"></path>
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <strong style={{ fontSize: "16px", lineHeight: "24px", fontWeight: "600", color: "#f5efe6" }}>
                        AI for your business
                      </strong>
                      <span style={{ fontSize: "14px", lineHeight: "21px", color: "#b7bfd6" }}>
                        Chatbots, automation and AI tools built into how you work.
                      </span>
                    </span>
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "14px",
                      borderRadius: "16px",
                      background: "#0b2258",
                      border: "1px solid #1f3a75",
                    }}
                  >
                    <span
                      style={{
                        flex: "none",
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: "#2f5fa7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        aria-hidden="true"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="4" width="18" height="12" rx="2"></rect>
                        <path d="M8 20h8M12 16v4"></path>
                        <path d="M7 12l3-3 3 2 4-4"></path>
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <strong style={{ fontSize: "16px", lineHeight: "24px", fontWeight: "600", color: "#f5efe6" }}>
                        AI training for your team
                      </strong>
                      <span style={{ fontSize: "14px", lineHeight: "21px", color: "#b7bfd6" }}>
                        Hands-on workshops that save hours every week.
                      </span>
                    </span>
                  </li>
                  <li
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "14px",
                      borderRadius: "16px",
                      background: "#0b2258",
                      border: "1px solid #1f3a75",
                    }}
                  >
                    <span
                      style={{
                        flex: "none",
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: "#d9b45f",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        aria-hidden="true"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#041846"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                        <path d="M3 9h18"></path>
                        <path d="M12 11.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"></path>
                      </svg>
                    </span>
                    <span style={{ display: "flex", flexDirection: "column" }}>
                      <strong style={{ fontSize: "16px", lineHeight: "24px", fontWeight: "600", color: "#f5efe6" }}>
                        AI-powered websites &amp; apps
                      </strong>
                      <span style={{ fontSize: "14px", lineHeight: "21px", color: "#b7bfd6" }}>
                        Assistants that answer customers, smart search and more.
                      </span>
                    </span>
                  </li>
                </ul>
                <Link
                  href="/services"
                  className="sv-btn"
                  style={{
                    position: "relative",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    minHeight: "52px",
                    padding: "0 22px",
                    borderRadius: "12px",
                    background: "#c8102e",
                    fontSize: "16px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#ffffff",
                    textDecoration: "none",
                    boxShadow: "0 10px 24px rgba(200, 16, 46, 0.3)",
                  }}
                >
                  Explore AI services{" "}
                  <span className="sv-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </article>
              <article
                className="sv-reveal sv-s1 sv-mtilt"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "28px",
                  borderRadius: "24px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: "rgba(47, 95, 167, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2f5fa7"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                    <path d="M3 9h18"></path>
                    <path d="M10 12.5l-2 2 2 2M14 12.5l2 2-2 2"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "600",
                  }}
                >
                  Websites &amp; web apps
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Fast, mobile-first sites that show up on Google and turn visitors into enquiries.
                </p>
                <p
                  style={{
                    margin: "0",
                    marginTop: "auto",
                    fontSize: "13px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#2f5fa7",
                  }}
                >
                  React · Next.js · Node.js
                </p>
              </article>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "28px",
                  borderRadius: "24px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: "rgba(200, 16, 46, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c8102e"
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
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "600",
                  }}
                >
                  Apps &amp; custom software
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Android and iOS apps, booking systems and dashboards built around how you work.
                </p>
                <p
                  style={{
                    margin: "0",
                    marginTop: "auto",
                    fontSize: "13px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#c8102e",
                  }}
                >
                  Mobile · Web · Internal tools
                </p>
              </article>
              <article
                className="sv-reveal sv-s1 sv-mtilt"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "28px",
                  borderRadius: "24px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: "rgba(4, 24, 70, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="26"
                    height="26"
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
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "600",
                  }}
                >
                  Hosting &amp; care
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  AWS hosting, backups, security updates and real support after launch.
                </p>
                <p
                  style={{
                    margin: "0",
                    marginTop: "auto",
                    fontSize: "13px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#041846",
                  }}
                >
                  AWS · SSL · Monitoring
                </p>
              </article>
              <article
                className="sv-reveal sv-s2 sv-mtilt"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "28px",
                  borderRadius: "24px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: "rgba(201, 161, 74, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="26"
                    height="26"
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
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "600",
                  }}
                >
                  UI/UX &amp; branding
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Logos, brand systems and interfaces people find easy to use.
                </p>
                <p
                  style={{
                    margin: "0",
                    marginTop: "auto",
                    fontSize: "13px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#4a5068",
                  }}
                >
                  Logo · Brand guide · UI design
                </p>
              </article>
              <article
                className="sv-reveal sv-s3 sv-mtilt"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "28px",
                  borderRadius: "24px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: "rgba(47, 95, 167, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2f5fa7"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="6.5"></circle>
                    <path d="M16 16l4.5 4.5"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "600",
                  }}
                >
                  SEO &amp; Google Maps
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Get found when people nearby search, with a strong Google Business Profile.
                </p>
                <p
                  style={{
                    margin: "0",
                    marginTop: "auto",
                    fontSize: "13px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#2f5fa7",
                  }}
                >
                  Local SEO · Content · Maps
                </p>
              </article>
              <article
                className="sv-reveal sv-s1 sv-mtilt"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "28px",
                  borderRadius: "24px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: "rgba(200, 16, 46, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    aria-hidden="true"
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c8102e"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1z"></path>
                    <path d="M17 9.5a3.5 3.5 0 0 1 0 5"></path>
                    <path d="M19.5 7a7 7 0 0 1 0 10"></path>
                  </svg>
                </div>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "20px",
                    lineHeight: "28px",
                    fontWeight: "600",
                  }}
                >
                  Social media &amp; ads
                </h3>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                  Content and paid campaigns with real targeting and tracking, not just boosting.
                </p>
                <p
                  style={{
                    margin: "0",
                    marginTop: "auto",
                    fontSize: "13px",
                    lineHeight: "20px",
                    fontWeight: "600",
                    color: "#c8102e",
                  }}
                >
                  Facebook · Instagram · TikTok · Google
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          id="results"
          data-pointer=""
          aria-labelledby="results-title"
          className="sv-bgshift"
          style={{ "--to": "#f5efe6", position: "relative", overflow: "hidden", backgroundColor: "#f5efe6" }}
        >
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "-18px",
              "--d": "13s",
              position: "absolute",
              left: "-80px",
              bottom: "60px",
              width: "220px",
              height: "220px",
              borderRadius: "50%",
              background: "rgba(201, 161, 74, 0.16)",
            }}
          ></span>
          <div
            style={{
              position: "relative",
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(56px, 8vw, 112px) 24px",
              display: "flex",
              flexDirection: "column",
              gap: "40px",
            }}
          >
            <div
              className="sv-reveal"
              style={{ maxWidth: "760px", display: "flex", flexDirection: "column", gap: "12px" }}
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
                Results
              </p>
              <h2
                id="results-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(32px, 3.4vw, 48px)",
                  lineHeight: "1.12",
                  fontWeight: "600",
                  letterSpacing: "-0.01em",
                }}
              >
                Numbers we&apos;re proud of.
              </h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              <article
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "3 1 520px",
                  minWidth: "0",
                  position: "relative",
                  overflow: "hidden",
                  boxSizing: "border-box",
                  padding: "clamp(24px, 3vw, 36px)",
                  borderRadius: "24px",
                  background: "#041846",
                  color: "#f5efe6",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <Image
                  src="/brand/mark-cream.svg"
                  alt=""
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    right: "-70px",
                    top: "-70px",
                    width: "300px",
                    height: "auto",
                    opacity: "0.06",
                  }}
                  width={518}
                  height={524}
                  unoptimized
                />
                <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "8px" }}>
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
                    Case study · What&apos;s Happening Australia
                  </p>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "clamp(26px, 2.4vw, 34px)",
                      lineHeight: "1.2",
                      fontWeight: "600",
                      color: "#f5efe6",
                    }}
                  >
                    One carousel. 200,000+ views.
                  </h3>
                  <p style={{ margin: "0", maxWidth: "560px", fontSize: "16px", lineHeight: "26px", color: "#b7bfd6" }}>
                    Our tour announcement for Albatross Nepal&apos;s IBTIDAA Australia tour, posted on Facebook and
                    Instagram on 2 November.
                  </p>
                </div>
                <svg
                  role="img"
                  aria-label="Total views climbed from zero to 200,200 in the days after posting."
                  viewBox="0 0 560 196"
                  style={{ position: "relative", display: "block", width: "100%", height: "auto" }}
                >
                  <line x1="0" y1="160" x2="560" y2="160" stroke="#1f3a75" strokeWidth="1"></line>
                  <line
                    x1="0"
                    y1="88.6"
                    x2="560"
                    y2="88.6"
                    stroke="#1f3a75"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  ></line>
                  <text x="0" y="82" fill="#b7bfd6" fontFamily="Inter, sans-serif" fontSize="12">
                    100K
                  </text>
                  <path
                    d="M0,160 L56,158.6 L112,131.4 L168,99.3 L224,88.6 L280,82.9 L336,70.7 L392,52.9 L448,42.1 L504,27.9 L556,17.1 L556,160 Z"
                    fill="#d9b45f"
                    fillOpacity="0.16"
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
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "16px 32px",
                  }}
                >
                  <dl style={{ margin: "0", display: "flex", flexWrap: "wrap", gap: "16px 36px" }}>
                    <div style={{ display: "flex", flexDirection: "column-reverse", gap: "2px" }}>
                      <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#b7bfd6" }}>total views</dt>
                      <dd
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-montserrat), sans-serif",
                          fontSize: "26px",
                          lineHeight: "32px",
                          fontWeight: "600",
                          color: "#f5efe6",
                        }}
                      >
                        200.2K
                      </dd>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column-reverse", gap: "2px" }}>
                      <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#b7bfd6" }}>from Instagram</dt>
                      <dd
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-montserrat), sans-serif",
                          fontSize: "26px",
                          lineHeight: "32px",
                          fontWeight: "600",
                          color: "#f5efe6",
                        }}
                      >
                        199K
                      </dd>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column-reverse", gap: "2px" }}>
                      <dt style={{ fontSize: "13px", lineHeight: "20px", color: "#b7bfd6" }}>interactions</dt>
                      <dd
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-montserrat), sans-serif",
                          fontSize: "26px",
                          lineHeight: "32px",
                          fontWeight: "600",
                          color: "#f5efe6",
                        }}
                      >
                        877
                      </dd>
                    </div>
                  </dl>
                  <Link
                    href="/work/whats-happening-australia"
                    className="sv-btn"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      minHeight: "48px",
                      padding: "0 18px",
                      borderRadius: "12px",
                      background: "#d9b45f",
                      fontSize: "15px",
                      lineHeight: "20px",
                      fontWeight: "700",
                      color: "#041846",
                      textDecoration: "none",
                    }}
                  >
                    Read the case study{" "}
                    <span className="sv-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </article>
              <dl
                style={{
                  flex: "2 1 340px",
                  minWidth: "0",
                  margin: "0",
                  display: "flex",
                  flexWrap: "wrap",
                  alignContent: "stretch",
                  gap: "24px",
                }}
              >
                <div
                  className="sv-reveal sv-mtilt"
                  style={{
                    flex: "1 1 150px",
                    minWidth: "0",
                    boxSizing: "border-box",
                    padding: "24px",
                    borderRadius: "20px",
                    borderTop: "5px solid #c8102e",
                    background: "#fbf8f2",
                    display: "flex",
                    flexDirection: "column-reverse",
                    justifyContent: "flex-end",
                    gap: "6px",
                    boxShadow: "0 8px 24px rgba(4, 24, 70, 0.06)",
                  }}
                >
                  <dt style={{ fontSize: "15px", lineHeight: "22px", color: "#4a5068" }}>
                    brands we&apos;ve worked with
                  </dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "52px",
                      lineHeight: "56px",
                      fontWeight: "600",
                      color: "#041846",
                    }}
                  >
                    13
                  </dd>
                </div>
                <div
                  className="sv-reveal sv-s1 sv-mtilt"
                  style={{
                    flex: "1 1 150px",
                    minWidth: "0",
                    boxSizing: "border-box",
                    padding: "24px",
                    borderRadius: "20px",
                    borderTop: "5px solid #2f5fa7",
                    background: "#fbf8f2",
                    display: "flex",
                    flexDirection: "column-reverse",
                    justifyContent: "flex-end",
                    gap: "6px",
                    boxShadow: "0 8px 24px rgba(4, 24, 70, 0.06)",
                  }}
                >
                  <dt style={{ fontSize: "15px", lineHeight: "22px", color: "#4a5068" }}>
                    websites and platforms launched
                  </dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "52px",
                      lineHeight: "56px",
                      fontWeight: "600",
                      color: "#041846",
                    }}
                  >
                    10
                  </dd>
                </div>
                <div
                  className="sv-reveal sv-s2 sv-mtilt"
                  style={{
                    flex: "1 1 150px",
                    minWidth: "0",
                    boxSizing: "border-box",
                    padding: "24px",
                    borderRadius: "20px",
                    borderTop: "5px solid #2f5fa7",
                    background: "#fbf8f2",
                    display: "flex",
                    flexDirection: "column-reverse",
                    justifyContent: "flex-end",
                    gap: "6px",
                    boxShadow: "0 8px 24px rgba(4, 24, 70, 0.06)",
                  }}
                >
                  <dt style={{ fontSize: "15px", lineHeight: "22px", color: "#4a5068" }}>
                    brands whose social media we run
                  </dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "52px",
                      lineHeight: "56px",
                      fontWeight: "600",
                      color: "#041846",
                    }}
                  >
                    5
                  </dd>
                </div>
                <div
                  className="sv-reveal sv-s3 sv-mtilt"
                  style={{
                    flex: "1 1 150px",
                    minWidth: "0",
                    boxSizing: "border-box",
                    padding: "24px",
                    borderRadius: "20px",
                    borderTop: "5px solid #d9b45f",
                    background: "#fbf8f2",
                    display: "flex",
                    flexDirection: "column-reverse",
                    justifyContent: "flex-end",
                    gap: "6px",
                    boxShadow: "0 8px 24px rgba(4, 24, 70, 0.06)",
                  }}
                >
                  <dt style={{ fontSize: "15px", lineHeight: "22px", color: "#4a5068" }}>
                    minutes of free advice to start
                  </dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "52px",
                      lineHeight: "56px",
                      fontWeight: "600",
                      color: "#041846",
                    }}
                  >
                    30
                  </dd>
                </div>
              </dl>
            </div>
            <div
              className="sv-reveal"
              style={{
                boxSizing: "border-box",
                padding: "24px 32px",
                borderRadius: "20px",
                background: "#fbf8f2",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px 24px",
                boxShadow: "0 8px 24px rgba(4, 24, 70, 0.06)",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <p
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "22px",
                    lineHeight: "30px",
                    fontWeight: "600",
                  }}
                >
                  Want results like these?
                </p>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                  Tell us about your business. We&apos;ll show you what we would do first.
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href="#book"
                  className="sv-btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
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
                    boxShadow: "0 10px 24px rgba(200, 16, 46, 0.25)",
                  }}
                >
                  Book a free consultation{" "}
                  <span className="sv-arrow" aria-hidden="true">
                    →
                  </span>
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
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          data-pointer=""
          aria-labelledby="name-title"
          style={{ position: "relative", overflow: "hidden", background: "#041846", color: "#f5efe6" }}
        >
          <Image
            src="/brand/mark-cream.svg"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-160px",
              bottom: "-200px",
              width: "600px",
              height: "auto",
              opacity: "0.05",
            }}
            width={518}
            height={524}
            unoptimized
          />
          <div
            style={{
              position: "relative",
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(56px, 8vw, 112px) 24px",
              display: "flex",
              flexDirection: "column",
              gap: "48px",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 64px" }}>
              <div
                className="sv-reveal"
                style={{ flex: "3 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}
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
                  About us · Our name
                </p>
                <h2
                  id="name-title"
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
                  Meet Shasvada. Our name is our promise.
                </h2>
                <p style={{ margin: "0", fontSize: "18px", lineHeight: "29px", color: "#f5efe6" }}>
                  Shasvada Infotech is an AI, software and marketing company from Bhaktapur, Nepal. We help businesses
                  use AI the right way, build the websites and apps they run on, and grow them with SEO, social media
                  and ads.
                </p>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#b7bfd6" }}>
                  We have launched 10 websites and platforms and run social media for 5 brands across Nepal, Australia
                  and America, including a single carousel that passed 200,000 views. Our name joins two Sanskrit words,
                  and our logo draws it in one unbroken line: a crown for skill, an endless knot for what lasts.
                </p>
              </div>
              <div
                className="sv-deco sv-par-tilt"
                aria-hidden="true"
                style={{
                  flex: "2 1 320px",
                  minWidth: "0",
                  height: "340px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  perspective: "900px",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "170px",
                    height: "170px",
                    transformStyle: "preserve-3d",
                    animation: "sv-cube 16s linear infinite",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      borderRadius: "20px",
                      border: "2px solid rgba(217, 180, 95, 0.8)",
                      background: "rgba(47, 95, 167, 0.35)",
                      transform: "translateZ(85px)",
                    }}
                  >
                    <Image
                      src="/brand/mark-cream.svg"
                      alt=""
                      style={{ width: "110px", height: "auto" }}
                      width={518}
                      height={524}
                      unoptimized
                    />
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      borderRadius: "20px",
                      border: "2px solid rgba(217, 180, 95, 0.8)",
                      background: "rgba(200, 16, 46, 0.35)",
                      transform: "rotateY(180deg) translateZ(85px)",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "46px",
                      fontWeight: "700",
                      color: "#f5efe6",
                    }}
                  >
                    AI
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      borderRadius: "20px",
                      border: "2px solid rgba(217, 180, 95, 0.8)",
                      background: "rgba(143, 176, 227, 0.3)",
                      transform: "rotateY(90deg) translateZ(85px)",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "40px",
                      fontWeight: "700",
                      color: "#f5efe6",
                    }}
                  >
                    &lt;/&gt;
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      borderRadius: "20px",
                      border: "2px solid rgba(217, 180, 95, 0.8)",
                      background: "rgba(217, 180, 95, 0.3)",
                      transform: "rotateY(-90deg) translateZ(85px)",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "40px",
                      fontWeight: "700",
                      color: "#f5efe6",
                    }}
                  >
                    SEO
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      borderRadius: "20px",
                      border: "2px solid rgba(217, 180, 95, 0.8)",
                      background: "rgba(47, 95, 167, 0.35)",
                      transform: "rotateX(90deg) translateZ(85px)",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "40px",
                      fontWeight: "700",
                      color: "#f5efe6",
                    }}
                  >
                    {"{"} {"}"}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      inset: "0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxSizing: "border-box",
                      borderRadius: "20px",
                      border: "2px solid rgba(217, 180, 95, 0.8)",
                      background: "rgba(200, 16, 46, 0.35)",
                      transform: "rotateX(-90deg) translateZ(85px)",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "40px",
                      fontWeight: "700",
                      color: "#f5efe6",
                    }}
                  >
                    Ads
                  </span>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              <div
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "32px",
                  borderRadius: "20px",
                  border: "1px solid #1f3a75",
                  background: "#0b2258",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <p
                  lang="ne"
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-tiro), 'Noto Serif Devanagari', serif",
                    fontSize: "44px",
                    lineHeight: "60px",
                    color: "#d9b45f",
                  }}
                >
                  शास्व
                </p>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "22px",
                    lineHeight: "30px",
                    fontWeight: "600",
                    color: "#f5efe6",
                  }}
                >
                  Shasva = eternal.
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#b7bfd6" }}>Things that last.</p>
              </div>
              <div
                className="sv-reveal sv-s1 sv-mtilt"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "32px",
                  borderRadius: "20px",
                  border: "1px solid #1f3a75",
                  background: "#0b2258",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <p
                  lang="ne"
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-tiro), 'Noto Serif Devanagari', serif",
                    fontSize: "44px",
                    lineHeight: "60px",
                    color: "#d9b45f",
                  }}
                >
                  दक्ष
                </p>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "22px",
                    lineHeight: "30px",
                    fontWeight: "600",
                    color: "#f5efe6",
                  }}
                >
                  Daksha = skill.
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#b7bfd6" }}>
                  Competence, and the confidence that comes with it.
                </p>
              </div>
              <div
                className="sv-reveal sv-s2 sv-mtilt"
                style={{
                  flex: "1 1 300px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "32px",
                  borderRadius: "20px",
                  border: "1px solid #1f3a75",
                  background: "#0b2258",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <p
                  lang="ne"
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-tiro), 'Noto Serif Devanagari', serif",
                    fontSize: "44px",
                    lineHeight: "60px",
                    color: "#d9b45f",
                  }}
                >
                  शास्वद
                </p>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "22px",
                    lineHeight: "30px",
                    fontWeight: "600",
                    color: "#f5efe6",
                  }}
                >
                  Shasvada = eternal competence.
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#b7bfd6" }}>
                  Skilled work, built to last.
                </p>
              </div>
            </div>
            <ul
              className="sv-reveal"
              style={{
                listStyle: "none",
                margin: "0",
                padding: "0",
                display: "flex",
                flexWrap: "wrap",
                gap: "16px 32px",
              }}
            >
              <li
                style={{
                  flex: "1 1 280px",
                  minWidth: "0",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  fontSize: "16px",
                  lineHeight: "26px",
                  color: "#f5efe6",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8fb0e3"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flex: "none", marginTop: "1px" }}
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                </svg>
                <span>Direct access to the people doing the work.</span>
              </li>
              <li
                style={{
                  flex: "1 1 280px",
                  minWidth: "0",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  fontSize: "16px",
                  lineHeight: "26px",
                  color: "#f5efe6",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8fb0e3"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flex: "none", marginTop: "1px" }}
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                </svg>
                <span>Clear timelines and prices before we start.</span>
              </li>
              <li
                style={{
                  flex: "1 1 280px",
                  minWidth: "0",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  fontSize: "16px",
                  lineHeight: "26px",
                  color: "#f5efe6",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8fb0e3"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ flex: "none", marginTop: "1px" }}
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                </svg>
                <span>Support after launch, not a goodbye.</span>
              </li>
            </ul>
          </div>
        </section>

        <section
          id="process"
          data-pointer=""
          aria-labelledby="process-title"
          className="sv-bgshift"
          style={{ "--to": "#ebe3d6", position: "relative", overflow: "hidden", backgroundColor: "#ebe3d6" }}
        >
          <span
            className="sv-deco sv-float sv-par"
            aria-hidden="true"
            style={{
              "--depth": "22px",
              "--d": "9s",
              "--r": "10deg",
              position: "absolute",
              right: "5%",
              top: "80px",
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "#fbf8f2",
              boxShadow: "0 14px 30px rgba(4, 24, 70, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-montserrat), sans-serif",
              fontSize: "18px",
              fontWeight: "700",
              color: "#2f5fa7",
            }}
          >
            {"{"} {"}"}
          </span>
          <div
            style={{
              position: "relative",
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(56px, 8vw, 112px) 24px",
              display: "flex",
              flexDirection: "column",
              gap: "48px",
            }}
          >
            <div
              className="sv-reveal"
              style={{ maxWidth: "760px", display: "flex", flexDirection: "column", gap: "12px" }}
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
                  color: "#2f5fa7",
                }}
              >
                Our process
              </p>
              <h2
                id="process-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(32px, 3.4vw, 48px)",
                  lineHeight: "1.12",
                  fontWeight: "600",
                  letterSpacing: "-0.01em",
                }}
              >
                From first call to launch in 4 clear steps.
              </h2>
            </div>
            <div style={{ position: "relative" }}>
              <span
                className="sv-deco"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "28px",
                  right: "28px",
                  top: "28px",
                  borderTop: "2px dashed #8a8270",
                }}
              ></span>
              <ol
                style={{
                  position: "relative",
                  listStyle: "none",
                  margin: "0",
                  padding: "0",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "32px 24px",
                }}
              >
                <li
                  className="sv-reveal"
                  style={{ flex: "1 1 220px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}
                >
                  <span
                    style={{
                      width: "56px",
                      height: "56px",
                      boxSizing: "border-box",
                      borderRadius: "999px",
                      border: "4px solid #ebe3d6",
                      background: "#c8102e",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "20px",
                      fontWeight: "700",
                      color: "#ffffff",
                    }}
                  >
                    1
                  </span>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    Discover
                  </h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                    We learn your business, your customers and your goals.
                  </p>
                </li>
                <li
                  className="sv-reveal sv-s1"
                  style={{ flex: "1 1 220px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}
                >
                  <span
                    style={{
                      width: "56px",
                      height: "56px",
                      boxSizing: "border-box",
                      borderRadius: "999px",
                      border: "4px solid #ebe3d6",
                      background: "#d9b45f",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "20px",
                      fontWeight: "700",
                      color: "#041846",
                    }}
                  >
                    2
                  </span>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    Design
                  </h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                    You see and approve every page before we write code.
                  </p>
                </li>
                <li
                  className="sv-reveal sv-s2"
                  style={{ flex: "1 1 220px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}
                >
                  <span
                    style={{
                      width: "56px",
                      height: "56px",
                      boxSizing: "border-box",
                      borderRadius: "999px",
                      border: "4px solid #ebe3d6",
                      background: "#2f5fa7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "20px",
                      fontWeight: "700",
                      color: "#ffffff",
                    }}
                  >
                    3
                  </span>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    Build
                  </h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                    A fast, mobile-first site, with demos along the way.
                  </p>
                </li>
                <li
                  className="sv-reveal sv-s3"
                  style={{ flex: "1 1 220px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}
                >
                  <span
                    style={{
                      width: "56px",
                      height: "56px",
                      boxSizing: "border-box",
                      borderRadius: "999px",
                      border: "4px solid #ebe3d6",
                      background: "#041846",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "20px",
                      fontWeight: "700",
                      color: "#f5efe6",
                    }}
                  >
                    4
                  </span>
                  <h3
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "22px",
                      lineHeight: "30px",
                      fontWeight: "600",
                    }}
                  >
                    Launch and grow
                  </h3>
                  <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
                    Google setup, training and support after launch.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="work-title" style={{ background: "#f5efe6" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "clamp(56px, 8vw, 112px) 24px",
              display: "flex",
              flexDirection: "column",
              gap: "40px",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "16px 24px",
              }}
            >
              <div
                style={{
                  flex: "1 1 520px",
                  minWidth: "0",
                  maxWidth: "760px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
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
                  Recent work
                </p>
                <h2
                  id="work-title"
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "clamp(32px, 3.4vw, 48px)",
                    lineHeight: "1.12",
                    fontWeight: "600",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Work we&apos;re proud of.
                </h2>
              </div>
              <Link
                href="/work"
                className="sv-btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  minHeight: "48px",
                  padding: "0 20px",
                  borderRadius: "12px",
                  background: "#041846",
                  fontSize: "15px",
                  lineHeight: "20px",
                  fontWeight: "600",
                  color: "#f5efe6",
                  textDecoration: "none",
                }}
              >
                See all 10 case studies{" "}
                <span className="sv-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
            <article
              className="sv-reveal sv-mtilt"
              style={{
                position: "relative",
                overflow: "hidden",
                boxSizing: "border-box",
                padding: "clamp(24px, 4vw, 44px)",
                borderRadius: "24px",
                background: "#041846",
                color: "#f5efe6",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "28px 48px",
              }}
            >
              <Image
                src="/brand/mark-cream.svg"
                alt=""
                aria-hidden="true"
                style={{
                  position: "absolute",
                  right: "-80px",
                  bottom: "-120px",
                  width: "420px",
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
                  flex: "3 1 460px",
                  minWidth: "0",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "14px",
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
                  Featured · Community platform · Australia
                </p>
                <h3
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "clamp(26px, 2.6vw, 36px)",
                    lineHeight: "1.15",
                    fontWeight: "600",
                    color: "#f5efe6",
                  }}
                >
                  What&apos;s Happening Australia
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#b7bfd6" }}>
                  Nepali events, concerts and businesses across Australia in one place, with real-time bookings, Stripe
                  ticketing and QR check-in. We also run its Facebook and Instagram.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "4px" }}>
                  <Link
                    href="/work/whats-happening-australia"
                    className="sv-btn"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      minHeight: "50px",
                      padding: "0 20px",
                      borderRadius: "12px",
                      background: "#f0566a",
                      fontSize: "15px",
                      lineHeight: "20px",
                      fontWeight: "700",
                      color: "#041846",
                      textDecoration: "none",
                    }}
                  >
                    Read the case study{" "}
                    <span className="sv-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <a
                    href="https://whaustralia.com/"
                    target="_blank"
                    rel="noopener"
                    className="sv-btn"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "50px",
                      padding: "0 20px",
                      borderRadius: "12px",
                      background: "#0b2258",
                      border: "1px solid #1f3a75",
                      fontSize: "15px",
                      lineHeight: "20px",
                      fontWeight: "600",
                      color: "#f5efe6",
                      textDecoration: "none",
                    }}
                  >
                    Visit site ↗
                  </a>
                </div>
              </div>
              <dl
                style={{
                  position: "relative",
                  flex: "2 1 280px",
                  minWidth: "0",
                  margin: "0",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "20px",
                }}
              >
                <div
                  style={{
                    flex: "1 1 120px",
                    display: "flex",
                    flexDirection: "column-reverse",
                    gap: "4px",
                    paddingLeft: "14px",
                    borderLeft: "3px solid #d9b45f",
                  }}
                >
                  <dt style={{ fontSize: "14px", lineHeight: "20px", color: "#b7bfd6" }}>views on one carousel</dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "32px",
                      lineHeight: "38px",
                      fontWeight: "600",
                    }}
                  >
                    200.2K
                  </dd>
                </div>
                <div
                  style={{
                    flex: "1 1 120px",
                    display: "flex",
                    flexDirection: "column-reverse",
                    gap: "4px",
                    paddingLeft: "14px",
                    borderLeft: "3px solid #8fb0e3",
                  }}
                >
                  <dt style={{ fontSize: "14px", lineHeight: "20px", color: "#b7bfd6" }}>ticket check-in</dt>
                  <dd
                    style={{
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "32px",
                      lineHeight: "38px",
                      fontWeight: "600",
                    }}
                  >
                    QR
                  </dd>
                </div>
              </dl>
            </article>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              <Link
                href="/work"
                className="sv-reveal sv-mtilt"
                style={{
                  flex: "1 1 250px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  background: "#fbf8f2",
                  textDecoration: "none",
                  color: "#041846",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 8px 24px rgba(4, 24, 70, 0.06)",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "120px",
                    boxSizing: "border-box",
                    padding: "20px",
                    background: "rgba(201, 161, 74, 0.2)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "600",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#4a5068",
                    }}
                  >
                    E-commerce
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "17px",
                      lineHeight: "24px",
                      fontWeight: "600",
                      overflowWrap: "anywhere",
                    }}
                  >
                    nationalhomedecor.com.np
                  </span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px" }}>
                  <strong
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "18px",
                      lineHeight: "26px",
                      fontWeight: "600",
                    }}
                  >
                    Maa Kali Hardware
                  </strong>
                  <span style={{ fontSize: "14px", lineHeight: "22px", color: "#4a5068" }}>
                    12,000+ products online with eSewa payments.
                  </span>
                </span>
              </Link>
              <Link
                href="/work"
                className="sv-reveal sv-s1 sv-mtilt"
                style={{
                  flex: "1 1 250px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  background: "#fbf8f2",
                  textDecoration: "none",
                  color: "#041846",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 8px 24px rgba(4, 24, 70, 0.06)",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "120px",
                    boxSizing: "border-box",
                    padding: "20px",
                    background: "rgba(47, 95, 167, 0.12)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "600",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#2f5fa7",
                    }}
                  >
                    Website + Facebook
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "17px",
                      lineHeight: "24px",
                      fontWeight: "600",
                      overflowWrap: "anywhere",
                    }}
                  >
                    skippyeducation.com
                  </span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px" }}>
                  <strong
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "18px",
                      lineHeight: "26px",
                      fontWeight: "600",
                    }}
                  >
                    Skippy Education
                  </strong>
                  <span style={{ fontSize: "14px", lineHeight: "22px", color: "#4a5068" }}>
                    Study and visa consultancy in Canberra.
                  </span>
                </span>
              </Link>
              <Link
                href="/work"
                className="sv-reveal sv-s2 sv-mtilt"
                style={{
                  flex: "1 1 250px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  background: "#fbf8f2",
                  textDecoration: "none",
                  color: "#041846",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 8px 24px rgba(4, 24, 70, 0.06)",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "120px",
                    boxSizing: "border-box",
                    padding: "20px",
                    background: "rgba(4, 24, 70, 0.08)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "600",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#041846",
                    }}
                  >
                    Web platform
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "17px",
                      lineHeight: "24px",
                      fontWeight: "600",
                      overflowWrap: "anywhere",
                    }}
                  >
                    didveri.com
                  </span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px" }}>
                  <strong
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "18px",
                      lineHeight: "26px",
                      fontWeight: "600",
                    }}
                  >
                    DIDVERI
                  </strong>
                  <span style={{ fontSize: "14px", lineHeight: "22px", color: "#4a5068" }}>
                    ID checks by live video for compliance teams.
                  </span>
                </span>
              </Link>
              <Link
                href="/work"
                className="sv-reveal sv-s3 sv-mtilt"
                style={{
                  flex: "1 1 250px",
                  minWidth: "0",
                  overflow: "hidden",
                  borderRadius: "20px",
                  background: "#fbf8f2",
                  textDecoration: "none",
                  color: "#041846",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 8px 24px rgba(4, 24, 70, 0.06)",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "120px",
                    boxSizing: "border-box",
                    padding: "20px",
                    background: "rgba(200, 16, 46, 0.1)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontWeight: "600",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#c8102e",
                    }}
                  >
                    Website
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "17px",
                      lineHeight: "24px",
                      fontWeight: "600",
                      overflowWrap: "anywhere",
                    }}
                  >
                    365migrationhub.com.au
                  </span>
                </span>
                <span style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px" }}>
                  <strong
                    style={{
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "18px",
                      lineHeight: "26px",
                      fontWeight: "600",
                    }}
                  >
                    365 Migration Hub
                  </strong>
                  <span style={{ fontSize: "14px", lineHeight: "22px", color: "#4a5068" }}>
                    Registered migration agency in Sydney.
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="cta-title" data-pointer="" style={{ background: "#f5efe6" }}>
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "0 24px clamp(56px, 8vw, 112px)",
            }}
          >
            <div
              className="sv-reveal"
              style={{
                position: "relative",
                overflow: "hidden",
                boxSizing: "border-box",
                padding: "clamp(36px, 6vw, 80px)",
                borderRadius: "28px",
                background: "#041846",
                color: "#f5efe6",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "32px",
              }}
            >
              <span
                className="sv-deco sv-float sv-par"
                aria-hidden="true"
                style={{
                  "--depth": "-14px",
                  "--d": "8s",
                  "--r": "-10deg",
                  position: "absolute",
                  right: "6%",
                  top: "24px",
                  width: "54px",
                  height: "54px",
                  borderRadius: "16px",
                  background: "#0b2258",
                  border: "1px solid #1f3a75",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "17px",
                  fontWeight: "700",
                  color: "#d9b45f",
                }}
              >
                &lt;/&gt;
              </span>
              <span
                className="sv-deco sv-float sv-par"
                aria-hidden="true"
                style={{
                  "--depth": "34px",
                  "--d": "10s",
                  "--delay": "-4s",
                  "--r": "8deg",
                  position: "absolute",
                  right: "30%",
                  bottom: "20px",
                  width: "48px",
                  height: "48px",
                  borderRadius: "14px",
                  background: "#0b2258",
                  border: "1px solid #1f3a75",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "15px",
                  fontWeight: "700",
                  color: "#8fb0e3",
                }}
              >
                AI
              </span>
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-60px",
                  top: "-60px",
                  width: "200px",
                  height: "200px",
                  boxSizing: "border-box",
                  borderRadius: "50%",
                  border: "24px solid rgba(217, 180, 95, 0.12)",
                }}
              ></span>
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
                  Let&apos;s talk
                </p>
                <h2
                  id="cta-title"
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "clamp(32px, 3.6vw, 52px)",
                    lineHeight: "1.1",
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
                <a
                  href="#book"
                  className="sv-btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    boxSizing: "border-box",
                    minHeight: "56px",
                    padding: "0 26px",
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
                  Book a free consultation{" "}
                  <span className="sv-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a
                  href={site.whatsapp.link()}
                  target="_blank"
                  rel="noopener"
                  className="sv-btn"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    boxSizing: "border-box",
                    minHeight: "56px",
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
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 20l1.3-3.9A8 8 0 1 1 8.2 19z"></path>
                    <path d="M9.2 8.6c.2 2.6 2.2 4.8 4.9 5.4l1-1.2 1.6.8-.3 1.5c-3.8.3-7.4-3.2-7.2-7l1.5-.4.8 1.6z"></path>
                  </svg>
                  WhatsApp us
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
