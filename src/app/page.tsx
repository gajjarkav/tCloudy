"use client";

import Footer from "@/components/Footer";
import Products from "@/components/Products";
import Typewriter from "@/components/Typewriter";
import IndustryTabs from "@/components/IndustryTabs";
import WhatIsICloudy from "@/components/WhatIsICloudy";
import ComparisonTable from "@/components/ComparisonTable";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import Link from "next/link";
import { Zap, Shield, Globe, Activity } from "lucide-react";
import { motion } from "framer-motion";

const brandify = (text: string) => {
  return text.split(/(iCloudy)/g).map((part, idx) => part === "iCloudy" ? <span key={idx}><span className="brand-i">i</span>Cloudy</span> : part);
};

const features = [
  { title: "Edge Speed", icon: <Zap size={32} />, desc: "Sub-100ms delivery globally" },
  { title: "99.9% Uptime", icon: <Activity size={32} />, desc: "Enterprise-grade SLA" },
  { title: "Global CDN", icon: <Globe size={32} />, desc: "150+ countries covered" },
  { title: "Secure SDK", icon: <Shield size={32} />, desc: "End-to-end encrypted" },
];

const pricing = [
  { plan: "Starter", price: "$0", desc: "Perfect for testing", features: ["1,000 Messages/mo", "Basic Support", "Standard Nodes", "1 API Key"] },
  { plan: "Business", price: "$49", desc: "For scaling teams", features: ["Unlimited Messages", "24/7 Priority Support", "Dedicated Nodes", "Advanced Analytics", "5 API Keys"], popular: true },
  { plan: "Enterprise", price: "Custom", desc: "For large organizations", features: ["Global Scale", "White-label", "Custom SLA", "Unlimited API Keys"] },
];

const tickerItems = [
  "Cloud SMS", "Smart Care", "Data Bridge", "AI Chatbot", "Global CDN", "Bulk Messaging",
  "Target SMS", "Cloud Messaging", "iCloudy Connect", "API Access", "NLU Core", "CRM Sync",
];

// Reusable animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" as const },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, delay: i * 0.1, ease: "backOut" as const },
  }),
};

