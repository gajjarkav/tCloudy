"use client";

import { motion } from "framer-motion";
import { useChat } from "@/context/ChatContext";
import FloatingChatbot from "@/components/FloatingChatbot";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { isChatOpen } = useChat();

  return (
    <div style={{ display: "flex", width: "100%", minHeight: "100vh", overflowX: "hidden" }}>
      {/* Main Content Area */}
      <motion.main
        animate={{ 
          width: isChatOpen ? "70%" : "100%",
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
        style={{ 
          position: "relative",
          zIndex: 1,
          left: 0,
          background: "var(--background)",
          overflowX: "hidden"
        }}
      >
        {children}
      </motion.main>

      {/* Sidebar Assistant Space */}
      <FloatingChatbot />
    </div>
  );
}
