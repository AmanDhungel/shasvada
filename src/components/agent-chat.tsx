"use client";

import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent } from "react";
import { assistantSuggestions, assistantWelcome, reply } from "@/lib/assistant";

type Message = { from: "bot" | "user"; text: string };

const noopSubscribe = () => () => {};
function greetingNow() {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

const bubble = {
  bot: { justify: "flex-start", bg: "#fbf8f2", fg: "#041846", border: "#d9cfbf", radius: "16px 16px 16px 4px" },
  user: { justify: "flex-end", bg: "#041846", fg: "#f5efe6", border: "#041846", radius: "16px 16px 4px 16px" },
} as const;

/** The walking hero agent and its chat window. */
export function AgentChat() {
  const [chatOpen, setChatOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const [log, setLog] = useState<Message[]>([{ from: "bot", text: assistantWelcome }]);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Time-of-day greeting from the visitor's own clock (server renders a neutral one).
  const greeting = useSyncExternalStore(noopSubscribe, greetingNow, () => "Namaste");

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log, typing, chatOpen]);

  useEffect(() => {
    if (chatOpen) inputRef.current?.focus();
  }, [chatOpen]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function ask(text: string) {
    const q = text.trim();
    if (!q || typing) return;
    setLog((l) => [...l, { from: "user", text: q }]);
    setDraft("");
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => {
        setTyping(false);
        setLog((l) => [...l, { from: "bot", text: reply(q) }]);
      },
      600 + Math.min(900, q.length * 12),
    );
  }

  const openChat = () => {
    setChatOpen(true);
    setSeen(true);
  };
  const closeChat = () => setChatOpen(false);
  const unseen = !seen;
  const agentLabel = seen ? "Chat with the Shasvada assistant" : "Chat with the Shasvada assistant, 1 new message";
  const chatExpanded = chatOpen;
  const walkState = chatOpen ? "paused" : "running";
  const messages = log.map((m) => ({ text: m.text, ...bubble[m.from] }));
  const suggestions = assistantSuggestions.map((label) => ({ label, ask: () => ask(label) }));
  const onDraft = (e: ChangeEvent<HTMLInputElement>) => setDraft(e.target.value);
  const submitChat = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    ask(draft);
  };

  return (
    <>
      <div style={{ position: "relative", height: "226px", marginTop: "8px" }}>
        <div
          aria-hidden="true"
          style={{ position: "absolute", left: "0", right: "0", bottom: "10px", borderTop: "2px dashed #d9cfbf" }}
        ></div>
        <button
          type="button"
          className="sv-agent"
          onClick={openChat}
          aria-label={agentLabel}
          aria-expanded={chatExpanded}
          style={{
            position: "absolute",
            left: "0",
            bottom: "12px",
            width: "230px",
            height: "212px",
            padding: "0",
            border: "0",
            background: "transparent",
            cursor: "pointer",
            animation: "sv-patrol 9.2s ease-in-out infinite",
            animationPlayState: walkState,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "86px",
              bottom: "102px",
              display: "flex",
              gap: "5px",
              padding: "12px 16px",
              borderRadius: "14px",
              background: "#041846",
              opacity: "0",
              animation: "sv-dots 9.2s linear infinite",
              animationPlayState: walkState,
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "999px",
                background: "#f5efe6",
                animation: "sv-dot 1s infinite",
              }}
            ></span>
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "999px",
                background: "#f5efe6",
                animation: "sv-dot 1s .15s infinite",
              }}
            ></span>
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "999px",
                background: "#f5efe6",
                animation: "sv-dot 1s .3s infinite",
              }}
            ></span>
          </span>
          <span
            style={{
              position: "absolute",
              left: "0",
              bottom: "102px",
              display: "block",
              boxSizing: "border-box",
              width: "230px",
              padding: "12px 14px",
              borderRadius: "16px",
              background: "#041846",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "13px",
              lineHeight: "18px",
              fontWeight: "500",
              color: "#f5efe6",
              textAlign: "left",
              boxShadow: "0 12px 28px rgba(4, 24, 70, 0.22)",
              transformOrigin: "50% 100%",
              animation: "sv-msg-a 9.2s linear infinite",
              animationPlayState: walkState,
            }}
          >
            {greeting}! Welcome to Shasvada. What can I help you with?
            <span
              style={{
                display: "block",
                width: "fit-content",
                marginTop: "8px",
                padding: "3px 10px",
                borderRadius: "999px",
                background: "#d9b45f",
                fontSize: "12px",
                lineHeight: "16px",
                fontWeight: "700",
                color: "#041846",
              }}
            >
              Tap to chat
            </span>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "50%",
                bottom: "-6px",
                width: "12px",
                height: "12px",
                marginLeft: "-6px",
                background: "#041846",
                transform: "rotate(45deg)",
              }}
            ></span>
          </span>
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "0",
              bottom: "102px",
              display: "block",
              boxSizing: "border-box",
              width: "230px",
              padding: "12px 14px",
              borderRadius: "16px",
              background: "#041846",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "13px",
              lineHeight: "18px",
              fontWeight: "500",
              color: "#f5efe6",
              textAlign: "left",
              boxShadow: "0 12px 28px rgba(4, 24, 70, 0.22)",
              opacity: "0",
              transformOrigin: "50% 100%",
              animation: "sv-msg-b 9.2s linear infinite",
              animationPlayState: walkState,
            }}
          >
            Curious what AI could do for your business? Ask me anything.
            <span
              style={{
                display: "block",
                width: "fit-content",
                marginTop: "8px",
                padding: "3px 10px",
                borderRadius: "999px",
                background: "#d9b45f",
                fontSize: "12px",
                lineHeight: "16px",
                fontWeight: "700",
                color: "#041846",
              }}
            >
              Tap to chat
            </span>
            <span
              style={{
                position: "absolute",
                left: "50%",
                bottom: "-6px",
                width: "12px",
                height: "12px",
                marginLeft: "-6px",
                background: "#041846",
                transform: "rotate(45deg)",
              }}
            ></span>
          </span>
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "60px",
              bottom: "102px",
              display: "block",
              boxSizing: "border-box",
              width: "110px",
              padding: "6px 0",
              borderRadius: "999px",
              background: "#d9b45f",
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "13px",
              lineHeight: "18px",
              fontWeight: "700",
              color: "#041846",
              textAlign: "center",
              opacity: "0",
              boxShadow: "0 8px 18px rgba(4, 24, 70, 0.18)",
              animation: "sv-tap 9.2s linear infinite",
              animationPlayState: walkState,
            }}
          >
            Tap to chat
          </span>
          <span
            className="sv-agent-bot"
            aria-hidden="true"
            style={{ position: "absolute", left: "75px", bottom: "0", display: "block", width: "80px", height: "90px" }}
          >
            <span
              style={{
                position: "absolute",
                left: "12px",
                bottom: "-4px",
                width: "56px",
                height: "12px",
                borderRadius: "50%",
                background: "rgba(47, 95, 167, 0.35)",
                animation: "sv-glow 1.8s ease-out infinite",
              }}
            ></span>
            <span
              style={{
                position: "absolute",
                left: "16px",
                bottom: "-3px",
                width: "48px",
                height: "9px",
                borderRadius: "50%",
                background: "rgba(4, 24, 70, 0.22)",
              }}
            ></span>
            <span
              style={{
                position: "absolute",
                inset: "0",
                display: "block",
                opacity: "0",
                animation: "sv-show-walk 9.2s linear infinite",
                animationPlayState: walkState,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  inset: "0",
                  display: "block",
                  animation: "sv-dir 9.2s linear infinite",
                  animationPlayState: walkState,
                }}
              >
                <svg width="80" height="90" viewBox="0 0 80 90" style={{ display: "block", overflow: "visible" }}>
                  <g style={{ animation: "sv-step .23s ease-in-out infinite", animationPlayState: walkState }}>
                    <path
                      d="M37 78v9"
                      fill="none"
                      stroke="#0b2258"
                      strokeWidth="7"
                      strokeLinecap="round"
                      style={{
                        transformOrigin: "37px 78px",
                        animation: "sv-swing-a .46s ease-in-out infinite",
                        animationPlayState: walkState,
                      }}
                    ></path>
                    <path
                      d="M38 62v13"
                      fill="none"
                      stroke="#0b2258"
                      strokeWidth="5"
                      strokeLinecap="round"
                      style={{
                        transformOrigin: "38px 62px",
                        animation: "sv-swing-b .46s ease-in-out infinite",
                        animationPlayState: walkState,
                      }}
                    ></path>
                    <circle cx="40" cy="4" r="3.5" fill="#c8102e"></circle>
                    <polyline
                      points="28,17 34,7 40,14 46,7 52,17"
                      fill="none"
                      stroke="#c9a14a"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></polyline>
                    <rect x="8" y="30" width="7" height="13" rx="3.5" fill="#2f5fa7"></rect>
                    <rect x="12" y="17" width="56" height="40" rx="18" fill="#041846"></rect>
                    <rect x="31" y="24" width="35" height="25" rx="12" fill="#0b2258"></rect>
                    <rect x="45" y="31" width="6" height="10" rx="3" fill="#8fb0e3"></rect>
                    <rect x="56" y="31" width="5" height="10" rx="2.5" fill="#8fb0e3"></rect>
                    <path
                      d="M48 44q4 2.5 8 0"
                      fill="none"
                      stroke="#8fb0e3"
                      strokeWidth="2"
                      strokeLinecap="round"
                    ></path>
                    <rect x="25" y="58" width="32" height="21" rx="9" fill="#041846"></rect>
                    <circle cx="47" cy="67" r="3.5" fill="#d9b45f"></circle>
                    <path
                      d="M43 78v9"
                      fill="none"
                      stroke="#041846"
                      strokeWidth="7"
                      strokeLinecap="round"
                      style={{
                        transformOrigin: "43px 78px",
                        animation: "sv-swing-b .46s ease-in-out infinite",
                        animationPlayState: walkState,
                      }}
                    ></path>
                    <path
                      d="M41 62v13"
                      fill="none"
                      stroke="#f5efe6"
                      strokeWidth="8"
                      strokeLinecap="round"
                      style={{
                        transformOrigin: "41px 62px",
                        animation: "sv-swing-a .46s ease-in-out infinite",
                        animationPlayState: walkState,
                      }}
                    ></path>
                    <path
                      d="M41 62v13"
                      fill="none"
                      stroke="#041846"
                      strokeWidth="5"
                      strokeLinecap="round"
                      style={{
                        transformOrigin: "41px 62px",
                        animation: "sv-swing-a .46s ease-in-out infinite",
                        animationPlayState: walkState,
                      }}
                    ></path>
                  </g>
                </svg>
              </span>
            </span>
            <span
              style={{
                position: "absolute",
                inset: "0",
                display: "block",
                animation: "sv-show-wave 9.2s linear infinite",
                animationPlayState: walkState,
              }}
            >
              <svg width="80" height="90" viewBox="0 0 80 90" style={{ display: "block", overflow: "visible" }}>
                <circle cx="40" cy="4" r="3.5" fill="#c8102e"></circle>
                <polyline
                  points="28,17 34,7 40,14 46,7 52,17"
                  fill="none"
                  stroke="#c9a14a"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></polyline>
                <rect x="5" y="30" width="7" height="13" rx="3.5" fill="#2f5fa7"></rect>
                <rect x="68" y="30" width="7" height="13" rx="3.5" fill="#2f5fa7"></rect>
                <rect x="12" y="17" width="56" height="40" rx="18" fill="#041846"></rect>
                <rect x="19" y="24" width="42" height="25" rx="12" fill="#0b2258"></rect>
                <g style={{ transformOrigin: "40px 36px", animation: "sv-blink 3.4s ease-in-out infinite" }}>
                  <rect x="29" y="31" width="6" height="10" rx="3" fill="#8fb0e3"></rect>
                  <rect x="45" y="31" width="6" height="10" rx="3" fill="#8fb0e3"></rect>
                </g>
                <circle cx="25" cy="44" r="2.5" fill="#f0566a" opacity="0.7"></circle>
                <circle cx="55" cy="44" r="2.5" fill="#f0566a" opacity="0.7"></circle>
                <path d="M35 44q5 3.5 10 0" fill="none" stroke="#8fb0e3" strokeWidth="2" strokeLinecap="round"></path>
                <rect x="24" y="58" width="32" height="21" rx="9" fill="#041846"></rect>
                <circle cx="40" cy="67" r="3.5" fill="#d9b45f"></circle>
                <path d="M24 62l-7 9" fill="none" stroke="#041846" strokeWidth="5" strokeLinecap="round"></path>
                <g style={{ transformOrigin: "56px 62px", animation: "sv-wave .5s ease-in-out infinite" }}>
                  <path d="M56 62l9-11" fill="none" stroke="#041846" strokeWidth="5" strokeLinecap="round"></path>
                  <circle cx="66" cy="49" r="4" fill="#041846"></circle>
                </g>
                <rect x="29" y="78" width="8" height="10" rx="4" fill="#041846"></rect>
                <rect x="43" y="78" width="8" height="10" rx="4" fill="#041846"></rect>
              </svg>
            </span>
            {unseen ? (
              <>
                <span
                  style={{
                    position: "absolute",
                    top: "8px",
                    right: "2px",
                    width: "22px",
                    height: "22px",
                    boxSizing: "border-box",
                    borderRadius: "999px",
                    border: "2px solid #f5efe6",
                    background: "#c8102e",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "12px",
                    lineHeight: "12px",
                    fontWeight: "700",
                    color: "#ffffff",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      inset: "-2px",
                      borderRadius: "999px",
                      border: "2px solid #c8102e",
                      animation: "sv-ping 1.6s ease-out infinite",
                    }}
                  ></span>
                  1
                </span>
              </>
            ) : null}
          </span>
        </button>
      </div>
      {chatOpen ? (
        <>
          <div
            role="dialog"
            aria-label="Shasvada assistant"
            style={{
              position: "absolute",
              zIndex: "30",
              right: "max(16px, calc((100% - 1152px) / 2))",
              bottom: "16px",
              width: "min(400px, calc(100% - 32px))",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              borderRadius: "22px",
              border: "1px solid #d9cfbf",
              background: "#fbf8f2",
              boxShadow: "0 24px 60px rgba(4, 24, 70, 0.22)",
              animation: "sv-pop .35s cubic-bezier(.2,.7,.2,1) both",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 8px 12px 16px",
                background: "#041846",
                color: "#f5efe6",
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  flex: "none",
                  width: "44px",
                  height: "44px",
                  borderRadius: "14px",
                  background: "#0b2258",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="34" height="34" viewBox="4 0 72 60">
                  <circle cx="40" cy="4" r="3.5" fill="#c8102e"></circle>
                  <polyline
                    points="28,17 34,7 40,14 46,7 52,17"
                    fill="none"
                    stroke="#d9b45f"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></polyline>
                  <rect x="12" y="17" width="56" height="40" rx="18" fill="#2f5fa7"></rect>
                  <rect x="19" y="24" width="42" height="25" rx="12" fill="#041846"></rect>
                  <rect x="29" y="31" width="6" height="10" rx="3" fill="#8fb0e3"></rect>
                  <rect x="45" y="31" width="6" height="10" rx="3" fill="#8fb0e3"></rect>
                </svg>
              </div>
              <div style={{ flex: "1 1 auto", minWidth: "0", display: "flex", flexDirection: "column" }}>
                <p
                  style={{
                    margin: "0",
                    fontFamily: "var(--font-montserrat), sans-serif",
                    fontSize: "15px",
                    lineHeight: "22px",
                    fontWeight: "600",
                  }}
                >
                  Shasvada assistant
                </p>
                <p
                  style={{
                    margin: "0",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "12px",
                    lineHeight: "16px",
                    color: "#b7bfd6",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{ width: "8px", height: "8px", borderRadius: "999px", background: "#d9b45f" }}
                  ></span>
                  Online · answers instantly
                </p>
              </div>
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close chat"
                style={{
                  flex: "none",
                  width: "44px",
                  height: "44px",
                  padding: "0",
                  border: "0",
                  borderRadius: "10px",
                  background: "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f5efe6"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18"></path>
                </svg>
              </button>
            </div>
            <div
              ref={listRef}
              aria-live="polite"
              style={{
                height: "300px",
                overflowY: "auto",
                boxSizing: "border-box",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                background: "#f5efe6",
              }}
            >
              {messages.map((m, i) => (
                <Fragment key={i}>
                  <div style={{ display: "flex", justifyContent: m.justify }}>
                    <p
                      style={{
                        margin: "0",
                        maxWidth: "84%",
                        boxSizing: "border-box",
                        padding: "10px 14px",
                        borderRadius: m.radius,
                        border: `1px solid ${m.border}`,
                        background: m.bg,
                        color: m.fg,
                        fontSize: "14px",
                        lineHeight: "21px",
                        whiteSpace: "pre-line",
                        animation: "sv-pop .3s ease both",
                      }}
                    >
                      {m.text}
                    </p>
                  </div>
                </Fragment>
              ))}
              {typing ? (
                <>
                  <div style={{ display: "flex" }}>
                    <p
                      aria-label="The assistant is typing"
                      style={{
                        margin: "0",
                        display: "flex",
                        gap: "4px",
                        padding: "14px 16px",
                        borderRadius: "16px 16px 16px 4px",
                        border: "1px solid #d9cfbf",
                        background: "#fbf8f2",
                      }}
                    >
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "999px",
                          background: "#041846",
                          animation: "sv-dot 1.2s infinite",
                        }}
                      ></span>
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "999px",
                          background: "#041846",
                          animation: "sv-dot 1.2s .2s infinite",
                        }}
                      ></span>
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "999px",
                          background: "#041846",
                          animation: "sv-dot 1.2s .4s infinite",
                        }}
                      ></span>
                    </p>
                  </div>
                </>
              ) : null}
            </div>
            <div
              style={{
                display: "flex",
                gap: "8px",
                overflowX: "auto",
                padding: "10px 12px",
                borderTop: "1px solid #d9cfbf",
              }}
            >
              {suggestions.map((s, i) => (
                <Fragment key={i}>
                  <button
                    type="button"
                    onClick={s.ask}
                    style={{
                      flex: "none",
                      minHeight: "44px",
                      boxSizing: "border-box",
                      padding: "0 14px",
                      borderRadius: "999px",
                      border: "1px solid #d9cfbf",
                      background: "#f5efe6",
                      fontFamily: "var(--font-inter), sans-serif",
                      fontSize: "13px",
                      lineHeight: "18px",
                      fontWeight: "600",
                      color: "#041846",
                      whiteSpace: "nowrap",
                      cursor: "pointer",
                    }}
                  >
                    {s.label}
                  </button>
                </Fragment>
              ))}
            </div>
            <form
              onSubmit={submitChat}
              style={{ margin: "0", display: "flex", gap: "8px", padding: "12px", borderTop: "1px solid #d9cfbf" }}
            >
              <input
                ref={inputRef}
                type="text"
                aria-label="Type your question"
                placeholder="Ask about services, AI, prices…"
                autoComplete="off"
                value={draft}
                onChange={onDraft}
                style={{
                  flex: "1 1 auto",
                  minWidth: "0",
                  boxSizing: "border-box",
                  minHeight: "44px",
                  padding: "0 14px",
                  borderRadius: "12px",
                  border: "1px solid #8a8270",
                  background: "#f5efe6",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "15px",
                  lineHeight: "22px",
                  color: "#041846",
                }}
              />
              <button
                type="submit"
                aria-label="Send"
                style={{
                  flex: "none",
                  width: "44px",
                  height: "44px",
                  padding: "0",
                  border: "0",
                  borderRadius: "12px",
                  background: "#c8102e",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 12l16-8-6 16-2.5-6.5z"></path>
                  <path d="M11.5 13.5L20 4"></path>
                </svg>
              </button>
            </form>
          </div>
        </>
      ) : null}
    </>
  );
}
