"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot } from "lucide-react";
import { useChat } from "@/context/ChatContext";

type ChatMessage = {
  role: "bot" | "user";
  content: ReactNode;
};

export default function FloatingChatbot() {
  const { isChatOpen, toggleChat } = useChat();
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "bot", content: <>
        Hi there! Welcome to <span className="brand"><span className="brand-i">i</span>Cloudy</span>. How can I help you scale your cloud messaging today?
      </> }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isChatOpen, isThinking]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;
    
    const newMessages: ChatMessage[] = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);
      setMessages(prev => [...prev, { role: "bot", content: "Thanks for reaching out! This is a demo mode of our companion sidebar. We're ready to help you split your tasks and stay productive!" }]);
    }, 1500);
  };

  const ThinkingDots = () => (
    <div style={{ display: "flex", gap: "4px", padding: "8px 12px", background: "var(--surface)", borderRadius: "12px", border: "1px solid var(--sage)", width: "fit-content" }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
          style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--teal)" }}
        />
      ))}
    </div>
  );

  return (
    <>
      <AnimatePresence>
        {isChatOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              width: "30%",
              height: "100vh",
              background: "var(--surface)",
              borderLeft: "1.5px solid var(--sage)",
              boxShadow: "-10px 0 50px color-mix(in srgb, var(--midnight) 8%, transparent)",
              display: "flex",
              flexDirection: "column",
              zIndex: 1000,
              overflow: "hidden"
            }}
          >
            {/* Sidebar Header */}
            <div style={{ background: "var(--gradient-slate)", padding: "1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", color: "white" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Bot size={20} color="white" />
                </div>
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: 0 }}>AI Assistant</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4ade80" }} />
                    <p style={{ fontSize: "0.7rem", margin: 0, opacity: 0.8 }}>Ready to help</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={toggleChat} 
                style={{ background: "var(--surface)", border: "none", color: "white", width: "32px", height: "32px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div style={{ flex: 1, padding: "1.5rem", overflowY: "auto", display: "flex", flexDirection: "column", gap: "1rem", background: "rgba(248, 235, 255, 0.05)" }}>
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, x: msg.role === "user" ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start" }}
                >
                  <div style={{
                    maxWidth: "90%",
                    padding: "0.85rem 1.1rem",
                    borderRadius: "16px",
                    borderBottomRightRadius: msg.role === "user" ? "2px" : "16px",
                    borderBottomLeftRadius: msg.role === "bot" ? "2px" : "16px",
                    background: msg.role === "user" ? "var(--slate)" : "white",
                    color: msg.role === "user" ? "white" : "var(--midnight)",
                    fontSize: "0.9rem",
                    lineHeight: 1.5,
                    boxShadow: "0 2px 12px color-mix(in srgb, var(--midnight) 4%, transparent)",
                    border: msg.role === "bot" ? "1.5px solid var(--sage)" : "none"
                  }}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isThinking && <ThinkingDots />}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} style={{ padding: "1.25rem", background: "var(--surface)", borderTop: "1.5px solid rgba(10,31,110,0.05)", display: "flex", gap: "0.75rem" }}>
              <input
                type="text"
                placeholder="Message assistant..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: "0.85rem 1.25rem",
                  borderRadius: "14px",
                  border: "1.5px solid var(--sage)",
                  outline: "none",
                  fontSize: "0.95rem",
                  color: "var(--slate)"
                }}
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "14px",
                  background: input.trim() && !isThinking ? "var(--gradient-arctic)" : "var(--willow)",
                  color: "var(--slate)",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}
              >
                <Send size={20} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Action Capsule (Toggle) */}
      <motion.div 
        animate={{ 
          right: isChatOpen ? "calc(30% + 2rem)" : "2rem" 
        }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        style={{ position: "fixed", bottom: "2rem", zIndex: 1100 }}
      >
        <div 
          className="glass" 
          style={{ 
            display: "flex", 
            borderRadius: "999px", 
            overflow: "hidden", 
            border: "1.5px solid color-mix(in srgb, var(--midnight) 12%, transparent)",
            boxShadow: "0 10px 30px color-mix(in srgb, var(--midnight) 15%, transparent)",
            background: "var(--surface)",
            width: "160px",
            height: "44px"
          }}
        >
          <a href="#home" style={{ flex: 0.4, display: "flex", alignItems: "center", justifyContent: "center", borderRight: "1.5px solid color-mix(in srgb, var(--midnight) 8%, transparent)", color: "var(--midnight)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
          </a>
          <motion.div 
            onClick={toggleChat}
            style={{
              flex: 0.6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              background: isChatOpen ? "var(--brand-red)" : "linear-gradient(135deg, var(--midnight) 0%, #1e3a8a 100%)",
              color: "white"
            }}
          >
            {isChatOpen ? <X size={20} /> : (
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase" }}>Ask IA</span>
                <Bot size={16} />
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
