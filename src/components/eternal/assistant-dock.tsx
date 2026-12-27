"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { answer, assistantSuggestions, assistantWelcome, type AssistantAction } from "@/lib/assistant";
import { site } from "@/lib/site";
import { AssistantEnquiry, type Enquiry } from "./assistant-enquiry";
import { ArrowRight, BotIcon, CloseIcon, WhatsAppIcon } from "./icons";
import { onLoaded } from "./motion-director";

/** Only called in the browser (the teaser never renders on the server). */
function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

const emptyEnquiry: Enquiry = { name: "", contact: "", message: "" };

type Msg = { from: "bot" | "user"; text: string; actions?: AssistantAction[] };

/** Bottom-right dock: WhatsApp button and the Shasvada assistant. */
export function AssistantDock() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [teaser, setTeaser] = useState<0 | 1 | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: assistantWelcome }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const [view, setView] = useState<"chat" | "enquiry">("chat");
  const [enquiry, setEnquiry] = useState<Enquiry>(emptyEnquiry);
  /** The questions last copied into the enquiry, to tell whether the visitor has edited them since. */
  const copied = useRef("");
  /** How many chat messages came before the last enquiry sent, so its questions aren't filled in again. */
  const alreadySent = useRef(0);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const reply = useRef(0);

  // After the intro: a greeting bubble that alternates with a nudge until the chat is opened.
  useEffect(() => {
    let t = 0;
    let iv = 0;
    const off = onLoaded(() => {
      setLoaded(true);
      t = window.setTimeout(() => setTeaser(0), 2600);
      iv = window.setInterval(() => setTeaser((v) => (v === null ? v : v === 0 ? 1 : 0)), 6000);
    });
    return () => {
      off();
      clearTimeout(t);
      clearInterval(iv);
      clearTimeout(reply.current);
    };
  }, []);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [msgs, typing, view]);

  useEffect(() => {
    if (open && window.innerWidth > 700) input.current?.focus();
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, view]);

  const toggle = () => {
    setOpen((o) => !o);
    setSeen(true);
    setTeaser(null);
  };

  const send = (raw: string) => {
    const q = raw.trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { from: "user", text: q }]);
    setDraft("");
    setTyping(true);
    clearTimeout(reply.current);
    reply.current = window.setTimeout(
      () => {
        const a = answer(q);
        setTyping(false);
        setMsgs((m) => [...m, { from: "bot", text: a.text, actions: a.actions }]);
      },
      600 + Math.min(900, 12 * q.length),
    );
  };

  /** Opens the enquiry step with the visitor's own questions filled in, unless they have written their own text. */
  const startEnquiry = () => {
    const asked = msgs
      .slice(alreadySent.current)
      .filter((m) => m.from === "user")
      .map((m) => m.text)
      .join("\n")
      .slice(-2000);
    if (enquiry.message === copied.current) {
      copied.current = asked;
      setEnquiry({ ...enquiry, message: asked });
    }
    setView("enquiry");
  };

  const onEnquirySent = () => {
    const first = enquiry.name.trim().split(/\s+/)[0];
    copied.current = "";
    alreadySent.current = msgs.length;
    setEnquiry(emptyEnquiry);
    setView("chat");
    // Added after the chat is back on screen, so screen readers announce it.
    window.setTimeout(
      () =>
        setMsgs((m) => [
          ...m,
          {
            from: "bot",
            text: `Thanks, ${first}. Your enquiry is with us, and we'll reply on WhatsApp or by email, usually within one working day.`,
          },
        ]),
      100,
    );
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(draft);
  };

  return (
    <div className="sv-dock">
      {open ? (
        <section className="sv-chat sv-pop" role="dialog" aria-label="Shasvada assistant">
          <header>
            <span aria-hidden="true" className="avatar">
              <BotIcon size={34} />
            </span>
            <span className="who">
              <b>Shasvada assistant</b>
              <span>ONLINE · ANSWERS INSTANTLY</span>
            </span>
            <button type="button" className="sv-iconbtn" aria-label="Close chat" onClick={toggle}>
              <CloseIcon />
            </button>
          </header>
          {view === "enquiry" ? (
            <AssistantEnquiry
              value={enquiry}
              onChange={setEnquiry}
              onSent={onEnquirySent}
              onBack={() => setView("chat")}
            />
          ) : (
            <>
              <div ref={log} className="sv-chat-log" role="log" aria-live="polite">
                {msgs.map((m, i) => (
                  <div key={i} className={`sv-msg ${m.from}`}>
                    <p>{m.text}</p>
                    {m.actions?.length ? (
                      <div className="acts">
                        {m.actions.map((a) =>
                          "enquiry" in a ? (
                            <button key={a.label} type="button" onClick={startEnquiry}>
                              {a.label}
                            </button>
                          ) : (
                            <a
                              key={a.label}
                              href={a.href}
                              {...(a.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                              onClick={() => a.close && setOpen(false)}
                            >
                              {a.label}
                            </a>
                          ),
                        )}
                      </div>
                    ) : null}
                  </div>
                ))}
                {typing ? (
                  <div className="sv-typing" aria-label="The assistant is typing">
                    <span className="sv-dot" />
                    <span className="sv-dot" style={{ animationDelay: ".15s" }} />
                    <span className="sv-dot" style={{ animationDelay: ".3s" }} />
                  </div>
                ) : null}
              </div>
              <div className="sv-chips">
                <button type="button" className="enquire" onClick={startEnquiry}>
                  Send an enquiry
                </button>
                {assistantSuggestions.map((q) => (
                  <button key={q} type="button" onClick={() => send(q)}>
                    {q}
                  </button>
                ))}
              </div>
              <form className="sv-chat-ask" onSubmit={onSubmit}>
                <input
                  ref={input}
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ask about services, AI, prices…"
                  aria-label="Message the Shasvada assistant"
                  autoComplete="off"
                  maxLength={300}
                />
                <button type="submit" aria-label="Send">
                  <ArrowRight />
                </button>
              </form>
            </>
          )}
        </section>
      ) : null}
      {!open && !seen && teaser !== null ? (
        <button type="button" className="sv-teaser sv-pop" onClick={toggle}>
          {teaser === 1
            ? "Curious what AI could do for your business? Ask me anything."
            : `${greeting()}! Welcome to Shasvada. What can I help you with?`}
          <span>Tap to chat</span>
        </button>
      ) : null}
      <div className="sv-dock-row">
        <a
          href={site.whatsapp.link("Hi Shasvada, I'd like to talk about a project.")}
          target="_blank"
          rel="noopener"
          aria-label="Chat on WhatsApp"
          className="sv-dock-wa"
        >
          <WhatsAppIcon />
          <span className="sv-d-only">Chat on WhatsApp</span>
          <span className="sv-m-only">WhatsApp</span>
        </a>
        <button
          type="button"
          className="sv-dock-bot"
          onClick={toggle}
          aria-expanded={open}
          aria-label={
            open
              ? "Close the Shasvada assistant"
              : seen
                ? "Chat with the Shasvada assistant"
                : "Chat with the Shasvada assistant, 1 new message"
          }
        >
          {open ? <CloseIcon size={16} /> : <BotIcon />}
          {!seen && !open && loaded ? (
            <span aria-hidden="true" className="sv-dock-badge">
              1
            </span>
          ) : null}
        </button>
      </div>
    </div>
  );
}
