"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Megaphone, ShoppingCart, Heart, Home, Users, Briefcase, Utensils, Plane, Store } from "lucide-react";

const industries = [
  { name: "Marketing Agencies", icon: Megaphone },
  { name: "Ecommerce", icon: ShoppingCart },
  { name: "Non Profits", icon: Heart },
  { name: "Real Estate", icon: Home },
  { name: "Religious Organizations", icon: Users },
  { name: "Recruitment and Staffing", icon: Briefcase },
  { name: "Restaurants", icon: Utensils },
  { name: "Travel Agencies", icon: Plane },
  { name: "Retail Businesses", icon: Store },
];

export default function IndustryTabs() {
  const [active, setActive] = useState(industries[0].name);
  const ActiveIcon = industries.find(i => i.name === active)?.icon || Megaphone;

  return (
    <section style={{ background: "var(--background)", padding: "6rem 1.5rem", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ maxWidth: "1100px", width: "100%", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--teal)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Use Cases</span>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, color: "var(--slate)", marginTop: "0.75rem", letterSpacing: "-0.03em" }}>
            How Business can use{" "}
            <span style={{ color: "var(--teal)" }}>i</span>Cloudy for
            <br />Communication?
          </h2>
        </div>

        {/* Tab Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.6rem", marginBottom: "3.5rem" }}>
          {industries.map((industry) => (
            <motion.button
              key={industry.name}
              onClick={() => setActive(industry.name)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "0.55rem 1.5rem",
                borderRadius: "9999px",
                border: active === industry.name ? "1px solid transparent" : "1.5px solid var(--sage)",
                background: active === industry.name ? "var(--gradient-slate)" : "var(--surface)",
                color: active === industry.name ? "white" : "var(--slate)",
                fontWeight: 600,
                fontSize: "0.855rem",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                boxShadow: active === industry.name ? "0 8px 20px color-mix(in srgb, var(--slate) 30%, transparent)" : "0 2px 8px color-mix(in srgb, var(--slate) 4%, transparent)",
              }}
            >
              {industry.name}
            </motion.button>
          ))}
        </div>

        {/* Content */}
        <div style={{ display: "flex", gap: "4rem", alignItems: "flex-start", flexWrap: "wrap", justifyContent: "center" }}>
          {/* Icon Visual */}
          <div style={{
            flex: "1 1 280px",
            minHeight: "280px",
            background: "var(--surface)",
            border: "1px solid var(--sage)",
            borderRadius: "28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 20px 50px color-mix(in srgb, var(--slate) 8%, transparent)",
          }}>
            {/* Decorative shapes */}
            <div style={{ position: "absolute", width: "180px", height: "180px", background: "radial-gradient(circle, color-mix(in srgb, var(--arctic) 15%, transparent) 0%, transparent 70%)", top: "-30px", right: "-30px", borderRadius: "50%" }} />
            <div style={{ position: "absolute", width: "120px", height: "120px", background: "radial-gradient(circle, color-mix(in srgb, var(--pink) 10%, transparent) 0%, transparent 70%)", bottom: "20px", left: "20px", borderRadius: "50%" }} />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.7, rotate: 15 }}
                transition={{ duration: 0.35, type: "spring", stiffness: 200 }}
                style={{ color: "var(--slate)", zIndex: 1 }}
              >
                <ActiveIcon size={110} strokeWidth={1} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Text content */}
          <div style={{ flex: "2 1 380px", paddingTop: "1rem" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <h3 style={{ fontSize: "1.9rem", fontWeight: 800, marginBottom: "1.25rem", color: "var(--slate)", letterSpacing: "-0.03em" }}>
                  {active} <span style={{ color: "var(--teal)" }}>Strategies</span>
                </h3>
                <p style={{ fontSize: "1.05rem", lineHeight: 1.85, color: "var(--eucalyptus)", marginBottom: "2rem" }}>
                  Advertising and marketing agencies have to regularly promote products and services. Earlier they relied on traditional marketing methods, but now those methods have become obsolete — Cloud Messaging has you covered with Bulk and Target SMS Service. Bulk SMS allows a company to engage directly with their customers, which is something no other media can offer. Read more about how {active.toLowerCase()} can use Cloud Messaging services to maximize mobile marketing returns.
                </p>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  style={{ color: "var(--teal)", fontWeight: 700, fontSize: "1.05rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
                >
                  Read more →
                </motion.a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
