import { CalEmbed } from "@/components/cal-embed";
import { site } from "@/lib/site";

/** Hero booking card on the home page: a live Cal.com calendar. */
export function BookingCard() {
  return (
    <div
      id="book"
      className="sv-rise"
      style={{
        animationDelay: ".2s",
        position: "relative",
        zIndex: "1",
        boxSizing: "border-box",
        padding: "clamp(24px, 3vw, 32px)",
        borderRadius: "24px",
        border: "1px solid #d9cfbf",
        background: "#fbf8f2",
        boxShadow: "0 24px 60px rgba(4, 24, 70, 0.14)",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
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
          Free · 30 minutes · No strings
        </p>
        <h2
          id="book-title"
          style={{
            margin: "0",
            fontFamily: "var(--font-montserrat), sans-serif",
            fontSize: "26px",
            lineHeight: "34px",
            fontWeight: "600",
          }}
        >
          Book your free consultation
        </h2>
        <p style={{ margin: "0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
          Pick a day and time that suits you. You&apos;ll get a confirmation by email straight away.
        </p>
      </div>
      {site.calLink ? (
        <div aria-labelledby="book-title" style={{ margin: "0 -8px", borderRadius: "16px", overflow: "hidden" }}>
          <CalEmbed
            calLink={site.calLink}
            calOrigin={site.calOrigin}
            namespace="consultation-hero"
            layout="column_view"
            minHeight={520}
          />
        </div>
      ) : (
        <BookingFallback />
      )}
      <p style={{ margin: "0", fontSize: "13px", lineHeight: "20px", color: "#4a5068", textAlign: "center" }}>
        Prefer WhatsApp? Message us on{" "}
        <a
          href={site.whatsapp.link("Hello Shasvada, I would like to book a free consultation.")}
          target="_blank"
          rel="noopener"
          style={{ fontWeight: "600" }}
        >
          {site.whatsapp.display}
        </a>
      </p>
    </div>
  );
}

/** Shown until NEXT_PUBLIC_CALCOM_LINK is set. */
export function BookingFallback() {
  return (
    <div
      role="note"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "14px",
        padding: "20px",
        borderRadius: "16px",
        border: "1px dashed #d9cfbf",
        background: "#f5efe6",
      }}
    >
      <p style={{ margin: "0", fontSize: "16px", lineHeight: "26px", color: "#041846" }}>
        Online booking is opening soon. For now, send us a message and we&apos;ll set up your free call.
      </p>
      <a
        href={site.whatsapp.link("Hello Shasvada, I would like to book a free consultation.")}
        target="_blank"
        rel="noopener"
        className="sv-btn"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
          minHeight: "52px",
          padding: "0 22px",
          borderRadius: "12px",
          background: "#2f5fa7",
          fontSize: "16px",
          lineHeight: "20px",
          fontWeight: "600",
          color: "#ffffff",
          textDecoration: "none",
        }}
      >
        Book on WhatsApp
      </a>
    </div>
  );
}
