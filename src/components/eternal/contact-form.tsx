"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { formServices } from "@/lib/landing";
import { site } from "@/lib/site";
import { ArrowRight } from "./icons";

type Errors = { name?: boolean; contact?: boolean; msg?: boolean };
type Status = { kind: "ok" | "warn"; text: string } | null;

const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);
const digits = (v: string) => (v.match(/\d/g) || []).length;

function check(name: string, contact: string, msg: string): Errors {
  return {
    name: !name.trim(),
    contact: !(isEmail(contact.trim()) || digits(contact) >= 7),
    msg: !msg.trim(),
  };
}

/**
 * "Send us a message". Posts to /api/contact, which saves the message and
 * emails the team; WhatsApp is offered as a second way to send it.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [biz, setBiz] = useState("");
  const [msg, setMsg] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [tried, setTried] = useState(false);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const errs: Errors = tried ? check(name, contact, msg) : {};
  const hasErrors = !!(errs.name || errs.contact || errs.msg);
  const firstName = name.trim().split(/\s+/)[0] || "";
  const shown: Status = hasErrors
    ? { kind: "warn", text: "A few details are missing. Check the fields marked above." }
    : status;

  const labels = picked.map((k) => formServices.find((s) => s.key === k)?.label ?? k);
  const waText = [
    `Hi Shasvada, I'm ${name.trim() || "[name]"}${biz.trim() ? ` from ${biz.trim()}` : ""}.`,
    labels.length ? `I'm interested in: ${labels.join(", ")}.` : "",
    "",
    msg.trim() || "[project details]",
    "",
    `You can reach me at: ${contact.trim() || "[email or WhatsApp]"}`,
  ]
    .filter((l, i) => l !== "" || i === 2 || i === 4)
    .join("\n");

  const validate = () => {
    setTried(true);
    const e = check(name, contact, msg);
    return !(e.name || e.contact || e.msg);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    if (!validate()) return;
    const form = e.currentTarget;
    const c = contact.trim();
    setPending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          business: biz.trim(),
          email: isEmail(c) ? c : "",
          phone: isEmail(c) ? "" : c,
          services: picked,
          message: msg.trim(),
          website: String(new FormData(form).get("website") ?? ""),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "We couldn't send your message. Please try WhatsApp instead.");
      setStatus({
        kind: "ok",
        text: `Thanks${firstName ? `, ${firstName}` : ""}. Your message is with us, and we'll reply on WhatsApp or by email, usually within one working day.`,
      });
      setName("");
      setContact("");
      setBiz("");
      setMsg("");
      setPicked([]);
      setTried(false);
    } catch (err) {
      setStatus({ kind: "warn", text: err instanceof Error ? err.message : "Something went wrong. Please try WhatsApp." });
    } finally {
      setPending(false);
    }
  }

  const toggle = (key: string) => setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));

  return (
    <form
      id="contact-form"
      className="sv-form sv-fade"
      style={{ "--i": 4 } as React.CSSProperties}
      onSubmit={onSubmit}
      noValidate
    >
      <div className="sv-form-head">
        <h3>Send us a message</h3>
        <p className="sv-label">FIELDS MARKED * ARE REQUIRED</p>
      </div>
      <div className="sv-fields">
        <label className="sv-field">
          <span>YOUR NAME *</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errs.name ? "true" : "false"}
            placeholder="Full name"
          />
          {errs.name ? (
            <span role="alert" className="sv-err">
              Enter your name.
            </span>
          ) : null}
        </label>
        <label className="sv-field">
          <span>EMAIL OR WHATSAPP *</span>
          <input
            type="text"
            name="contact"
            autoComplete="email"
            inputMode="email"
            maxLength={200}
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            aria-invalid={errs.contact ? "true" : "false"}
            placeholder="you@company.com or 98XXXXXXXX"
          />
          {errs.contact ? (
            <span role="alert" className="sv-err">
              Enter an email address or WhatsApp number we can reply to.
            </span>
          ) : null}
        </label>
        <label className="sv-field">
          <span>BUSINESS</span>
          <input
            type="text"
            name="business"
            autoComplete="organization"
            maxLength={160}
            value={biz}
            onChange={(e) => setBiz(e.target.value)}
            placeholder="Business or website (optional)"
          />
        </label>
      </div>
      <fieldset>
        <legend>WHAT DO YOU NEED?</legend>
        <div className="sv-chipset">
          {formServices.map((s) => (
            <button
              key={s.key}
              type="button"
              className="sv-chip"
              aria-pressed={picked.includes(s.key)}
              onClick={() => toggle(s.key)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="sv-field" style={{ marginTop: "32px" }}>
        <span>YOUR PROJECT *</span>
        <textarea
          name="message"
          rows={4}
          maxLength={4000}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          aria-invalid={errs.msg ? "true" : "false"}
          placeholder="What are you building, and what do you need help with?"
        />
        {errs.msg ? (
          <span role="alert" className="sv-err">
            Tell us a little about the project.
          </span>
        ) : null}
      </label>
      <div aria-hidden="true" className="sv-hp">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="sv-form-note">
        By sending this, you agree that we can use these details to reply to you. Read our{" "}
        <Link href="/privacy">privacy page</Link>.
      </p>
      <div className="sv-form-actions">
        <button type="submit" className="sv-btn" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
          <ArrowRight />
        </button>
        <a
          href={site.whatsapp.link(waText)}
          target="_blank"
          rel="noopener"
          className="sv-link"
          onClick={(e) => {
            if (!validate()) {
              e.preventDefault();
              return;
            }
            setStatus({
              kind: "ok",
              text: `Thanks${firstName ? `, ${firstName}` : ""}. WhatsApp is opening with your message ready. Tap send there and we'll reply as soon as we can.`,
            });
          }}
        >
          Send on WhatsApp instead
        </a>
      </div>
      {shown ? (
        <p role="status" className={`sv-status${shown.kind === "warn" ? " is-warn" : ""}`}>
          {shown.text}
        </p>
      ) : null}
    </form>
  );
}
