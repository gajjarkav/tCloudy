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

  // Helper to get active icon
  const ActiveIcon = industries.find(i => i.name === active)?.icon || Megaphone;

  return (
    <section className="section-container" style={{ padding: "6rem 1.5rem" }}>
      <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, textAlign: "center", marginBottom: "3rem" }}>
        How Business can use <span style={{ color: "#e11d48" }}>i</span>Cloudy for<br />Communication?
      </h2>

      {/* Tabs Menu */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem", maxWidth: "1000px", marginBottom: "4rem" }}>
        {industries.map((industry) => (
          <button
            key={industry.name}
            onClick={() => setActive(industry.name)}
            style={{
              padding: "0.6rem 1.75rem",
              borderRadius: "9999px",
              border: active === industry.name ? "1px solid transparent" : "1px solid var(--nav-border)",
              background: active === industry.name ? "var(--gradient-btn)" : "white",
              color: active === industry.name ? "white" : "var(--foreground)",
              fontWeight: 600,
              fontSize: "0.85rem",
              cursor: "pointer",
              transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
              boxShadow: active === industry.name ? "0 10px 25px rgba(30, 0, 80, 0.25)" : "0 2px 10px rgba(0,0,0,0.02)",
            }}
          >
            {industry.name}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div style={{ maxWidth: "1000px", width: "100%", display: "flex", gap: "4rem", alignItems: "flex-start", flexWrap: "wrap", justifyContent: "center" }}>
        {/* Left Side: SVG / Art */}
        <div style={{ flex: "1 1 300px", minHeight: "300px", background: "white", border: "1px solid rgba(0,0,0,0.05)", borderRadius: "24px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", boxShadow: "0 20px 40px rgba(0,0,0,0.02)" }}>
          {/* Abstract background shapes behind icon */}
          <div style={{ position: "absolute", width: "150px", height: "150px", background: "var(--gradient-track)", opacity: 0.1, borderRadius: "50%", top: "-20px", right: "-20px" }} />
          <div style={{ position: "absolute", width: "100px", height: "100px", background: "var(--gradient-btn)", opacity: 0.1, borderRadius: "12px", bottom: "20px", left: "20px", transform: "rotate(15deg)" }} />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
              transition={{ duration: 0.4, type: "spring" }}
              style={{ color: "var(--color-active)", zIndex: 1 }}
            >
              <ActiveIcon size={120} strokeWidth={1} />
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Right Side: Text */}
        <div style={{ flex: "2 1 400px", paddingTop: "1rem" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "1.5rem" }}>
                <span style={{ color: "var(--foreground)" }}>{active}</span> <span style={{ color: "#e11d48" }}>Strategies</span>
              </h3>
              <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "var(--foreground)", opacity: 0.8, marginBottom: "1.5rem" }}>
                Advertising and marketing agencies have to regularly promote products and services. Earlier they used to rely on the traditional marketing methods, but now those methods have become obsolete but Cloud Messaging got you covered with Bulk and Target SMS Service. Bulk SMS Service allows a company to engage directly with their customers, which is something that no other media can give. Read more about how {active.toLowerCase()} can use Cloud Messaging services to maximize mobile marketing returns...
              </p>
              <a href="#" style={{ color: "var(--color-active)", fontWeight: 600, fontSize: "1.1rem", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                read more...
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
