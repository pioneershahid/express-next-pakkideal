import { cookies } from "next/headers";
import TaskBoard from "@/components/TaskBoard";
import AuthWrapper from "@/components/AuthWrapper";
import { AUTH_COOKIE_NAME, backendFetch } from "@/lib/backend";
import type { PaginatedTasks } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Home() {
  const token = cookies().get(AUTH_COOKIE_NAME)?.value;
  let userEmail: string | null = null;

  if (token) {
    try {
      const payload = JSON.parse(
        Buffer.from(token.split(".")[1], "base64url").toString("utf8")
      );
      userEmail = typeof payload.email === "string" ? payload.email : "Signed-in user";
    } catch {
      userEmail = null;
    }
  }

  let initial: PaginatedTasks = { data: [], total: 0, page: 1, limit: 100 };
  let error: string | null = null;

  if (userEmail) {
    try {
      const res = await backendFetch("/api/v1/tasks?limit=100");
      if (!res.ok) throw new Error(`Backend returned ${res.status}`);
      initial = await res.json();
    } catch (e) {
      error = e instanceof Error ? e.message : "Backend unreachable";
    }
  }

  return (
    <main>
      <h1>Task Manager</h1>
      <p className="muted">Next.js (SSR) to Express API + Cognito + DynamoDB</p>
      <AuthWrapper userEmail={userEmail}>
        <TaskBoard initial={initial} initialError={error} />
      </AuthWrapper>
    </main>
  );
}
