import TaskBoard from "@/components/TasksBoard/TaskBoard";
import AuthWrapper from "@/components/LoginComponent/AuthWrapper";
import { backendFetch, getCurrentUser } from "@/lib/backend";
import type { PaginatedTasks } from "@/lib/types";

export const dynamic = "force-dynamic";

/** Resolve the verified user before reading tasks. Pass the server-fetched list to the client board as initial state, and render the authentication wrapper when no session exists. */
export default async function TasksPage() {
  let userEmail: string | null = null;
  let initial: PaginatedTasks = { data: [], total: 0, page: 1, limit: 100 };
  let error: string | null = null;

  try {
    const user = await getCurrentUser();
    if (user) {
      userEmail = user.email || "Signed-in user";
      const response = await backendFetch("/api/v1/tasks?limit=100");
      if (!response.ok) throw new Error(`Backend returned ${response.status}`);
      initial = await response.json();
    }
  } catch (e) {
    error = e instanceof Error ? e.message : "Backend unreachable";
  }

  return (
    <main>
      <h1>Task Manager</h1>
      <p className="muted">Next.js (SSR) to Express API + Cognito + DynamoDB</p>
      {error && !userEmail && <p className="error" role="alert">{error}</p>}
      <AuthWrapper userEmail={userEmail}>
        <TaskBoard initial={initial} initialError={error} />
      </AuthWrapper>
    </main>
  );
}

/**
 * TasksPage - Server-load initial authenticated task list.
 *
 * No props; resolves user and passes initial data/error to TaskBoard.
 * Security: server fetches tasks using verified session.
 * /tasks -> getCurrentUser() -> GET /api/v1/tasks?limit=100
 *   `-- AuthWrapper (userEmail) -> TaskBoard (initial, initialError)
 */
