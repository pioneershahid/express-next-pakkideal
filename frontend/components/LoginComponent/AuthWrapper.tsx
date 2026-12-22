"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthForm from "./AuthForm";

/** Render authenticated children when a verified user email is available; otherwise render the authentication form. Refresh the server page after session changes. */
export default function AuthWrapper({ userEmail, children }: { userEmail: string | null; children: React.ReactNode }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Call the same-origin sign-out handler to clear the session cookie and refresh server-rendered identity and content. */
  async function handleSignOut() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/signout", { method: "POST" });
      if (!response.ok) throw new Error("Sign out failed. Please try again.");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sign out failed");
    } finally {
      setBusy(false);
    }
  }

  if (!userEmail) return <AuthForm onSuccess={() => router.refresh()} />;
  return (
    <div>
      <div className="session-toolbar feature-toolbar">
        <span className="muted">Signed in as {userEmail}</span>
        <button className="secondary-button" type="button" onClick={handleSignOut} disabled={busy}>{busy ? "Signing out..." : "Sign Out"}</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {children}
    </div>
  );
}

/**
 * AuthWrapper - Switch between authentication form and signed-in content.
 *
 * Props: userEmail, children; refreshes server page after sign-in/out.
 * Security: verified server session and protected APIs enforce access.
 * PrivateFeature, /profile or /tasks -> AuthWrapper
 *   |-- AuthForm (onSuccess -> router.refresh)
 *   `-- children + POST /api/auth/signout -> router.refresh
 */
