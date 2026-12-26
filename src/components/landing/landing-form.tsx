"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "@/components/eternal/icons";
import type { LandingUi } from "@/lib/content/landing/types";

const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);
const digits = (v: string) => (v.match(/\d/g) || []).length;

/**
 * Short enquiry form for a page that is not in English. Posts to the same
 * /api/contact as the home page's form, and adds which page the message came from.
 */
export function LandingForm({ t, source, whatsapp }: { t: LandingUi["form"]; source: string; whatsapp: string }) {
  const [errs, setErrs] = useState<{ name?: boolean; contact?: boolean; message?: boolean }>({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const contact = value("contact");
    const found = {
      name: !value("name"),
      contact: !(isEmail(contact) || digits(contact) >= 7),
      message: !value("message"),
    };
    setErrs(found);
    setStatus(null);
    if (found.name || found.contact || found.message) return;
    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          business: value("business"),
          email: isEmail(contact) ? contact : "",
          phone: isEmail(contact) ? "" : contact,
          services: [],
          message: `${value("message")}\n\n(Sent from ${source})`,
          website: value("website"),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !json.ok) throw new Error("not sent");
      form.reset();
      setStatus({ ok: true, text: t.sent });
    } catch {
      setStatus({ ok: false, text: t.failed });
    } finally {
      setPending(false);
    }
  }

  const err = (id: string, show: boolean | undefined, text: string) =>
    show ? (
      <span role="alert" id={id} className="sv-err">
        {text}
      </span>
    ) : null;

  return (
    <form className="sv-form sv-landing-form" onSubmit={onSubmit} noValidate>
      <div className="sv-form-head">
        <h3>{t.heading}</h3>
      </div>
      <div className="sv-fields">
        <label className="sv-field">
          <span>{t.name} *</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            maxLength={120}
            aria-invalid={!!errs.name}
            aria-describedby={errs.name ? "err-name" : undefined}
          />
          {err("err-name", errs.name, t.needName)}
        </label>
        <label className="sv-field">
          <span>{t.contact} *</span>
          <input
            type="text"
            name="contact"
            autoComplete="email"
            inputMode="email"
            maxLength={200}
            aria-invalid={!!errs.contact}
            aria-describedby={errs.contact ? "err-contact" : undefined}
          />
          {err("err-contact", errs.contact, t.needContact)}
        </label>
        <label className="sv-field">
          <span>{t.business}</span>
          <input type="text" name="business" autoComplete="organization" maxLength={160} />
        </label>
      </div>
      <label className="sv-field" style={{ marginTop: "32px" }}>
        <span>{t.message} *</span>
        <textarea
          name="message"
          rows={4}
          maxLength={3900}
          aria-invalid={!!errs.message}
          aria-describedby={errs.message ? "err-message" : undefined}
        />
        {err("err-message", errs.message, t.needMessage)}
      </label>
      <div aria-hidden="true" className="sv-hp">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="sv-form-note">
        {t.consent}{" "}
        <Link href="/privacy" hrefLang="en">
          {t.privacy}
        </Link>
      </p>
      <div className="sv-form-actions">
        <button type="submit" className="sv-btn" disabled={pending}>
          {pending ? t.sending : t.send}
          <ArrowRight />
        </button>
        <a href={whatsapp} target="_blank" rel="noopener" className="sv-link">
          {t.whatsapp}
        </a>
      </div>
      {status ? (
        <p role="status" className={`sv-status${status.ok ? "" : " is-warn"}`}>
          {status.text}
        </p>
      ) : null}
    </form>
  );
}
