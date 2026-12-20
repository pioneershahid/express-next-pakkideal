"use client";

import { useRouter } from "next/navigation";
import AuthForm from "./AuthForm";

export default function AuthWrapper({
  userEmail,
  children,
}: {
  userEmail: string | null;
  children: React.ReactNode;
}) {
  const router = useRouter();

  async function handleSignOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    router.refresh();
  }

  if (!userEmail) {
    return <AuthForm onSuccess={() => router.refresh()} />;
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <span className="muted">Signed in as {userEmail}</span>
        <button type="button" onClick={handleSignOut}>
          Sign Out
        </button>
      </div>
      {children}
    </div>
  );
}
