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
    <h2 className="heading-xl" style={{ fontSize: "3.5rem", marginBottom: "2rem" }}>
      {displayedText}
      {!complete && <span className="typewriter-cursor" />}
    </h2>
  );
};

export default function WhatIsICloudy() {
  return (
    <section className="section-container" style={{ minHeight: "50vh", padding: "4rem 1.5rem" }}>
      <div style={{ maxWidth: "1000px", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <TypewriterTitle text="What is iCloudy?" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
          style={{ position: "relative" }}
        >
          <p style={{ fontSize: "1.25rem", lineHeight: 1.8, color: "var(--foreground)", opacity: 0.85, fontWeight: 400 }}>
            iCloudy is an <span style={{ fontWeight: 700, color: "var(--color-active)" }}>AI-powered Intelligent Chatbot Platform</span> developed by Cloud Ladder 
            Consulting, built specifically to enhance B2B sales, customer service, and lead 
            qualification experiences. It blends natural language understanding, domain-specific 
            training, and CRM integration into a single plug-and-play solution that transforms how 
            businesses interact with prospects and customers.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "3rem", marginTop: "4rem" }}>
             {[
               { icon: <Bot size={32} />, label: "AI Chatbot" },
               { icon: <Cpu size={32} />, label: "NLU Core" },
               { icon: <Database size={32} />, label: "CRM Sync" },
               { icon: <Zap size={32} />, label: "Plug & Play" },
             ].map((item, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: 2 + (idx * 0.2), duration: 0.5 }}
                 style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}
               >
                 <div style={{ color: "var(--color-active)", opacity: 0.7 }}>{item.icon}</div>
                 <span style={{ fontSize: "0.8rem", fontWeight: 600, opacity: 0.5, letterSpacing: "1px", textTransform: "uppercase" }}>{item.label}</span>
               </motion.div>
             ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
