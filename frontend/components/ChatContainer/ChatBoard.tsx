"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { io, type Socket } from "socket.io-client";
import { api } from "@/lib/client-api";
import type { ChatHistory, ChatMessage, Conversation } from "@/lib/types";

/** Build a map keyed by message ID so REST history, socket events and acknowledgements can be combined without duplicates; sort by timestamp and ID for stable display. */
function mergeMessages(existing: ChatMessage[], incoming: ChatMessage[]) {
  const byId = new Map([...existing, ...incoming].map((message) => [message.id, message]));
  return Array.from(byId.values()).sort((a, b) => a.timestamp.localeCompare(b.timestamp) || a.id.localeCompare(b.id));
}

/** Manage selected peer, conversation summaries, paginated history, socket connection and sending states. Effects subscribe to updates and clean up timers, listeners and requests when the component changes. */
export default function ChatBoard({ userId, initialPeer = "" }: { userId: string; initialPeer?: string }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [peer, setPeer] = useState(initialPeer); const [peerInput, setPeerInput] = useState(initialPeer);
  const [messages, setMessages] = useState<ChatMessage[]>([]); const [cursor, setCursor] = useState<string | null>(null);
  const [text, setText] = useState(""); const [connected, setConnected] = useState(false);
  const [busy, setBusy] = useState(false); const [loading, setLoading] = useState(false); const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null); const peerRef = useRef(initialPeer);

  /** Validate the peer ID and reject the current user as a recipient. Update both the ref used by asynchronous callbacks and the state used to render the selected conversation. */
  function selectPeer(value: string) {
    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(value) || value === userId) { setError("Enter another user's valid account ID."); return; }
    peerRef.current = value; setPeer(value); setError(null);
  }
  useEffect(() => {
    const controller = new AbortController();
    const origin = process.env.NEXT_PUBLIC_CHAT_ORIGIN || window.location.origin;
    const socket = io(origin, { path: "/api/v1/chat/socket.io", transports: ["websocket"], withCredentials: true });
    socketRef.current = socket;
    /** Fetch the verified user?s conversation summaries, update state if the request remains active, and ignore errors after cleanup aborts the request. */
    async function refreshConversations() {
      try { const result = await api<{ data: Conversation[] }>("/api/chat/conversations", { signal: controller.signal }); if (!controller.signal.aborted) setConversations(result.data); }
      catch (e) { if (!controller.signal.aborted) setError(e instanceof Error ? e.message : "Unable to load conversations"); }
    }
    socket.on("connect", () => { setConnected(true); setError(null); void refreshConversations(); });
    socket.on("disconnect", () => setConnected(false));
    socket.on("connect_error", (e) => { setConnected(false); setError(e.message); });
    socket.on("private_chat", (message: ChatMessage) => {
      const other = message.senderId === userId ? message.receiverId : message.senderId;
      if (other === peerRef.current) setMessages((old) => mergeMessages(old, [message]));
      setConversations((old) => [{ peerId: other, lastMessage: message }, ...old.filter((conversation) => conversation.peerId !== other)]);
    });
    void refreshConversations();
    const timer = setInterval(refreshConversations, 10000);
    window.addEventListener("focus", refreshConversations);
    return () => { controller.abort(); clearInterval(timer); window.removeEventListener("focus", refreshConversations); socket.disconnect(); socketRef.current = null; };
  }, [userId]);

  useEffect(() => {
    peerRef.current = peer; setMessages([]); setCursor(null); if (!peer) return;
    const controller = new AbortController(); let first = true; setLoading(true);
    /** Fetch the newest message page for the selected peer, merge by ID, and initialize the older-history cursor only on the first successful load. */
    async function refreshHistory() {
      try {
        const history = await api<ChatHistory>(`/api/chat/conversations/${encodeURIComponent(peer)}/messages?limit=50`, { signal: controller.signal });
        if (controller.signal.aborted) return;
        setMessages((old) => mergeMessages(old, history.data));
        if (first) { setCursor(history.nextCursor); first = false; }
      } catch (e) { if (!controller.signal.aborted) setError(e instanceof Error ? e.message : "Unable to load messages"); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    }
    void refreshHistory(); const timer = setInterval(refreshHistory, 10000); window.addEventListener("focus", refreshHistory);
    const socket = socketRef.current; socket?.on("connect", refreshHistory);
    return () => { controller.abort(); clearInterval(timer); window.removeEventListener("focus", refreshHistory); socket?.off("connect", refreshHistory); };
  }, [peer]);

  /** Use the current cursor to request earlier messages. Capture the selected peer before awaiting so a late response cannot overwrite a different conversation. */
  async function older() {
    if (!cursor || !peer) return; const activePeer = peer; setLoading(true); setError(null);
    try { const history = await api<ChatHistory>(`/api/chat/conversations/${encodeURIComponent(activePeer)}/messages?limit=50&before=${encodeURIComponent(cursor)}`); if (peerRef.current === activePeer) { setMessages((old) => mergeMessages(old, history.data)); setCursor(history.nextCursor); } }
    catch (e) { if (peerRef.current === activePeer) setError(e instanceof Error ? e.message : "Unable to load messages"); } finally { if (peerRef.current === activePeer) setLoading(false); }
  }
  /** Validate text and connection, emit the private message with a timeout, then merge the persisted acknowledgement into state. Clear input after confirmation; reconcile history if acknowledgement fails. */
  async function send(event: FormEvent) {
    event.preventDefault(); const socket = socketRef.current; if (!socket?.connected || !peer || !text.trim()) return;
    const activePeer = peer; setBusy(true); setError(null);
    try {
      const reply: { message?: ChatMessage; error?: string } = await socket.timeout(5000).emitWithAck("private_chat", { to_user: activePeer, message: text.trim() });
      if (reply.error || !reply.message) throw new Error(reply.error ?? "Message not saved");
      const message = reply.message; if (peerRef.current === activePeer) { setMessages((old) => mergeMessages(old, [message])); setText(""); }
    } catch (e) { setError(e instanceof Error ? `${e.message}. Check history before retrying.` : "Message not confirmed. Check history before retrying."); }
    finally { setBusy(false); }
  }
  return <section><p role="status">{connected ? "Connected" : "Disconnected — reconnecting or sign in again if the session expired"}</p>{error && <p className="error" role="alert">{error}</p>}
    <div className="chat-grid"><aside className="feature-card"><h2>Conversations</h2><form className="feature-form" onSubmit={(e) => { e.preventDefault(); selectPeer(peerInput.trim()); }}><label>Other user's account ID<input value={peerInput} onChange={(e) => setPeerInput(e.target.value)} required /></label><button>Open conversation</button></form>
      {conversations.length === 0 && <p>No conversations yet.</p>}{conversations.map((conversation) => <button key={conversation.peerId} type="button" className="chat-peer" aria-pressed={peer === conversation.peerId} onClick={() => selectPeer(conversation.peerId)}>{conversation.peerId}<br />{conversation.lastMessage.message.slice(0, 60)}</button>)}
    </aside><section className="feature-card"><h2>{peer ? `Conversation with ${peer}` : "Select a conversation"}</h2>{peer && <><button disabled={loading || !cursor} onClick={older}>Load older messages</button><div className="chat-history" aria-live="polite">{loading && !messages.length && <p>Loading messages...</p>}{!loading && !messages.length && <p>No messages yet.</p>}{messages.map((message) => <div key={message.id} className={`chat-message${message.senderId === userId ? " mine" : ""}`}><p>{message.message}</p><time dateTime={message.timestamp}>{new Date(message.timestamp).toLocaleString()}</time></div>)}</div><form className="feature-form" onSubmit={send}><label>Message<textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} required disabled={busy} /></label><button disabled={busy || !connected || !text.trim()}>{busy ? "Sending..." : "Send message"}</button></form></>}</section></div>
  </section>;
}