export default function Home() {
  return (
    <main>
      {/* ── HERO ── */}
      <section id="home" className="section-container" style={{
        paddingTop: "8rem",
        paddingBottom: "6rem",
        position: "relative",
        background: "var(--background)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}>
        <div className="hero-pattern" />
        <div className="hero-glow" />
        <div className="hero-glow-2" />

        <div className="grid-2" style={{ alignItems: "center", position: "relative", zIndex: 1 }}>
          {/* Hero left — fade up on load */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "color-mix(in srgb, var(--arctic) 15%, transparent)", border: "1px solid color-mix(in srgb, var(--arctic) 30%, transparent)", borderRadius: "9999px", padding: "0.3rem 1rem", marginBottom: "1.5rem" }}>
              <span className="pulse-dot" />
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--teal)", letterSpacing: "0.06em" }}>AI-POWERED CLOUD MESSAGING</span>
            </div>
            <h1 className="heading-xl" style={{ textAlign: "left", marginBottom: "1.25rem", fontSize: "clamp(2.8rem, 6vw, 4.5rem)" }}>
              Cloud Messaging
              <br />
              <Typewriter />
            </h1>
            <p style={{ color: "var(--eucalyptus)", fontSize: "clamp(1rem, 2vw, 1.2rem)", maxWidth: "480px", marginBottom: "2.5rem", lineHeight: 1.75 }}>
              Experience {brandify("iCloudy")}: the most performance-driven, AI-powered toolkit for distributed teams and high-growth platforms.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="capsule-button" style={{ color: "beige", padding: "0.85rem 2rem", fontSize: "1rem", fontWeight: 700 }}>
                Get Started Now →
              </motion.button>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ background: "transparent", color: "var(--slate)", border: "1.5px solid var(--sage)", padding: "0.85rem 2rem", borderRadius: "9999px", fontWeight: 600, cursor: "pointer", fontSize: "1rem", transition: "all 0.3s ease" }}>
                Read Docs
              </motion.button>
            </div>
          </motion.div>

          {/* Hero right — slide in from right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            style={{ position: "relative", width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <div style={{ position: "absolute", inset: "-20px", background: "radial-gradient(circle, color-mix(in srgb, var(--arctic) 20%, transparent) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
            <img
              src="/base.jpeg"
              alt="iCloudy Interface"
              style={{ width: "100%", height: "auto", borderRadius: "20px", display: "block", boxShadow: "0 30px 80px color-mix(in srgb, var(--slate) 18%, transparent)", border: "1px solid var(--sage)" }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── SCROLLING TICKER ── */}
      <div className="ticker-band">
        <div className="ticker-inner">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem" }}>
              <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--surface)", display: "inline-block", flexShrink: 0 }} />
              {brandify(item)}
            </span>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS ── */}
      <Products />

      {/* ── WHY ICLOUDY (Features) ── */}
      <section id="features" className="section-container" style={{ minHeight: "auto", padding: "5rem 1.5rem", background: "var(--background)" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--teal)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem", display: "block" }}>Why Choose Us</span>
          <h2 className="heading-xl" style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: 0 }}>Why {brandify("iCloudy")}?</h2>
        </motion.div>

        <div className="unified-features-capsule" style={{
          maxWidth: "1200px",
          margin: "0 auto",
          background: "var(--surface)",
          backdropFilter: "blur(12px)",
          borderRadius: "32px",
          border: "1.5px solid var(--sage)",
          boxShadow: "0 20px 50px color-mix(in srgb, var(--slate) 8%, transparent)",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          overflow: "hidden"
        }}>
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              style={{
                textAlign: "center",
                padding: "3.5rem 3.5rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "default",
                position: "relative",
                borderRight: i !== features.length - 1 ? "1.5px solid var(--sage)" : "none",
                transition: "background 0.3s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "color-mix(in srgb, var(--arctic) 10%, transparent)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            >
              <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "color-mix(in srgb, var(--arctic) 20%, transparent)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "var(--teal)" }}>
                {f.icon}
              </div>
              <h4 style={{ fontWeight: 800, fontSize: "1.05rem", color: "var(--slate)", marginBottom: "0.5rem" }}>{f.title}</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--eucalyptus)", lineHeight: 1.5 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── WHAT IS ICLOUDY (Dark Navy Section) ── */}
      <WhatIsICloudy />

      {/* ── COMPARISON TABLE ── */}
      <ComparisonTable />

      {/* ── ANALYTICS DASHBOARD ── */}
      <AnalyticsDashboard />

      {/* ── PRICING ── */}
      <section id="pricing" className="section-container" style={{ background: "var(--background)" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--teal)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem", display: "block" }}>Transparent Pricing</span>
          <h2 className="heading-xl" style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: 0 }}>Simple, Fair Pricing</h2>
        </motion.div>

        <div className="grid-3" style={{ alignItems: "center" }}>
          {pricing.map((p, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={!p.popular ? { y: -6 } : {}}
              className="pricing-tier"
              style={{
                background: p.popular ? "var(--gradient-slate)" : "var(--surface)",
                color: p.popular ? "white" : "var(--slate)",
                borderRadius: "28px",
                padding: "2.5rem 2rem",
                border: p.popular ? "1px solid var(--arctic)" : "1px solid var(--sage)",
                boxShadow: p.popular ? "0 40px 80px color-mix(in srgb, var(--slate) 25%, transparent)" : "0 4px 24px color-mix(in srgb, var(--slate) 5%, transparent)",
                transform: p.popular ? "scale(1.06)" : "scale(1)",
                transition: "transform 0.3s ease",
              }}
            >
              <div style={{ marginBottom: "2rem" }}>
                {p.popular && <span className="badge-pro">MOST POPULAR</span>}
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.25rem" }}>{p.plan}</h3>
                <p style={{ fontSize: "0.9rem", opacity: 0.6, marginBottom: "1.5rem" }}>{p.desc}</p>
                <div style={{ fontSize: "3rem", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1, marginBottom: "2rem", color: p.popular ? "#ffffff" : "var(--slate)" }}>
                  {p.price}
                  {p.price !== "Custom" && <span style={{ fontSize: "1rem", fontWeight: 500, opacity: 0.6 }}>/mo</span>}
                </div>
                <ul style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {p.features.map((f, j) => (
                    <li key={j} style={{ fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.6rem", opacity: 0.85 }}>
                      <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: p.popular ? "color-mix(in srgb, var(--arctic) 20%, transparent)" : "color-mix(in srgb, var(--slate) 8%, transparent)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", color: p.popular ? "var(--arctic)" : "var(--slate)", flexShrink: 0 }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="capsule-button"
                style={{ width: "100%", padding: "0.9rem", marginTop: "1.5rem", background: p.popular ? "var(--gradient-arctic)" : "var(--gradient-slate)", color: p.popular ? "var(--slate)" : "white", boxShadow: p.popular ? "0 8px 20px color-mix(in srgb, var(--arctic) 30%, transparent)" : "0 8px 20px color-mix(in srgb, var(--slate) 25%, transparent)" }}
              >
                Choose {p.plan}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── BLOG ── */}
      <section id="blog" className="section-container" style={{ background: "var(--background)", minHeight: "auto", padding: "5rem 1.5rem" }}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--teal)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem", display: "block" }}>Insights</span>
          <h2 className="heading-xl" style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: 0 }}>Latest From Blog</h2>
        </motion.div>

        <div className="grid-3">
          {[
            { tag: "Product", title: "Scaling iCloudy to 1M+ Concurrent Nodes", excerpt: "How we re-engineered our global CDN to support the next generation of cloud messaging at scale and ensure zero-latency delivery.", date: "April 5, 2024" },
            { tag: "Strategy", title: "How Bulk SMS Outperforms Email in 2024", excerpt: "A deep dive into open rates, click-through rates, and conversion across modern messaging channels and B2B workflows.", date: "April 8, 2024" },
            { tag: "Guide", title: "Building a B2B Lead Qualification Bot", excerpt: "Step-by-step — how to configure iCloudy's NLU engine to qualify inbound leads automatically using our latest AI models.", date: "April 10, 2024" },
          ].map((post, i) => (
            <motion.div
              key={i}
              initial="initial"
              whileHover="hover"
              style={{ perspective: "1200px", height: "420px", cursor: "pointer" }}
            >
              <motion.div
                variants={{
                  initial: { rotateY: 0 },
                  hover: { rotateY: 180 }
                }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                style={{
                  width: "100%",
                  height: "100%",
                  position: "relative",
                  transformStyle: "preserve-3d"
                }}
              >
                {/* ── CARD FRONT ── */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                  background: "var(--surface)",
                  borderRadius: "32px",
                  border: "1.5px solid var(--sage)",
                  boxShadow: "0 15px 40px color-mix(in srgb, var(--slate) 6%, transparent)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column"
                }}>
                  {/* Top 40% Image Blend */}
                  <div style={{
                    height: "40%",
                    position: "relative",
                    overflow: "hidden"
                  }}>
                    <img
                      src="/base.jpeg"
                      alt={post.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block"
                      }}
                    />
                    <span style={{ position: "absolute", top: "1.5rem", left: "1.5rem", background: "var(--teal)", color: "white", fontSize: "0.65rem", fontWeight: 700, padding: "0.3rem 0.8rem", borderRadius: "9999px", textTransform: "uppercase", zIndex: 1 }}>{post.tag}</span>
                    {/* The Blend Gradient */}
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "60px", background: "linear-gradient(to bottom, transparent, var(--surface))", zIndex: 1 }} />
                  </div>

                  {/* Bottom 60% Content */}
                  <div style={{ padding: "1.75rem", flex: 1, display: "flex", flexDirection: "column" }}>
                    <span style={{ fontSize: "0.78rem", color: "var(--willow)", fontWeight: 600 }}>{post.date}</span>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0.75rem 0", color: "var(--slate)", lineHeight: 1.35 }}>{brandify(post.title)}</h3>
                    <div style={{ marginTop: "auto" }}>
                      <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--teal)", borderBottom: "1.5px solid var(--teal)", paddingBottom: "2px" }}>
                        View More →
                      </span>
                    </div>
                  </div>
                </div>

                {/* ── CARD BACK ── */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  background: "var(--gradient-slate)",
                  color: "white",
                  borderRadius: "32px",
                  border: "1.5px solid var(--arctic)",
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  boxShadow: "0 30px 60px rgba(0,0,0,0.2)"
                }}>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: "1.25rem", color: "var(--arctic)", lineHeight: 1.3 }}>{brandify(post.title)}</h3>
                  <p style={{ fontSize: "0.95rem", lineHeight: 1.7, opacity: 0.85, marginBottom: "2rem" }}>{brandify(post.excerpt)}</p>
                  <div style={{ marginTop: "auto" }}>
                    <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--arctic)", borderBottom: "1.5px solid var(--arctic)", paddingBottom: "2px" }}>
                      Read More →
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section id="contact-us" style={{ background: "var(--gradient-slate)", padding: "6rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-100px", right: "-100px", width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, color-mix(in srgb, var(--arctic) 10%, transparent) 0%, transparent 70%)", pointerEvents: "none" }} />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{ maxWidth: "700px", textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--arctic)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1rem", display: "block" }}
          >
            Get Started Today
          </motion.span>
          <h2 style={{ fontSize: "clamp(2.2rem, 6vw, 3.5rem)", fontWeight: 900, color: "white", marginBottom: "1.25rem", letterSpacing: "-0.04em", lineHeight: 1.15 }}>
            Ready to Scale Your<br />
            <span style={{ color: "var(--arctic)" }}>Cloud Messaging?</span>
          </h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.65)", marginBottom: "2.5rem", lineHeight: 1.75 }}>
            Join thousands of developers building the future of messaging and cloud infrastructure on {brandify("iCloudy")}.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
          >
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="capsule-button" style={{ background: "var(--gradient-arctic)", color: "var(--slate)", padding: "0.9rem 2.25rem", fontSize: "1rem", fontWeight: 700 }}>
              Contact Sales →
            </motion.button>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ background: "rgba(255,255,255,0.08)", color: "white", border: "1.5px solid rgba(255,255,255,0.15)", padding: "0.9rem 2.25rem", borderRadius: "9999px", fontWeight: 600, cursor: "pointer", fontSize: "1rem" }}>
              Join Community
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* ── INDUSTRY TABS ── */}
      <IndustryTabs />

      <style jsx>{`
        @media (max-width: 1024px) {
          .unified-features-capsule {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .unified-features-capsule > div:nth-child(2) {
            border-right: none !important;
          }
          .unified-features-capsule > div:nth-child(3),
          .unified-features-capsule > div:nth-child(4) {
             border-top: 1.5px solid var(--sage) !important;
          }
        }
        @media (max-width: 640px) {
          .unified-features-capsule {
            grid-template-columns: 1fr !important;
          }
          .unified-features-capsule > div {
            border-right: none !important;
            border-bottom: 1.5px solid var(--sage) !important;
          }
          .unified-features-capsule > div:last-child {
            border-bottom: none !important;
          }
        }
      `}</style>

      <Footer />
    </main>
  );
}
