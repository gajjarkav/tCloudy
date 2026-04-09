"use client";
import { useEffect, useRef } from "react";
import { Box, Shield, Cloud } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= 900;
      const cards = gsap.utils.toArray(".product-card") as HTMLElement[];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        }
      });

      if (!isMobile) {
        tl.fromTo(".scroll-track-fill", { width: "0%" }, { width: "100%", ease: "none", duration: 1 });
        cards.forEach((card, i) => {
          tl.to(card, { className: "glass-card product-card active", duration: 0.2 }, (i / cards.length));
        });
      } else {
        tl.fromTo(".scroll-track-fill", { height: "0%", width: "100%" }, { height: "100%", ease: "none", duration: 1 });
        cards.forEach((card, i) => {
          tl.to(card, { className: "glass-card product-card active", duration: 0.2 }, (i / cards.length));
        });
      }
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={triggerRef} style={{ background: "#f5f7fc", width: "100%" }}>
      <section
        ref={sectionRef}
        id="products"
        className="section-container"
        style={{ position: "relative", minHeight: "100vh", padding: "6rem 1.5rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
      >
        <div style={{ textAlign: "center", marginBottom: "0.5rem", position: "relative", zIndex: 30 }}>
          <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#e82030", textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Products</span>
          <h2 className="heading-xl" style={{ fontSize: "clamp(2.5rem, 6vw, 3.5rem)", marginTop: "0.75rem" }}>
            Built for Growth
          </h2>
        </div>

        <div className="product-card-container" style={{ position: "relative", width: "100%", maxWidth: "1200px" }}>
          <div className="scroll-track-container">
            <div className="scroll-track-fill" />
          </div>

          <div className="grid-3" style={{ gap: "3rem", position: "relative", zIndex: 25 }}>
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
                <h3 className="product-title" style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1.25rem", letterSpacing: "-0.04em" }}>{p.title}</h3>
                <p className="product-desc" style={{ fontSize: "1.05rem", lineHeight: 1.8 }}>{p.desc}</p>
                {p.featured && (
                  <span className="featured-badge" style={{ marginTop: "2rem", display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem", fontWeight: 700, borderRadius: "9999px", padding: "0.3rem 0.9rem" }}>
                    ★ Featured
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
