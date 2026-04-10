"use client";
import { Box, Shield, Cloud } from "lucide-react";

const brandify = (text: string) => {
  return text.split(/(iCloudy)/g).map((part, idx) => part === "iCloudy" ? <span key={idx}><span className="brand-i">i</span>Cloudy</span> : part);
};

const productData = [
  {
    id: "sms",
    title: "Cloud SMS",
    desc: "Automate your customer outreach with hyper-speed cloud messaging APIs built for scale.",
    icon: <Box size={32} />,
    color: "var(--teal)",
    featured: true,
  },
  {
    id: "care",
    title: "Smart Care",
    desc: "AI-driven customer support that resolves 90% of queries natively, 24/7.",
    icon: <Shield size={32} />,
    color: "var(--arctic)",
    featured: false,
  },
  {
    id: "bridge",
    title: "Data Bridge",
    desc: "Seamlessly sync your infrastructure across all global iCloudy nodes.",
    icon: <Cloud size={32} />,
    color: "var(--eucalyptus)",
    featured: false,
  },
];

export default function Products() {
  return (
    <div style={{ background: "var(--background)", width: "100%" }}>
      <section
        id="products"
        className="section-container"
        style={{ position: "relative", minHeight: "100vh", padding: "clamp(3rem, 6vw, 4.75rem) 1.5rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
      >
        <div style={{ textAlign: "center", marginBottom: "2rem", position: "relative", zIndex: 30 }}>
          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--teal)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Products</span>
          <h2 className="heading-xl" style={{ fontSize: "clamp(2.5rem, 6vw, 3.5rem)", marginTop: "0.75rem" }}>
            Built for Growth
          </h2>
        </div>

        <div className="product-card-container" style={{ position: "relative", width: "100%", maxWidth: "1200px" }}>
          <div
            className="grid-3"
            style={{ gap: "1.5rem", position: "relative", zIndex: 25 }}
          >
            {productData.map((p) => (
              <div
                key={p.id}
                className="glass-card product-card"
                style={{
                  padding: "3rem 2.5rem",
                  borderRadius: "32px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  minHeight: "350px",
                  height: "100%",
                  background: `linear-gradient(135deg, color-mix(in srgb, ${p.color} 25%, var(--surface)) 0%, color-mix(in srgb, var(--surface) 95%, transparent) 40%, color-mix(in srgb, var(--surface) 95%, transparent) 60%, color-mix(in srgb, ${p.color} 20%, var(--card)) 100%)`,
                  border: `1.5px solid color-mix(in srgb, ${p.color} 30%, var(--sage))`,
                  boxShadow: `0 30px 60px -15px color-mix(in srgb, ${p.color} 20%, transparent), inset 0 1px 0 rgba(255,255,255,0.08)`,
                  position: "relative",
                  overflow: "hidden"
                }}
              >
                <div
                  className="icon-box"
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.75rem",
                    background: `color-mix(in srgb, ${p.color} 10%, transparent)`,
                    color: p.color,
                    border: `1px solid color-mix(in srgb, ${p.color} 20%, transparent)`,
                  }}
                >
                  {p.icon}
                </div>
                <h3 className="product-title" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.1rem)", fontWeight: 800, marginBottom: "1rem", letterSpacing: "-0.04em", color: "var(--slate)", lineHeight: "1.1" }}>
                  {p.title}
                </h3>
                <p className="product-desc" style={{ fontSize: "1.05rem", lineHeight: 1.6, color: "var(--eucalyptus)", flexGrow: 1, textWrap: "balance" }}>
                  {brandify(p.desc)}
                </p>
                {p.featured && (
                  <span className="featured-badge" style={{ marginTop: "1.5rem", display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem", fontWeight: 700, borderRadius: "9999px", padding: "0.4rem 1rem", background: "color-mix(in srgb, var(--teal) 15%, transparent)", color: "var(--teal)" }}>
                    <span style={{ fontSize: "0.9rem" }}>★</span> Featured
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
