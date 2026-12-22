"use client";

import Link from "next/link";
import { useState } from "react";

type Mode = "signin" | "signup" | "confirm";

/** Manage authentication mode, credentials, confirmation code, loading and feedback in controlled React state. */
export default function AuthForm({ onSuccess }: { onSuccess: () => void }) {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  /** Prevent form navigation, select the authentication endpoint for the current mode, send the form values and update the UI after the response. */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      if (mode === "signin") {
        const res = await fetch("/api/auth/signin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message ?? "Sign in failed");
        onSuccess();
      } else if (mode === "signup") {
        const res = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message ?? "Sign up failed");
        setMessage(data.message);
        setMode(data.userConfirmed ? "signin" : "confirm");
      } else {
        const res = await fetch("/api/auth/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, code }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message ?? "Verification failed");
        setMessage(data.message);
        setMode("signin");
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-panel">
      <h2>
        {mode === "signin" && "Sign In"}
        {mode === "signup" && "Create Account"}
        {mode === "confirm" && "Verify Email"}
      </h2>

      {message && <p style={{ color: "green", marginBottom: "0.75rem" }}>{message}</p>}
      {error && <p style={{ color: "crimson", marginBottom: "0.75rem" }}>{error}</p>}

      <form onSubmit={handleSubmit} className="feature-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {mode !== "confirm" && (
          <input
            type="password"
            placeholder="Password (min 8 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        )}

        {mode === "confirm" && (
          <input
            type="text"
            placeholder="Verification code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
        )}

        <button type="submit" disabled={loading}>
          {loading
            ? "Please wait..."
            : mode === "signin"
            ? "Sign In"
            : mode === "signup"
            ? "Sign Up"
            : "Verify Email"}
        </button>
      </form>

      <div className="auth-links">
        {mode !== "signin" && (
          <button className="secondary-button" type="button" onClick={() => setMode("signin")}>
            Back to Sign In
          </button>
        )}
        {mode === "signin" && <Link href="/profile/security">Forgot password?</Link>}
        {mode === "signin" && (
          <button type="button" onClick={() => setMode("signup")}>
            Need an account? Sign Up
          </button>
        )}
        {mode !== "confirm" && (
          <button type="button" onClick={() => setMode("confirm")}>
            Have a verification code?
          </button>
        )}
      </div>
    </section>
  );
}

/**
 * AuthForm - Sign in, register and verify email.
 *
 * Prop: onSuccess callback; controlled email, password and code fields.
 * Security: same-origin auth endpoints validate credentials and establish session.
 * AuthWrapper -> AuthForm (onSuccess)
 *   |-- POST /api/auth/signin, /api/auth/signup, /api/auth/confirm
 *   `-- link -> /profile/security
 */
