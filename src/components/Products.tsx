"use client";
import { Box, Shield, Cloud } from "lucide-react";
import { motion } from "framer-motion";

const brandify = (text: string) => {
  return text.split(/(iCloudy)/g).map((part, idx) => part === "iCloudy" ? <span key={idx}><span className="brand-i">i</span>Cloudy</span> : part);
};

const productData = [
  {
    id: "sms",
    title: "Cloud SMS",
    desc: "Automate your customer outreach with hyper-speed cloud messaging APIs built for scale.",
    icon: <Box size={28} />,
    featured: true,
  },
  {
    id: "care",
    title: "Smart Care",
    desc: "AI-driven customer support that resolves 90% of queries natively, 24/7.",
    icon: <Shield size={28} />,
    featured: false,
  },
  {
    id: "bridge",
    title: "Data Bridge",
    desc: "Seamlessly sync your infrastructure across all global iCloudy nodes.",
    icon: <Cloud size={28} />,
    featured: false,
  },
];

export default function Products() {
  return (
    <div style={{ background: "var(--background)", width: "100%" }}>
      <section
        id="products"
        className="section-container"
        style={{ position: "relative", minHeight: "auto", padding: "6rem 1.5rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
      >
        <div style={{ textAlign: "center", marginBottom: "3.5rem", position: "relative", zIndex: 30 }}>
          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--teal)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Products</span>
          <h2 className="heading-xl" style={{ fontSize: "clamp(2.5rem, 6vw, 3.5rem)", marginTop: "0.75rem" }}>
            Built for Growth
          </h2>
        </div>

        <div className="product-card-container" style={{ position: "relative", width: "100%", maxWidth: "1200px" }}>
          <div className="grid-3" style={{ gap: "2rem", position: "relative", zIndex: 25 }}>
            {productData.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card product-card"
                style={{
                  padding: "3rem 2.5rem",
                  borderRadius: "32px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  height: "100%"
                }}
              >
                <div
                  className="icon-box"
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "2rem",
                  }}
                >
                  {p.icon}
                </div>
                <h3 className="product-title" style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1.25rem", letterSpacing: "-0.04em", color: "var(--slate)" }}>{p.title}</h3>
                <p className="product-desc" style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "var(--eucalyptus)" }}>{brandify(p.desc)}</p>
                {p.featured && (
                  <span className="featured-badge" style={{ marginTop: "2rem", display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem", fontWeight: 700, borderRadius: "9999px", padding: "0.3rem 0.9rem" }}>
                    ★ Featured
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
