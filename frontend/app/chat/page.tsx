import PrivateFeature from "@/components/PrivateFeature";
import ChatBoard from "@/components/ChatContainer/ChatBoard";
import { getCurrentUser } from "@/lib/backend";

export default async function ChatPage() {
  const user = await getCurrentUser().catch(() => null);
  return <PrivateFeature title="Chat">{user && <ChatBoard userId={user.id} />}</PrivateFeature>;
}
