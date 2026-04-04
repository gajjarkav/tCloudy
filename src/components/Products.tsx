"use client";
import { useEffect, useRef } from "react";
import { Box, Shield, Cloud } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const productData = [
  { id: "sms", title: "Cloud SMS", desc: "Automate your customer outreach with hyper-speed cloud messaging APIs.", icon: <Box size={28} /> },
  { id: "care", title: "Smart Care", desc: "AI-driven customer support that resolves 90% of queries natively.", icon: <Shield size={28} /> },
  { id: "bridge", title: "Data Bridge", desc: "Seamlessly sync your infrastructure across all global icloudy nodes.", icon: <Cloud size={28} /> },
];

export default function Products() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= 900;
      const cards = gsap.utils.toArray(".product-card") as HTMLElement[];

      // 1. PIN THE SECTION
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

      // 2. SEQUENTIAL ANIMATION
      if (!isMobile) {
        tl.fromTo(".scroll-track-fill", { width: "0%" }, { width: "100%", ease: "none", duration: 1 });
        
        cards.forEach((card, i) => {
          tl.to(card, {
            className: "glass-card product-card active",
            duration: 0.2,
          }, (i / cards.length)); 
        });
      } else {
        tl.fromTo(".scroll-track-fill", { height: "0%", width: "100%" }, { height: "100%", ease: "none", duration: 1 });
        
        cards.forEach((card, i) => {
          tl.to(card, {
            className: "glass-card product-card active",
            duration: 0.2,
          }, (i / cards.length));
        });
      }

    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={triggerRef} style={{ background: "#fdfdfd", width: "100%" }}>
      <section 
        ref={sectionRef} 
        id="products" 
        className="section-container" 
        style={{ position: "relative", minHeight: "100vh", padding: "6rem 1.5rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
      >
        <h2 className="heading-xl" style={{ fontSize: "3.5rem", marginBottom: "3rem", position: "relative", zIndex: 30 }}>Our Products</h2>
        
        <div className="product-card-container" style={{ position: "relative", width: "100%", maxWidth: "1200px" }}>
          {/* Background Track - Now perfectly nested and centered to the cards */}
          <div className="scroll-track-container">
            <div className="scroll-track-fill" />
          </div>

          <div className="grid-3" style={{ gap: "4rem", position: "relative", zIndex: 25 }}>
            {productData.map((p) => (
              <div 
                key={p.id} 
                className="glass-card product-card"
                style={{ padding: "3rem 2.5rem", borderRadius: "32px", display: "flex", flexDirection: "column", alignItems: "flex-start" }}
              >
                <div className="icon-box" style={{ width: "64px", height: "64px", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2rem" }}>
                  {p.icon}
                </div>
                <h3 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1.5rem", letterSpacing: "-0.04em" }}>{p.title}</h3>
                <p style={{ opacity: 0.6, fontSize: "1.1rem", lineHeight: 1.8 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
