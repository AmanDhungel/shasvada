import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Shasvada Infotech in Bhaktapur, Nepal. Book a free 30-minute consultation, send us a message or chat on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div style={{ background: "#f5efe6", color: "#041846", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <SiteNav current="contact" />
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
              padding: "clamp(48px, 7vw, 96px) 24px clamp(56px, 8vw, 112px)",
              display: "flex",
              flexDirection: "column",
              gap: "48px",
            }}
          >
            <div
              className="sv-rise"
              style={{ maxWidth: "760px", display: "flex", flexDirection: "column", gap: "20px" }}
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
                Contact
              </p>
              <h1
                id="page-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "clamp(40px, 5vw, 64px)",
                  lineHeight: "1.08",
                  fontWeight: "600",
                  letterSpacing: "-0.01em",
                }}
              >
                Let&apos;s build something that{" "}
                <span style={{ boxShadow: "inset 0 -0.24em 0 rgba(201, 161, 74, 0.55)" }}>lasts.</span>
              </h1>
              <p style={{ margin: "0", fontSize: "18px", lineHeight: "28px", color: "#4a5068" }}>
                Book your free 30-minute consultation. No strings. Tell us a little about your business and we&apos;ll
                get back to you on WhatsApp.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "32px" }}>
              <div
                className="sv-rise"
                style={{
                  animationDelay: ".12s",
                  flex: "1 1 560px",
                  minWidth: "0",
                  boxSizing: "border-box",
                  padding: "clamp(24px, 3vw, 40px)",
                  borderRadius: "20px",
                  border: "1px solid #d9cfbf",
                  background: "#fbf8f2",
                }}
              >
                <ContactForm />
              </div>

              <aside
                className="sv-rise"
                aria-label="Other ways to reach us"
                style={{
                  animationDelay: ".24s",
                  flex: "1 1 340px",
                  minWidth: "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    overflow: "hidden",
                    boxSizing: "border-box",
                    padding: "28px",
                    borderRadius: "16px",
                    background: "#041846",
                    color: "#f5efe6",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "12px",
                  }}
                >
                  <Image
                    src="/brand/mark-cream.svg"
                    alt=""
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      right: "-50px",
                      top: "-40px",
                      width: "200px",
                      height: "auto",
                      opacity: "0.08",
                    }}
                    width={518}
                    height={524}
                    unoptimized
                  />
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
                    Fastest reply
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontFamily: "var(--font-montserrat), sans-serif",
                      fontSize: "32px",
                      lineHeight: "40px",
                      fontWeight: "600",
                    }}
                  >
                    {site.whatsapp.display}
                  </p>
                  <p
                    style={{
                      position: "relative",
                      margin: "0",
                      fontSize: "15px",
                      lineHeight: "24px",
                      color: "#b7bfd6",
                    }}
                  >
                    WhatsApp or call. Send a voice note, a photo of your shop, anything.
                  </p>
                  <a
                    href={site.whatsapp.link()}
                    style={{
                      position: "relative",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      boxSizing: "border-box",
                      minHeight: "48px",
                      padding: "0 20px",
                      borderRadius: "8px",
                      background: "#c8102e",
                      fontSize: "16px",
                      lineHeight: "20px",
                      fontWeight: "600",
                      color: "#ffffff",
                      textDecoration: "none",
                      boxShadow: "0 10px 24px rgba(200, 16, 46, 0.35)",
                    }}
                  >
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
                    >
                      <path d="M4 19.5l1.4-4A7.5 7.5 0 1 1 8.7 18.4z"></path>
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
                <div
                  style={{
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
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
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
                      style={{ flex: "none", marginTop: "2px" }}
                    >
                      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"></path>
                      <circle cx="12" cy="10" r="2.5"></circle>
                    </svg>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <h2
                        style={{
                          margin: "0",
                          fontFamily: "var(--font-montserrat), sans-serif",
                          fontSize: "18px",
                          lineHeight: "26px",
                          fontWeight: "600",
                        }}
                      >
                        Visit us
                      </h2>
                      <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                        Radhe Radhe, Bhaktapur, Nepal
                      </p>
                    </div>
                  </div>
                  <iframe
                    title="Map: Radhe Radhe, Bhaktapur"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    style={{
                      display: "block",
                      width: "100%",
                      aspectRatio: "16 / 9",
                      border: "0",
                      borderRadius: "12px",
                      background: "#ebe3d6",
                    }}
                  />
                </div>
                {site.email || site.officeHours ? (
                  <div
                    style={{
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
                    {site.email ? (
                      <>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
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
                            style={{ flex: "none", marginTop: "2px" }}
                          >
                            <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                            <path d="M3.5 6.5l8.5 6.5 8.5-6.5"></path>
                          </svg>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                            <h2
                              style={{
                                margin: "0",
                                fontFamily: "var(--font-montserrat), sans-serif",
                                fontSize: "18px",
                                lineHeight: "26px",
                                fontWeight: "600",
                              }}
                            >
                              Email
                            </h2>
                            <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                              <a href={`mailto:${site.email}`}>{site.email}</a>
                            </p>
                          </div>
                        </div>
                      </>
                    ) : null}
                    {site.officeHours ? (
                      <>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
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
                            style={{ flex: "none", marginTop: "2px" }}
                          >
                            <circle cx="12" cy="12" r="8.5"></circle>
                            <path d="M12 7.5V12l3 2"></path>
                          </svg>
                          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                            <h2
                              style={{
                                margin: "0",
                                fontFamily: "var(--font-montserrat), sans-serif",
                                fontSize: "18px",
                                lineHeight: "26px",
                                fontWeight: "600",
                              }}
                            >
                              Office hours
                            </h2>
                            <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                              {site.officeHours}
                            </p>
                          </div>
                        </div>
                      </>
                    ) : null}
                  </div>
                ) : null}
              </aside>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}
