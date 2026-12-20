import PrivateFeature from "@/components/PrivateFeature";
import ChatBoard from "@/components/ChatContainer/ChatBoard";
import { getCurrentUser } from "@/lib/backend";

export default async function ConversationPage({ params }: { params: Promise<{ peerId: string }> }) {
  const { peerId } = await params;
  const user = await getCurrentUser().catch(() => null);
  return <PrivateFeature title="Chat">{user && <ChatBoard key={peerId} userId={user.id} initialPeer={peerId} />}</PrivateFeature>;
}
