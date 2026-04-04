"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid rgba(255, 255, 255, 0.1)",
      background: "linear-gradient(180deg, #020617 0%, #0f172a 50%, #1e293b 100%)",
      color: "#f8fafc",
      padding: "5rem 2rem 2rem",
      marginTop: "auto",
      width: "100%",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "3rem",
        marginBottom: "4rem"
      }}>
        {/* Important Links */}
        <div>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1.5rem" }}>Important Links</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem 2rem" }}>
            <Link href="#case-study" className="footer-link">Case Study</Link>
            <Link href="#terms" className="footer-link">Terms & Conditions</Link>
            <Link href="#features" className="footer-link">Features</Link>
            <Link href="#support" className="footer-link">Get Support</Link>
            <Link href="#pricing" className="footer-link">Pricing</Link>
          </div>
          {/* Mock Badge Icon */}
          <div style={{ marginTop: "2rem", opacity: 0.8 }}>
            <div style={{ width: "60px", height: "60px", borderRadius: "50%", border: "2px solid rgba(255, 255, 255, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6rem", textAlign: "center", padding: "5px" }}>
              VERIFIED MEMBER
            </div>
          </div>
        </div>

        {/* Our Products */}
        <div>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1.5rem" }}>Our Products</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <Link href="#messaging" className="footer-link">Cloud Messaging</Link>
            <Link href="#care" className="footer-link">Customer Care</Link>
          </div>
        </div>

        {/* Contact Us */}
        <div>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1.5rem" }}>Contact Us</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
            <a href="mailto:info@icloudy.com" className="footer-link">info@icloudy.com</a>
            <a href="tel:+19726520046" className="footer-link">+1 972-652-0046</a>
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <a href="#" className="social-icon" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="#" className="social-icon" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="social-icon" aria-label="WhatsApp"><MessageCircle size={20} /></a>
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        paddingTop: "2rem",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "1rem"
      }}>
        <p className="text-muted" style={{ fontSize: "0.9rem", margin: 0 }}>
          © {new Date().getFullYear()}, All Rights Reserved.
        </p>
        <div style={{ fontSize: "1.2rem", fontWeight: 800 }}>icloudy</div>
      </div>

      <style jsx>{`
        .footer-link {
          font-size: 0.95rem;
          color: #a1a1aa;
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: #ffffff;
        }
        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: inherit;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .social-icon:hover {
          transform: translateY(-3px);
          background: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </footer>
  );
}
