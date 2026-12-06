import { site } from "@/lib/site";

/** Fixed "Chat on WhatsApp" button, bottom-right on every page. */
export function WhatsAppFab() {
  return (
    <a
      href={site.whatsapp.link("Hello Shasvada, I would like to know more.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Shasvada on WhatsApp"
      className="sv-btn"
      style={{
        position: "fixed",
        right: "20px",
        bottom: "20px",
        zIndex: "50",
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        boxSizing: "border-box",
        height: "60px",
        padding: "0 22px 0 8px",
        borderRadius: "999px",
        background: "#2f5fa7",
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: "15px",
        lineHeight: "20px",
        fontWeight: "600",
        color: "#ffffff",
        textDecoration: "none",
        boxShadow: "0 10px 28px rgba(47, 95, 167, 0.4)",
      }}
    >
      <span
        style={{
          position: "relative",
          flex: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "44px",
          height: "44px",
          borderRadius: "999px",
          background: "rgba(255, 255, 255, 0.18)",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: "0",
            borderRadius: "999px",
            border: "2px solid #ffffff",
            animation: "sv-ping 1.8s ease-out infinite",
          }}
        ></span>
        <svg
          aria-hidden="true"
          width="24"
          height="24"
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
      </span>
      Chat on WhatsApp
    </a>
  );
}
