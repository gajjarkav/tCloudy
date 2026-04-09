"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{
      background: "linear-gradient(180deg, #071550 0%, #0a1f6e 100%)",
      color: "#e8eeff",
      padding: "2rem 1.5rem",
      marginTop: "auto",
      width: "100%",
      borderTop: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.5rem"
      }}>
        {/* Compact Logo & Links */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between", 
          width: "100%",
          flexWrap: "wrap",
          gap: "1rem"
        }}>
          <Link href="#home" style={{ fontWeight: 900, fontSize: "1.4rem", letterSpacing: "-0.03em", color: "#ffffff", textDecoration: "none" }}>
            i<span style={{ color: "#e82030" }}>Cloudy</span>
          </Link>

          <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            <Link href="#features" className="footer-link">Features</Link>
            <Link href="#pricing" className="footer-link">Pricing</Link>
            <Link href="#contact-us" className="footer-link">Contact</Link>
            <Link href="/login" className="footer-link">Login</Link>
          </div>
        </div>

        {/* Mini Bottom Bar */}
        <div style={{
          width: "100%",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem"
        }}>
          <p style={{ fontSize: "0.8rem", color: "#8899cc", margin: 0, opacity: 0.7 }}>
            © {new Date().getFullYear()} iCloudy AI. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="#" className="footer-mini-link">Privacy</Link>
            <Link href="#" className="footer-mini-link">Terms</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-link {
          font-size: 0.9rem;
          font-weight: 600;
          color: #8899cc;
          transition: all 0.2s ease;
          text-decoration: none;
        }
        .footer-link:hover {
          color: #ffffff;
          transform: translateY(-1px);
        }
        .footer-mini-link {
          font-size: 0.75rem;
          color: #8899cc;
          text-decoration: none;
          opacity: 0.6;
          transition: opacity 0.2s;
        }
        .footer-mini-link:hover {
          opacity: 1;
          color: white;
        }
      `}</style>
    </footer>
  );
}
