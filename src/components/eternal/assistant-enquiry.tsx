"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "./icons";

export type Enquiry = { name: string; contact: string; message: string };
type Errors = { name?: boolean; contact?: boolean; message?: boolean };

const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);
const digits = (v: string) => (v.match(/\d/g) || []).length;

/**
 * The chat's "Send an enquiry" step. Nothing leaves the browser until the visitor
 * presses Send, and then only what these fields show. Posts to the same
 * /api/contact as the contact form, marked as coming from the chat.
 * The privacy page describes this step: change that page if this changes.
 */
export function AssistantEnquiry({
  value,
  onChange,
  onSent,
  onBack,
}: {
  value: Enquiry;
  onChange: (value: Enquiry) => void;
  onSent: () => void;
  onBack: () => void;
}) {
  const [errs, setErrs] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const failure = useRef<HTMLParagraphElement>(null);

  // Focus the heading, not a field, so a phone's keyboard doesn't cover the form.
  useEffect(() => heading.current?.focus(), []);
  // The form scrolls on small screens, so bring the message into view.
  useEffect(() => {
    if (failed) failure.current?.scrollIntoView({ block: "nearest" });
  }, [failed]);

  const set = (key: keyof Enquiry) => (e: { target: { value: string } }) =>
    onChange({ ...value, [key]: e.target.value });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const contact = value.contact.trim();
    const found: Errors = {
      name: !value.name.trim(),
      contact: !(isEmail(contact) || digits(contact) >= 7),
      message: !value.message.trim(),
    };
    setErrs(found);
    setFailed(null);
    if (found.name || found.contact || found.message) {
      const first = found.name ? "name" : found.contact ? "contact" : "message";
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value.name.trim(),
          email: isEmail(contact) ? contact : "",
          phone: isEmail(contact) ? "" : contact,
          message: value.message.trim(),
          source: "chat",
          website: String(new FormData(form).get("website") ?? ""),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error);
      onSent();
    } catch (err) {
      // fetch throws a TypeError with a browser-worded message when the visitor is offline.
      const text = err instanceof Error && !(err instanceof TypeError) ? err.message : "";
      setFailed(text || "We couldn't send your enquiry. Please try again, or message us on WhatsApp.");
      setPending(false);
    }
  }

  return (
    <form className="sv-chat-enquiry" onSubmit={onSubmit} noValidate>
      <h3 ref={heading} tabIndex={-1}>
        Send us your enquiry
      </h3>
      <p className="intro">
        This is what your enquiry will say, and you can change any of it. Nothing is sent until you press Send enquiry.
      </p>
      <label className="sv-field">
        <span>YOUR NAME *</span>
        <input
          type="text"
          name="name"
          autoComplete="name"
          maxLength={120}
          value={value.name}
          onChange={set("name")}
          aria-invalid={!!errs.name}
          placeholder="Full name"
        />
        {errs.name ? (
          <span role="alert" className="sv-err">
            Enter your name.
          </span>
        ) : null}
      </label>
      <label className="sv-field">
        <span>WHATSAPP NUMBER OR EMAIL *</span>
        <input
          type="text"
          name="contact"
          autoComplete="tel"
          maxLength={200}
          value={value.contact}
          onChange={set("contact")}
          aria-invalid={!!errs.contact}
          placeholder="Number with country code, or email"
        />
        {errs.contact ? (
          <span role="alert" className="sv-err">
            Enter a WhatsApp number or email address we can reply to.
          </span>
        ) : null}
      </label>
      <label className="sv-field">
        <span>YOUR ENQUIRY *</span>
        <textarea
          name="message"
          rows={3}
          maxLength={2000}
          value={value.message}
          onChange={set("message")}
          aria-invalid={!!errs.message}
          placeholder="What do you need help with?"
        />
        {errs.message ? (
          <span role="alert" className="sv-err">
            Tell us what you need help with.
          </span>
        ) : null}
      </label>
      <div aria-hidden="true" className="sv-hp">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="sv-form-note">
        By sending this, you agree that we can use these details to reply to you. Read our{" "}
        {/* A new tab, so what the visitor has typed isn't lost. */}
        <Link href="/privacy" target="_blank" rel="noopener">
          privacy page
        </Link>
        .
      </p>
      {failed ? (
        <p ref={failure} role="alert" className="sv-status is-warn">
          {failed}
        </p>
      ) : null}
      <div className="actions">
        <button type="submit" className="sv-btn" disabled={pending}>
          {pending ? "Sending…" : "Send enquiry"}
          <ArrowRight />
        </button>
        <button type="button" className="back" onClick={onBack} disabled={pending}>
          Back to chat
        </button>
      </div>
    </form>
  );
}
