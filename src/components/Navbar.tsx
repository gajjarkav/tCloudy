"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatedThemeToggler } from "@/components/AnimatedThemeToggler";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  {
    name: "Products",
    href: "#products",
    subItems: [
      { name: "Cloud Messaging", href: "#messaging" },
      { name: "iCloudy Connect", href: "#connect" },
    ]
  },
  {
    name: "Case Study",
    href: "#case-study",
    subItems: [
      { name: "Marketing Agencies", href: "#marketing" },
      { name: "Ecommerce", href: "#ecommerce" },
      { name: "Non Profits", href: "#nonprofits" },
      { name: "Real Estate", href: "#realestate" },
      { name: "Religious Organizations", href: "#religious" },
      { name: "Recruiting and Staffing", href: "#recruiting" },
      { name: "Restaurants", href: "#restaurants" },
      { name: "Travel Agencies", href: "#travel" },
      { name: "Retail Business", href: "#retail" },
    ]
  },
  {
    name: "Features",
    href: "#features",
    subItems: [
      { name: "Mass Marketing", href: "#mass" },
      { name: "MMS Marketing", href: "#mms" },
      { name: "Target Marketing", href: "#target" },
      { name: "API Access", href: "#api" },
    ]
  },
  {
    name: "Pricing",
    href: "#pricing",
    subItems: [
      { name: "Cloud Messaging", href: "#pricing-messaging" },
      { name: "iCloudy", href: "#pricing-icloudy" },
    ]
  },
  {
    name: "Blog",
    href: "#blog",
    subItems: [
      { name: "Bot", href: "#bot" },
      { name: "Marketing", href: "#blog-marketing" },
    ]
  },
];

const brandify = (text: any) => {
  if (typeof text !== 'string') return text;
  return text.split(/(iCloudy)/g).map((part, idx) => part === 'iCloudy' ? <span key={idx}><span className="brand-i">i</span>Cloudy</span> : part);
};

function NavItem({ link }: { link: typeof navLinks[0] }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={link.href} style={{ fontSize: "0.92rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.25rem", color: "var(--slate)" }}>
        <motion.span whileHover={{ opacity: 0.6 }} transition={{ duration: 0.2 }}>
          {typeof link.name === 'string' ? brandify(link.name) : link.name}
        </motion.span>
        {link.subItems && <ChevronDown size={13} style={{ opacity: 0.5 }} />}
      </Link>

      {link.subItems && (
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              style={{
                position: "absolute",
                top: "100%",
                left: link.name === "Case Study" ? "-100%" : "0",
                paddingTop: "1rem",
                zIndex: 1000
              }}
            >
              <div
                style={{
                  background: "var(--gradient-slate)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "16px",
                  padding: "1rem",
                  boxShadow: "0 20px 50px color-mix(in srgb, var(--midnight) 25%, transparent)",
                  display: "grid",
                  gridTemplateColumns: link.name === "Case Study" ? "repeat(2, 200px)" : "1fr",
                  gap: "0.4rem"
                }}
              >
                {link.subItems.map((sub) => (
                  <Link
                    key={String(sub.name)}
                    href={sub.href}
                    style={{
                      fontSize: "0.88rem",
                      padding: "0.5rem 1rem",
                      borderRadius: "8px",
                      color: "var(--arctic)",
                      transition: "all 0.2s ease",
                      display: "block",
                    }}
                    className="nav-dropdown-item"
                  >
                    {brandify(sub.name)}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
      <style jsx>{`
        .nav-dropdown-item:hover {
          background: rgba(255,255,255,0.06);
          color: #ffffff !important;
        }
      `}</style>
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <motion.div
        style={{
          scaleX,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: "var(--gradient-highlight)",
          transformOrigin: "0%",
          zIndex: 1001,
          boxShadow: "0 0 12px color-mix(in srgb, var(--brand-red) 40%, transparent)"
        }}
      />
      <div style={{
        position: "fixed",
        top: 20,
        width: "100%",
        zIndex: 100,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none"
      }}>
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "tween", duration: 0.6, ease: "easeInOut" }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.7rem 1.5rem",
            boxShadow: "0 4px 12px color-mix(in srgb, var(--midnight) 30%, transparent)",
            width: "90%",
            maxWidth: "1200px",
            pointerEvents: "auto",
          }}
          className="glass capsule"
        >
          {/* Logo */}
          <Link href="#home" style={{ fontWeight: 900, fontSize: "1.3rem", letterSpacing: "-0.03em", color: "var(--slate)", textDecoration: "none" }}>
            <span style={{ color: "var(--brand-red)" }}>i</span>Cloudy
          </Link>

          {/* Desktop Nav */}
          <nav style={{ gap: "2rem", display: "none" }} className="desktop-only">
            {navLinks.map((link) => (
              <NavItem key={link.name} link={link} />
            ))}
          </nav>

          {/* Buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <AnimatedThemeToggler 
              className="outline-button" 
              style={{ width: "40px", height: "40px", padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }} 
            />
            <div className="desktop-only" style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Link href="/login" className="glow-button">
                <span className="glow-button-content">Login</span>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="mobile-toggle"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--slate)", display: "flex" }}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  right: 0,
                  width: "100%",
                  marginTop: "0.75rem",
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  alignItems: "center",
                  zIndex: 1000,
                  borderRadius: "9999px",
                  maxHeight: "80vh",
                  overflowY: "auto",
                }}
                className="glass"
              >
                {navLinks.map((link) => (
                  <div key={link.name} style={{ width: "100%", textAlign: "center" }}>
                    <div
                      onClick={() => link.subItems ? setExpandedMobile(expandedMobile === link.name ? null : link.name) : setIsOpen(false)}
                      style={{ fontSize: "1.05rem", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.25rem", color: "var(--slate)" }}
                    >
                        {link.subItems ? <span>{brandify(link.name)}</span> : <Link href={link.href}>{brandify(link.name)}</Link>}
                      {link.subItems && <ChevronDown size={14} style={{ transform: expandedMobile === link.name ? "rotate(180deg)" : "none", transition: "transform 0.2s", opacity: 0.5 }} />}
                    </div>

                    {link.subItems && expandedMobile === link.name && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        style={{ marginTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.5rem", background: "var(--card)", borderRadius: "12px", padding: "0.5rem" }}
                      >
                        {link.subItems.map((sub) => (
                          <Link
                            key={String(sub.name)}
                            href={sub.href}
                            onClick={() => setIsOpen(false)}
                            style={{ fontSize: "0.92rem", color: "var(--eucalyptus)" }}
                          >
                            {brandify(sub.name)}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </div>
                ))}
                <div style={{ width: "100%", borderTop: "1px solid var(--sage)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <Link href="/login" className="outline-button" style={{ textAlign: "center" }} onClick={() => setIsOpen(false)}>Login</Link>
                  <Link href="/register" className="capsule-button" style={{ textAlign: "center" }} onClick={() => setIsOpen(false)}>Register</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      </div>
    </>
  );
}
