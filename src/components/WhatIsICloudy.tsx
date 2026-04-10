"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Bot, Cpu, Zap, Database } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stats = [
  { value: "10M+", label: "Messages Sent" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "150+", label: "Countries" },
];

export default function WhatIsICloudy() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const introCharsRef = useRef<HTMLParagraphElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);
  const statsRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Create a timeline for the entire section pinning 
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%", // Longer pin for more detail
          pin: true,
          scrub: 1.5, // Smoother scrub
          anticipatePin: 1,
        }
      });

      // 1. INTRO TEXT REVEAL (Left)
      if (introCharsRef.current) {
        const chars = introCharsRef.current.querySelectorAll(".intro-char");
        tl.fromTo(chars, 
          { opacity: 0.1, color: "rgba(255,255,255,0.05)" }, 
          { opacity: 1, color: "rgba(255,255,255,0.8)", stagger: 0.1, duration: 2 },
          0
        );
      }

      // 2. ICONS ELASTIC POP (Left)
      if (iconsRef.current) {
        const iconItems = iconsRef.current.querySelectorAll(".icon-item");
        tl.fromTo(iconItems,
          { scale: 0, opacity: 0, y: 20 },
          { scale: 1, opacity: 1, y: 0, stagger: 0.2, ease: "back.out(1.7)", duration: 1 },
          "-=1"
        );
      }

      // 3. STATS NUMERIC COUNT-UP (Right)
      statsRefs.current.forEach((ref, index) => {
        if (!ref) return;
        
        const valueDisplay = ref.querySelector(".stat-value-display");
        const labelChars = ref.querySelectorAll(".label-char");
        const divider = ref.querySelector(".divider-line");
        const targetValue = stats[index].value;
        const numericTarget = parseFloat(targetValue.replace(/[^\d.]/g, ''));
        const suffix = targetValue.replace(/[\d.]/g, '');

        const obj = { val: 0 };

        // Animate divider
        tl.fromTo(divider, { scaleY: 0 }, { scaleY: 1, duration: 0.5 }, index === 0 ? 0.5 : `+=0.2`);

        // Count up numbers
        tl.to(obj, {
          val: numericTarget,
          duration: 1.5,
          ease: "power2.out",
          onUpdate: () => {
            if (valueDisplay) {
              // Handle decimals for 99.9%
              const formattedVal = numericTarget % 1 === 0 ? Math.floor(obj.val) : obj.val.toFixed(1);
              valueDisplay.textContent = `${formattedVal}${suffix}`;
            }
          }
        }, "-=0.3");

        // Reveal labels
        tl.fromTo(labelChars,
          { opacity: 0, y: 10 },
          { opacity: 0.6, y: 0, stagger: 0.05, duration: 0.8 },
          "-=1"
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Helper to wrap text in spans for GSAP
  const renderChars = (text: string, className: string) => {
    return text.split("").map((char, i) => {
      const cls = (i === 0 && text.startsWith("iCloudy")) ? `${className} brand-i` : className;
      return (
        <span key={i} className={cls}>
          {char}
        </span>
      );
    });
  };

  return (
    <section 
      ref={sectionRef} 
      style={{ 
        background: "var(--gradient-slate)", 
        width: "100%", 
        minHeight: "100vh", 
        display: "flex", 
        alignItems: "center", 
        padding: "5rem 1.5rem", 
        position: "relative", 
        overflow: "hidden" 
      }}
    >
      {/* Background decoration */}
      <div style={{ position: "absolute", top: "-100px", right: "-100px", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--pink) 12%, transparent) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-80px", left: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--arctic) 10%, transparent) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div ref={containerRef} style={{ maxWidth: "1100px", margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        {/* Left — Content */}
        <div style={{ position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "color-mix(in srgb, var(--brand-red) 12%, transparent)", border: "1px solid color-mix(in srgb, var(--brand-red) 25%, transparent)", borderRadius: "9999px", padding: "0.3rem 1rem", marginBottom: "1.5rem" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--brand-red)", display: "inline-block" }} />
            <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--brand-red)", textTransform: "uppercase", letterSpacing: "0.07em" }}>About iCloudy</span>
          </div>

          <h2 style={{ fontSize: "clamp(2.5rem, 6vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.04em", marginBottom: "2rem", color: "#ffffff" }}>
            What is <span style={{ color: "var(--brand-red)" }}>i</span>Cloudy?
          </h2>

          <p ref={introCharsRef} style={{ fontSize: "1.1rem", lineHeight: 1.85, color: "rgba(255,255,255,0.72)", fontWeight: 400, marginBottom: "2.5rem" }}>
            {renderChars("iCloudy is an AI-powered Intelligent Chatbot Platform developed by Cloud Ladder Consulting, built specifically to enhance B2B sales, customer service, and lead qualification experiences.", "intro-char")}
          </p>

          {/* Icon strip */}
          <div ref={iconsRef} style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            {[
              { icon: <Bot size={28} />, label: "AI Chatbot" },
              { icon: <Cpu size={28} />, label: "NLU Core" },
              { icon: <Database size={28} />, label: "CRM Sync" },
              { icon: <Zap size={28} />, label: "Plug & Play" },
            ].map((item, idx) => (
              <div key={idx} className="icon-item" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                <div style={{ color: "var(--arctic)", opacity: 0.9 }}>{item.icon}</div>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "rgba(255,255,255,0.5)", letterSpacing: "1px", textTransform: "uppercase" }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Unified Stats Capsule */}
        <div 
          className="glass"
          style={{ 
            display: "flex", 
            flexDirection: "column", 
            background: "rgba(255,255,255,0.03)", 
            borderRadius: "32px", 
            border: "1.5px solid rgba(255,255,255,0.08)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.15)",
            overflow: "hidden"
          }}
        >
          {stats.map((s, i) => (
            <div 
              key={i}
              ref={el => { statsRefs.current[i] = el; }}
              style={{
                padding: "2.5rem 3rem",
                display: "flex",
                alignItems: "center",
                gap: "2rem",
                borderBottom: i !== stats.length - 1 ? "1.5px solid rgba(255,255,255,0.06)" : "none",
                position: "relative"
              }}
            >
              <div 
                className="divider-line"
                style={{ 
                  width: "5px", 
                  height: "50px", 
                  borderRadius: "99px", 
                  background: "var(--surface)", 
                  flexShrink: 0,
                  transformOrigin: "top"
                }} 
              />
              <div>
                <div className="stat-value-display" style={{ fontSize: "3.2rem", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1, color: "white" }}>
                  0{s.value.replace(/[\d.]/g, '')}
                </div>
                <div style={{ fontSize: "0.95rem", marginTop: "0.5rem", fontWeight: 500, letterSpacing: "0.02em" }}>
                  {renderChars(s.label, "label-char")}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          div[ref="containerRef"] {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
          section {
            min-height: auto !important;
            padding: 5rem 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
