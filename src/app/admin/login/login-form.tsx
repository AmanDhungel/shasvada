"use client";

import { useActionState } from "react";
import { login, type LoginState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, { error: "" });
  return (
    <form action={action} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <label htmlFor="password" style={{ fontSize: "14px", lineHeight: "20px", fontWeight: 600 }}>
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        autoFocus
        style={{
          boxSizing: "border-box",
          width: "100%",
          minHeight: "48px",
          padding: "0 14px",
          borderRadius: "10px",
          border: "1px solid #8a8270",
          background: "#f5efe6",
          fontFamily: "inherit",
          fontSize: "16px",
          color: "#041846",
        }}
      />
      {state.error ? (
        <p role="alert" style={{ margin: 0, fontSize: "14px", lineHeight: "20px", fontWeight: 500, color: "#c8102e" }}>
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        style={{
          minHeight: "50px",
          border: 0,
          borderRadius: "12px",
          background: "#041846",
          color: "#f5efe6",
          fontFamily: "inherit",
          fontSize: "16px",
          fontWeight: 600,
          cursor: pending ? "wait" : "pointer",
          opacity: pending ? 0.75 : 1,
        }}
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
