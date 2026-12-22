import Link from "next/link";
import AuthWrapper from "@/components/LoginComponent/AuthWrapper";
import { getCurrentUser } from "@/lib/backend";
import type { User } from "@/lib/types";

/** Resolve the server-verified session and pass the feature content through AuthWrapper, which shows authentication controls when the user has no session. */
export default async function PrivateFeature({ title, children }: { title: string; children: React.ReactNode }) {
  let user: User | null = null;
  let error: string | null = null;
  try { user = await getCurrentUser(); } catch { error = "Unable to verify your account. Please try again."; }
  return (
    <main className="market-feature">
      <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/profile">Account</Link><span>/</span><span>{title}</span></div><div className="page-heading"><h1>{title}</h1></div>
      {error && <p className="error" role="alert">{error}</p>}
      <AuthWrapper userEmail={user ? user.email || "Signed-in user" : null}>
        {user && children}
      </AuthWrapper>
    </main>
  );
}

/**
 * PrivateFeature - Common authenticated feature layout.
 *
 * Props: title and children; resolves verified session on server.
 * Security: backend must authorize feature data and actions.
 * Private route -> PrivateFeature -> getCurrentUser()
 *   `-- AuthWrapper (userEmail, children) -> AuthForm or feature
 *       links -> /, /profile
 */
