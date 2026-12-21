import AccountActivity from "@/components/AccountActivity";
import ProfileEditor from "@/components/ProfileEditor";
import Link from "next/link";
import AuthWrapper from "@/components/LoginComponent/AuthWrapper";
import { getCurrentUser } from "@/lib/backend";
import type { User } from "@/lib/types";

export const dynamic = "force-dynamic";

/** Resolve the verified account on the server, show load errors, and render account links behind the authentication wrapper. */
export default async function ProfilePage() {
  let user: User | null = null;
  let error: string | null = null;
  try {
    user = await getCurrentUser();
  } catch {
    error = "Unable to load your profile. Please try again.";
  }
  return (
    <main className="market-feature account-page">
      <h1>My account</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <AuthWrapper userEmail={user ? user.email || "Signed-in user" : null}>
        {user && <><p>Account ID: {user.id}</p><ProfileEditor /><AccountActivity /></>}
        <div className="account-links">
          <Link href="/profile/manage-listings">My listings</Link>
          <Link href="/offers">My offers</Link>
          <Link href="/favourites">Favourites</Link>
          <Link href="/chat">Messages</Link>
          <Link href="/orders">Orders</Link>
          <Link href="/blogs">Blogs</Link>
          <Link href="/files">Files</Link>
          <Link href="/profile/security">Security</Link>
          <Link href="/tasks">Task manager</Link>
        </div>
      </AuthWrapper>
    </main>
  );
}
