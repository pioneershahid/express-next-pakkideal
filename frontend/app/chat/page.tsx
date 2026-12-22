import PrivateFeature from "@/components/PrivateFeature";
import ChatBoard from "@/components/ChatContainer/ChatBoard";
import { getCurrentUser } from "@/lib/backend";

/** Render the chat route using its feature component. The page supplies the feature?s initial view. */
export default async function ChatPage() {
  const user = await getCurrentUser().catch(() => null);
  return <PrivateFeature title="Chat">{user && <ChatBoard userId={user.id} />}</PrivateFeature>;
}

/**
 * ChatPage - Authenticated messaging entry point.
 *
 * Resolves current user; passes userId to ChatBoard.
 * Security: backend authorizes conversation access.
 * /chat -> PrivateFeature -> ChatBoard (userId)
 *   `-- chat REST endpoints and Socket.IO
 */
