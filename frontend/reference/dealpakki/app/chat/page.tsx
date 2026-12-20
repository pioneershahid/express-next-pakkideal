// Purpose. Renders the chat screen at /chat.
// ChatWindow and ChatterInfo are imported placeholders outside the rendered tree.
import Navbar from '@/components/Navbar'
// Import CategoriesBar from the @/components/CategoriesBar package.
import CategoriesBar from '@/components/CategoriesBar'
// Import ChatterInfo from the @/components/ChatContainer/ChatterInfo package.
import ChatterInfo from '@/components/ChatContainer/ChatterInfo'
// Import ChatWindow from the @/components/ChatContainer/ChatWindow package.
import ChatWindow from '@/components/ChatContainer/ChatWindow'
// Import ChatList from the @/components/ChatContainer/ChatList package.
import ChatList from '@/components/ChatContainer/ChatList'

// Define Chat. The body runs when the function is called.
export default function Chat() {
    // The returned JSX mounts ChatList inside the page wrapper.
    return (
        <div className ="chatPage">
            {/* Render the reusable ChatList component. */}
            <ChatList/>
        </div>
    )
}

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - INCOMPLETE CHAT PAGE
// ------------------------------------------------------------
// Only ChatList is rendered. ChatWindow and ChatterInfo are imported but not
// mounted and ChatList uses sample data.
//
// ISSUE 2 - AUTHENTICATION
// ------------------------------------------------------------
// The page has no local authentication guard. The socket handlers must
// independently verify identity.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
