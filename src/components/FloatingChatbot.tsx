"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot } from "lucide-react";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", content: "Hi there! Welcome to iCloudy. How can I help you scale your cloud messaging today?" }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");

    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "bot", content: "Thanks for reaching out! Since this is a demo, I am just a mock bot. But our team would love to assist you soon!" }]);
    }, 1000);
  };

  return (
    <div style={{ position: "fixed", bottom: "2rem", right: "2rem", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "1rem", zIndex: 100 }}>
      {/* Back to Top */}
      <a href="#home" style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        background: "#0a1f6e",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 12px rgba(10,31,110,0.4)",
        cursor: "pointer",
        textDecoration: "none"
      }} aria-label="Back to Top">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
      </a>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{
              position: "absolute",
              bottom: "75px",
              right: "0",
              width: "350px",
              height: "500px",
              background: "white",
              borderRadius: "24px",
              boxShadow: "0 20px 50px rgba(10,31,110,0.25)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              border: "1px solid rgba(10,31,110,0.08)",
            }}
          >
            {/* Header */}
            <div style={{ background: "linear-gradient(135deg, #071550 0%, #0a1f6e 100%)", padding: "1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", color: "white" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Bot size={20} color="white" />
                </div>
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>iCloudy Assistant</h3>
                  <p style={{ fontSize: "0.75rem", margin: 0, opacity: 0.75 }}>Online & ready to help</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "white", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 0.2s" }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Area */}
            <div style={{ flex: 1, padding: "1.25rem", overflowY: "auto", display: "flex", flexDirection: "column", gap: "1rem", background: "#f5f7fc" }}>
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start" }}
                >
                  <div style={{
                    maxWidth: "85%",
                    padding: "0.85rem 1rem",
                    borderRadius: "16px",
                    borderBottomRightRadius: msg.role === "user" ? "4px" : "16px",
                    borderBottomLeftRadius: msg.role === "bot" ? "4px" : "16px",
                    background: msg.role === "user" ? "#0a1f6e" : "white",
                    color: msg.role === "user" ? "white" : "#0a1f6e",
                    fontSize: "0.9rem",
                    lineHeight: 1.5,
                    boxShadow: "0 2px 10px rgba(10,31,110,0.06)",
                    border: msg.role === "bot" ? "1px solid rgba(10,31,110,0.05)" : "none"
                  }}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} style={{ padding: "1rem", background: "white", borderTop: "1px solid rgba(10,31,110,0.08)", display: "flex", gap: "0.6rem", alignItems: "center" }}>
              <input
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: "0.85rem 1.25rem",
                  borderRadius: "9999px",
                  border: "1.5px solid rgba(10,31,110,0.15)",
                  outline: "none",
                  fontSize: "0.95rem",
                  color: "#0a1f6e",
                  transition: "border-color 0.2s"
                }}
                onFocus={(e) => e.target.style.borderColor = "#0a1f6e"}
                onBlur={(e) => e.target.style.borderColor = "rgba(10,31,110,0.15)"}
              />
              <button
                type="submit"
                disabled={!input.trim()}
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "50%",
                  background: input.trim() ? "#e82030" : "#eef1f8",
                  color: input.trim() ? "white" : "rgba(10,31,110,0.4)",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: input.trim() ? "pointer" : "default",
                  transition: "all 0.2s",
                  boxShadow: input.trim() ? "0 4px 12px rgba(232,32,48,0.3)" : "none"
                }}
              >
                <Send size={18} style={{ marginLeft: "2px" }} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.div 
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "white",
          boxShadow: "0 8px 24px rgba(10,31,110,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          border: isOpen ? "1px solid rgba(232,32,48,0.2)" : "1px solid rgba(10,31,110,0.08)",
        }}
      >
        {isOpen ? (
          <X size={24} color="#e82030" />
        ) : (
          <div style={{ fontSize: "0.6rem", fontWeight: 900, color: "#e82030", textAlign: "center", lineHeight: 1 }}>
            ☁️<br/>icloudy
          </div>
        )}
      </motion.div>
    </div>
  );
}
