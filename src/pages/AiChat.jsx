import { useEffect, useRef, useState } from "react";
import { db } from "../lib/firebaseClient";
import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  getDocs,
  deleteDoc,
} from "firebase/firestore";
import { useUser } from "../context/UserContext";
import DashboardLayout from "../layouts/DashboardLayout"; // ✅ Unified layout

export default function AiChat() {
  const { user } = useUser();
  const uid = user?.data?.uid || user?.data?.email || "guest";
  const roleType = user?.type || "guest";

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [typingText, setTypingText] = useState("");
  const chatEndRef = useRef(null);

  // ✅ Auto-scroll to bottom
  useEffect(() => {
    const chatBox = chatEndRef.current?.parentElement;
    if (chatBox) {
      chatBox.scrollTo({
        top: chatBox.scrollHeight - 40,
        behavior: "smooth",
      });
    }
  }, [messages, typingText]);

  // ✅ Load messages from Firestore
  useEffect(() => {
    if (!uid) return;
    const q = query(collection(db, "aiChats", uid, "messages"), orderBy("timestamp", "asc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      if (msgs.length === 0) {
        setMessages([
          {
            role: "assistant",
            content:
              "👋 Namaste! I’m AAROHAN.AI — your Innovation Mentor powered by Algorythm. How can I help you today?",
          },
        ]);
      } else setMessages(msgs);
    });
    return () => unsub();
  }, [uid]);

  // ✅ Save message
  const saveMessage = async (msg) => {
    try {
      await addDoc(collection(db, "aiChats", uid, "messages"), {
        ...msg,
        timestamp: serverTimestamp(),
      });
    } catch (e) {
      console.error("Error saving message:", e);
    }
  };

  // ✅ Clear chat
  const clearChat = async () => {
    if (!window.confirm("Are you sure you want to clear your chat history?")) return;
    try {
      const q = query(collection(db, "aiChats", uid, "messages"));
      const snapshot = await getDocs(q);
      const deletions = snapshot.docs.map((doc) => deleteDoc(doc.ref));
      await Promise.all(deletions);

      setMessages([
        {
          role: "assistant",
          content: "👋 Chat cleared! I’m AAROHAN.AI — ready to start a new innovation journey.",
        },
      ]);
    } catch (err) {
      console.error("Error clearing chat:", err);
    }
  };

  // ✅ Typing animation
  const animateTyping = async (text) => {
    setTypingText("");
    for (let i = 0; i < text.length; i++) {
      await new Promise((r) => setTimeout(r, 12));
      setTypingText((prev) => prev + text[i]);
    }
    setTypingText("");
    await saveMessage({ role: "assistant", content: text });
  };

  // ✅ Send message
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    await saveMessage(userMsg);
    setLoading(true);

    try {
      const recent = [...messages, userMsg].slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("https://aarohan-backend-n0ze.onrender.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          context: recent,
          role: roleType,
        }),
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        await animateTyping(data.reply);
      } else {
        throw new Error(data.error || "No response from AI");
      }
    } catch (err) {
      console.error("Chat error:", err);
      await saveMessage({
        role: "assistant",
        content:
          "⚠️ Something went wrong connecting to AAROHAN.AI. Please try again shortly.",
      });
    } finally {
      setLoading(false);
    }
  };

  // ✅ Enter = send
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // ✅ Active Sidebar tab (optional)
  const [active, setActive] = useState("ai");

  return (
    <DashboardLayout active={active} setActive={setActive}>
      {/* 🧠 AI Chat Section */}
      <div className="flex flex-col items-center px-4 py-6 flex-1">
        {/* Chat header */}
        <div className="w-full max-w-4xl mb-4 bg-[linear-gradient(90deg,var(--color-brand3),var(--color-brand2))] rounded-xl p-4 shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              🤖 AAROHAN.AI — <span className="font-normal">Innovation Mentor</span>
            </h2>
            <p className="text-xs text-white/80">
              Powered by <span className="font-semibold text-white">Algorythm</span>
            </p>
          </div>

          <div className="flex items-center gap-3 mt-3 sm:mt-0">
            <button
              onClick={clearChat}
              className="text-sm bg-white/20 hover:bg-white/30 px-4 py-1 rounded-lg transition"
            >
              🧹 Clear Chat
            </button>
          </div>
        </div>

        {/* Chat messages */}
        <div className="w-full max-w-4xl flex flex-col bg-white/5 rounded-2xl p-6 border border-white/10 shadow-inner h-[65vh] overflow-y-auto">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`mb-4 ${msg.role === "user" ? "text-right" : "text-left"}`}
            >
              <div
                className={`inline-block px-4 py-2 rounded-2xl max-w-[80%] ${
                  msg.role === "user" ? "bg-[var(--color-brand3)]/30" : "bg-white/10"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.content}
                </p>
              </div>
            </div>
          ))}

          {typingText && (
            <div className="text-left mb-4 bg-white/10 inline-block px-4 py-2 rounded-2xl animate-pulse max-w-[80%]">
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {typingText}
                <span className="animate-blink">▋</span>
              </p>
            </div>
          )}

          {loading && !typingText && (
            <div className="text-left mb-4 text-white/60 animate-pulse">
              AAROHAN.AI is thinking...
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input box */}
        <div className="mt-4 w-full max-w-4xl flex items-center gap-2">
          <textarea
            className="flex-1 bg-white/10 text-white px-4 py-3 rounded-xl resize-none outline-none text-sm"
            rows={1}
            placeholder="Ask about your idea, project, or innovation..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="btn px-6 py-3 text-sm"
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
