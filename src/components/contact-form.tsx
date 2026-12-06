"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Status = { sent: boolean; pending: boolean; error: string };

/** Contact form: posts to /api/contact, which stores the message in Supabase and emails it via Resend. */
export function ContactForm() {
  const [{ sent, pending, error }, setStatus] = useState<Status>({ sent: false, pending: false, error: "" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      business: String(data.get("business") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      services: data.getAll("need").map(String),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
    };
    if (!payload.name.trim()) return setStatus({ sent: false, pending: false, error: "Please add your name." });
    if (payload.phone.replace(/\D/g, "").length < 7) {
      return setStatus({ sent: false, pending: false, error: "Please add a phone or WhatsApp number we can reach." });
    }
    setStatus({ sent: false, pending: true, error: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "We couldn't send your message. Please try again, or message us on WhatsApp.");
      }
      form.reset();
      setStatus({ sent: true, pending: false, error: "" });
    } catch (err) {
      setStatus({ sent: false, pending: false, error: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  function reset() {
    setStatus({ sent: false, pending: false, error: "" });
  }

  return (
    <>
      {!sent ? (
        <>
          <form
            onSubmit={onSubmit}
            aria-labelledby="form-title"
            style={{ margin: "0", display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h2
                id="form-title"
                style={{
                  margin: "0",
                  fontFamily: "var(--font-montserrat), sans-serif",
                  fontSize: "28px",
                  lineHeight: "36px",
                  fontWeight: "600",
                }}
              >
                Tell us about your project
              </h2>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
                Fields marked * are required.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              <div style={{ flex: "1 1 240px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor="f-name" style={{ fontSize: "14px", lineHeight: "20px", fontWeight: "500" }}>
                  Your name *
                </label>
                <input
                  id="f-name"
                  name="name"
                  type="text"
                  maxLength={120}
                  autoComplete="name"
                  required
                  style={{
                    boxSizing: "border-box",
                    width: "100%",
                    minHeight: "48px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#041846",
                  }}
                />
              </div>
              <div style={{ flex: "1 1 240px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor="f-business" style={{ fontSize: "14px", lineHeight: "20px", fontWeight: "500" }}>
                  Business name
                </label>
                <input
                  id="f-business"
                  name="business"
                  type="text"
                  maxLength={160}
                  autoComplete="organization"
                  style={{
                    boxSizing: "border-box",
                    width: "100%",
                    minHeight: "48px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#041846",
                  }}
                />
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              <div style={{ flex: "1 1 240px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor="f-phone" style={{ fontSize: "14px", lineHeight: "20px", fontWeight: "500" }}>
                  Phone / WhatsApp *
                </label>
                <input
                  id="f-phone"
                  name="phone"
                  type="tel"
                  maxLength={40}
                  autoComplete="tel"
                  required
                  style={{
                    boxSizing: "border-box",
                    width: "100%",
                    minHeight: "48px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#041846",
                  }}
                />
              </div>
              <div style={{ flex: "1 1 240px", minWidth: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor="f-email" style={{ fontSize: "14px", lineHeight: "20px", fontWeight: "500" }}>
                  Email
                </label>
                <input
                  id="f-email"
                  name="email"
                  type="email"
                  maxLength={200}
                  autoComplete="email"
                  style={{
                    boxSizing: "border-box",
                    width: "100%",
                    minHeight: "48px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "16px",
                    lineHeight: "24px",
                    color: "#041846",
                  }}
                />
              </div>
            </div>
            <fieldset
              style={{
                margin: "0",
                padding: "0",
                border: "0",
                minWidth: "0",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <legend
                style={{ padding: "0", marginBottom: "10px", fontSize: "14px", lineHeight: "20px", fontWeight: "500" }}
              >
                What do you need?
              </legend>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxSizing: "border-box",
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "20px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    name="need"
                    value="ai"
                    style={{ width: "18px", height: "18px", margin: "0", accentColor: "#c8102e" }}
                  />
                  AI for my business
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxSizing: "border-box",
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "20px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    name="need"
                    value="ai-training"
                    style={{ width: "18px", height: "18px", margin: "0", accentColor: "#c8102e" }}
                  />
                  AI training
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxSizing: "border-box",
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "20px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    name="need"
                    value="website"
                    style={{ width: "18px", height: "18px", margin: "0", accentColor: "#c8102e" }}
                  />
                  Website
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxSizing: "border-box",
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "20px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    name="need"
                    value="app"
                    style={{ width: "18px", height: "18px", margin: "0", accentColor: "#c8102e" }}
                  />
                  App or software
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxSizing: "border-box",
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "20px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    name="need"
                    value="branding"
                    style={{ width: "18px", height: "18px", margin: "0", accentColor: "#c8102e" }}
                  />
                  Branding
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxSizing: "border-box",
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "20px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    name="need"
                    value="seo"
                    style={{ width: "18px", height: "18px", margin: "0", accentColor: "#c8102e" }}
                  />
                  SEO &amp; Google Maps
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxSizing: "border-box",
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "20px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    name="need"
                    value="social"
                    style={{ width: "18px", height: "18px", margin: "0", accentColor: "#c8102e" }}
                  />
                  Social media &amp; ads
                </label>
                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    boxSizing: "border-box",
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "8px",
                    border: "1px solid #8a8270",
                    background: "#f5efe6",
                    fontSize: "15px",
                    lineHeight: "20px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    name="need"
                    value="unsure"
                    style={{ width: "18px", height: "18px", margin: "0", accentColor: "#c8102e" }}
                  />
                  Not sure yet
                </label>
              </div>
            </fieldset>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label htmlFor="f-message" style={{ fontSize: "14px", lineHeight: "20px", fontWeight: "500" }}>
                Tell us a little more
              </label>
              <textarea
                id="f-message"
                name="message"
                rows={5}
                maxLength={4000}
                style={{
                  boxSizing: "border-box",
                  width: "100%",
                  minHeight: "140px",
                  padding: "12px 14px",
                  borderRadius: "8px",
                  border: "1px solid #8a8270",
                  background: "#f5efe6",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "16px",
                  lineHeight: "24px",
                  color: "#041846",
                  resize: "vertical",
                }}
              ></textarea>
            </div>
            <div
              aria-hidden="true"
              style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }}
            >
              <label>
                Leave this empty
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {error ? (
              <p
                role="alert"
                style={{ margin: "0", fontSize: "15px", lineHeight: "22px", fontWeight: "500", color: "#c8102e" }}
              >
                {error}
              </p>
            ) : null}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 20px" }}>
              <button
                type="submit"
                disabled={pending}
                aria-disabled={pending}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                  minHeight: "52px",
                  padding: "0 28px",
                  border: "0",
                  borderRadius: "8px",
                  background: "#c8102e",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "16px",
                  lineHeight: "20px",
                  fontWeight: "600",
                  color: "#ffffff",
                  cursor: pending ? "wait" : "pointer",
                  opacity: pending ? 0.75 : 1,
                }}
              >
                {pending ? "Sending…" : "Send message"}
              </button>
              <p style={{ margin: "0", fontSize: "14px", lineHeight: "22px", color: "#4a5068" }}>
                Or message us on WhatsApp:{" "}
                <a href={site.whatsapp.link()} style={{ fontWeight: "600" }}>
                  {site.whatsapp.display}
                </a>
              </p>
            </div>
          </form>
        </>
      ) : null}
      {sent ? (
        <>
          <div
            role="status"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "16px",
              padding: "24px 0",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "#041846",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                aria-hidden="true"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d9b45f"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12.5l4.5 4.5L19 7.5"></path>
              </svg>
            </div>
            <h2
              style={{
                margin: "0",
                fontFamily: "var(--font-montserrat), sans-serif",
                fontSize: "28px",
                lineHeight: "36px",
                fontWeight: "600",
              }}
            >
              Thank you. Message received.
            </h2>
            <p style={{ margin: "0", maxWidth: "520px", fontSize: "16px", lineHeight: "26px", color: "#4a5068" }}>
              We&apos;ll reply on WhatsApp to book your free 30-minute consultation. In a hurry? Message us directly on{" "}
              {site.whatsapp.display}.
            </p>
            <button
              type="button"
              onClick={reset}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                padding: "0",
                border: "0",
                background: "transparent",
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "16px",
                lineHeight: "24px",
                fontWeight: "600",
                color: "#2f5fa7",
                cursor: "pointer",
              }}
            >
              Send another message
            </button>
          </div>
        </>
      ) : null}
    </>
  );
}
