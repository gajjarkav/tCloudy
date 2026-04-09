"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Bot, Cpu, Zap, Database } from "lucide-react";

const TypewriterTitle = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i === text.length) {
        setComplete(true);
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: "2rem", color: "#ffffff" }}>
      {displayedText}
      {!complete && <span className="typewriter-cursor" />}
    </h2>
  );
};

const stats = [
  { value: "10M+", label: "Messages Sent" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "150+", label: "Countries" },
];

export default function WhatIsICloudy() {
  return (
    <section style={{ background: "linear-gradient(135deg, #071550 0%, #0a1f6e 100%)", width: "100%", padding: "5rem 1.5rem", position: "relative", overflow: "hidden" }}>
      {/* Background decoration */}
      <div style={{ position: "absolute", top: "-100px", right: "-100px", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(232,32,48,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-80px", left: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        {/* Left — Dark card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(232,32,48,0.15)", border: "1px solid rgba(232,32,48,0.3)", borderRadius: "9999px", padding: "0.3rem 1rem", marginBottom: "1.5rem" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#e82030", display: "inline-block" }} />
            <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#e82030", textTransform: "uppercase", letterSpacing: "0.07em" }}>About iCloudy</span>
          </div>

          <TypewriterTitle text="What is iCloudy?" />

          <p style={{ fontSize: "1.1rem", lineHeight: 1.85, color: "rgba(255,255,255,0.72)", fontWeight: 400, marginBottom: "2.5rem" }}>
            iCloudy is an <span style={{ fontWeight: 700, color: "#e82030" }}>AI-powered Intelligent Chatbot Platform</span> developed by Cloud Ladder Consulting, built specifically to enhance B2B sales, customer service, and lead qualification experiences.
          </p>

          {/* Icon strip */}
          <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            {[
              { icon: <Bot size={28} />, label: "AI Chatbot" },
              { icon: <Cpu size={28} />, label: "NLU Core" },
              { icon: <Database size={28} />, label: "CRM Sync" },
              { icon: <Zap size={28} />, label: "Plug & Play" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}
              >
                <div style={{ color: "#e82030", opacity: 0.9 }}>{item.icon}</div>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "rgba(255,255,255,0.5)", letterSpacing: "1px", textTransform: "uppercase" }}>{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right — Stats */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
              style={{
                background: i === 0 ? "rgba(232,32,48,0.12)" : "rgba(255,255,255,0.04)",
                border: i === 0 ? "1px solid rgba(232,32,48,0.3)" : "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "2rem 2.5rem",
                display: "flex",
                alignItems: "center",
                gap: "1.5rem",
                cursor: "default",
                transition: "transform 0.3s ease",
              }}
            >
              <div style={{ width: "6px", height: "52px", borderRadius: "99px", background: i === 0 ? "#e82030" : "rgba(255,255,255,0.15)", flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: "2.8rem", fontWeight: 900, color: i === 0 ? "#e82030" : "#ffffff", letterSpacing: "-0.04em", lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.5)", marginTop: "0.4rem", fontWeight: 500 }}>{s.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}
