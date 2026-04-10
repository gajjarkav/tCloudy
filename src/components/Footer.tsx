"use client";

import Link from "next/link";

export default function Footer() {
  const socialIcons = [
    {
      icon: <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "16px", height: "16px" }}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
      href: "#",
      name: "X"
    },
    {
      icon: <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "16px", height: "16px" }}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
      href: "#",
      name: "LinkedIn"
    },
    {
      icon: <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "16px", height: "16px" }}><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
      href: "#",
      name: "Facebook"
    },
    {
      icon: <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "17px", height: "17px" }}><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57A12.02 12.02 0 0024 12.297c0-6.627-5.373-12-12-12" /></svg>,
      href: "#",
      name: "GitHub"
    },
  ];

  return (
    <footer style={{
      background: "var(--gradient-slate)",
      color: "#fdfaf6",
      padding: "4rem 1.5rem 2rem",
      marginTop: "auto",
      width: "100%",
      borderTop: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "3rem",
          marginBottom: "4rem",
        }}>
          {/* Brand Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <Link href="#home" style={{ fontWeight: 900, fontSize: "1.6rem", letterSpacing: "-0.03em", color: "#ffffff", textDecoration: "none" }}>
              <span style={{ color: "var(--brand-red)" }}>i</span>Cloudy
            </Link>
            <p style={{ fontSize: "0.92rem", color: "var(--willow)", lineHeight: 1.7, opacity: 0.8, maxWidth: "280px" }}>
              The high-performance messaging infrastructure built for the next generation of AI-native applications and global teams.
            </p>
            <div style={{ display: "flex", gap: "1rem" }}>
              {socialIcons.map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  className="social-icon"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--willow)",
                    transition: "all 0.3s ease"
                  }}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Solutions Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <h4 style={{ color: "var(--arctic)", fontSize: "0.8rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Solutions</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link href="#" className="footer-link">Cloud SMS</Link>
              <Link href="#" className="footer-link">Smart Care AI</Link>
              <Link href="#" className="footer-link">Data Bridge</Link>
              <Link href="#" className="footer-link">Global CDN</Link>
              <Link href="#" className="footer-link">Security SDK</Link>
            </div>
          </div>

          {/* Resources Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <h4 style={{ color: "var(--arctic)", fontSize: "0.8rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Resources</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link href="#" className="footer-link">API Documentation</Link>
              <Link href="#" className="footer-link">Help Center</Link>
              <Link href="#" className="footer-link">Case Studies</Link>
              <Link href="#" className="footer-link">Blog Insights</Link>
              <Link href="#" className="footer-link">Community</Link>
            </div>
          </div>

          {/* Company Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <h4 style={{ color: "var(--arctic)", fontSize: "0.8rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>Company</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link href="#" className="footer-link">About Us</Link>
              <Link href="#" className="footer-link">Careers</Link>
              <Link href="#" className="footer-link">Security</Link>
              <Link href="#" className="footer-link">Partners</Link>
              <Link href="#" className="footer-link">Contact Sales</Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          paddingTop: "2rem",
          borderTop: "1px solid rgba(255, 255, 255, 0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <p style={{ fontSize: "0.85rem", color: "var(--willow)", margin: 0, opacity: 0.6 }}>
              © {new Date().getFullYear()} <span className="brand-i">i</span>Cloudy AI Infrastructure.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "color-mix(in srgb, var(--arctic) 5%, transparent)", padding: "0.2rem 0.6rem", borderRadius: "999px", border: "1px solid color-mix(in srgb, var(--arctic) 10%, transparent)" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981", boxShadow: "0 0 8px #10b981" }} />
              <span style={{ fontSize: "0.7rem", color: "#10b981", fontWeight: 700, textTransform: "uppercase" }}>Operational</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "2rem" }}>
            <Link href="#" className="footer-mini-link">Privacy Policy</Link>
            <Link href="#" className="footer-mini-link">Terms of Service</Link>
            <Link href="#" className="footer-mini-link">Cookie Settings</Link>
            <Link href="#" className="footer-mini-link">SLA</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-link {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--willow);
          transition: all 0.2s ease;
          text-decoration: none;
        }
        .footer-link:hover {
          color: var(--arctic);
          transform: translateY(-1px);
        }
        .footer-mini-link {
          font-size: 0.75rem;
          color: var(--willow);
          text-decoration: none;
          opacity: 0.6;
          transition: opacity 0.2s;
        }
        .footer-mini-link:hover {
          opacity: 1;
          color: var(--arctic);
        }
        :global(.social-icon:hover) {
          background: rgba(255, 255, 255, 0.1) !important;
          color: #ffffff !important;
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.2) !important;
        }
      `}</style>
    </footer>
  );
}
