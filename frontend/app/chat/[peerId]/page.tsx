import PrivateFeature from "@/components/PrivateFeature";
import ChatBoard from "@/components/ChatContainer/ChatBoard";
import { getCurrentUser } from "@/lib/backend";

/** Render the chat/[peerId] route using its feature component. Await the route parameters and pass the resource ID to the detail component. */
export default async function ConversationPage({ params }: { params: Promise<{ peerId: string }> }) {
  const { peerId } = await params;
  const user = await getCurrentUser().catch(() => null);
  return <PrivateFeature title="Chat">{user && <ChatBoard key={peerId} userId={user.id} initialPeer={peerId} />}</PrivateFeature>;
}

/**
 * ConversationPage - Open authenticated chat with a selected peer.
 *
 * Input: async peerId param; obtains current user.
 * Security: backend verifies messaging eligibility.
 * /chat/[peerId] -> PrivateFeature -> ChatBoard (userId, initialPeer)
 *   `-- chat REST endpoints and Socket.IO
 */
