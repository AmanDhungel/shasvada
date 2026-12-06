import Image from "next/image";
import { LoginForm } from "./login-form";

export const metadata = { title: "Admin sign in" };

export default function AdminLoginPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "min(400px, 100%)",
          boxSizing: "border-box",
          padding: "32px",
          borderRadius: "20px",
          border: "1px solid #d9cfbf",
          background: "#fbf8f2",
          boxShadow: "0 24px 60px rgba(4, 24, 70, 0.12)",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <Image
          src="/brand/lockup-navy.svg"
          alt="Shasvada Infotech"
          width={797}
          height={200}
          style={{ height: "40px", width: "auto", alignSelf: "flex-start" }}
          priority
        />
        <div>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-montserrat), sans-serif",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 600,
            }}
          >
            Inbox sign in
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: "15px", lineHeight: "24px", color: "#4a5068" }}>
            Messages and consultation bookings from the website.
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
