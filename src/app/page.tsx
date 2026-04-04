import Footer from "@/components/Footer";
import Products from "@/components/Products";
import Typewriter from "@/components/Typewriter";
import IndustryTabs from "@/components/IndustryTabs";
import WhatIsICloudy from "@/components/WhatIsICloudy";
import Link from "next/link";
import { Cloud, Shield, Zap, BarChart, CreditCard, Activity, Box, Globe, MousePointer2 } from "lucide-react";



const features = [
  { title: "Edge Speed", icon: <Zap /> },
  { title: "99.9% Up", icon: <Activity /> },
  { title: "Global CDN", icon: <Globe /> },
  { title: "Secure SDK", icon: <Shield /> },
];

const pricing = [
  { plan: "Starter", price: "$0", features: ["1,000 Messages", "Basic Support", "Standard Nodes"] },
  { plan: "Business", price: "$49", features: ["Unlimited Messages", "24/7 Priority", "Dedicated Nodes"], popular: true },
  { plan: "Enterprise", price: "Custom", features: ["Global Scale", "White-label", "Custom SLA"] },
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section id="home" className="section-container" style={{ paddingTop: "10rem", position: "relative" }}>
        <div className="hero-pattern" />
        <div className="grid-2" style={{ alignItems: "center", position: "relative", zIndex: 1 }}>
          <div>
            <h1 className="heading-xl" style={{ textAlign: "left", marginBottom: "1rem" }}>
              Cloud Messaging<br/>
              <Typewriter />
            </h1>
            <p className="text-muted" style={{ textAlign: "left", maxWidth: "100%", marginBottom: "2rem" }}>
              Experience icloudy: the most aesthetically driven, high-performance toolkit for 
              distributed teams and high-growth platforms.
            </p>
            <div style={{ display: "flex", gap: "1rem" }}>
              <button className="capsule-button">Get Started Now</button>
              <button className="capsule-button" style={{ background: "transparent", color: "var(--foreground)", border: "1px solid var(--nav-border)" }}>Read Docs</button>
            </div>
          </div>
          <div style={{ position: "relative", width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
             <img 
               src="/base.jpeg" 
               alt="icloudy Interface" 
               style={{ width: "100%", height: "auto", borderRadius: "12px", display: "block" }} 
             />
          </div>
        </div>
      </section>

      <Products />

      {/* Case Study / Features */}
      <section id="features" className="section-container" style={{ minHeight: "auto", padding: "5rem 1.5rem" }}>
        <h2 className="heading-xl" style={{ fontSize: "3rem" }}>Why icloudy?</h2>
        <div className="grid-4">
          {features.map((f, i) => (
            <div key={i} style={{ textAlign: "center", padding: "1rem" }}>
              <div style={{ marginBottom: "1rem", display: "flex", justifyContent: "center" }}>{f.icon}</div>
              <h4 style={{ fontWeight: 600 }}>{f.title}</h4>
            </div>
          ))}
        </div>
      </section>

      <WhatIsICloudy />

      {/* Pricing Section */}
      <section id="pricing" className="section-container" style={{ background: "#f9f9f9" }}>
        <h2 className="heading-xl" style={{ fontSize: "3rem" }}>Simple Pricing</h2>
        <div className="grid-3">
          {pricing.map((p, i) => (
            <div key={i} className="glass-card pricing-tier" style={p.popular ? { borderColor: "var(--foreground)", background: "rgba(255,255,255,0.05)" } : {}}>
              <div>
                {p.popular && <span className="badge-pro">MOST POPULAR</span>}
                <h3 style={{ fontSize: "1.5rem", fontWeight: 700 }}>{p.plan}</h3>
                <div style={{ fontSize: "2.5rem", fontWeight: 800, margin: "1.5rem 0" }}>{p.price}</div>
                <ul style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
                  {p.features.map((f, j) => (
                    <li key={j} style={{ opacity: 0.6, fontSize: "0.9rem" }}>• {f}</li>
                  ))}
                </ul>
              </div>
              <button className="capsule-button" style={{ width: "100%", background: p.popular ? "#1e0050" : "var(--foreground)" }}>Choose {p.plan}</button>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="section-container" style={{ background: "#f9f9f9" }}>
        <h2 className="heading-xl" style={{ fontSize: "3rem" }}>Latest From Blog</h2>
        <div className="grid-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card" style={{ padding: "0", overflow: "hidden" }}>
              <div style={{ height: "180px", background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Cloud size={48} opacity={0.2} />
              </div>
              <div style={{ padding: "1.5rem" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, opacity: 0.5 }}>APRIL {i + 4}, 2024</span>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, margin: "0.5rem 0" }}>Scaling icloudy to 1M+ concurrent nodes</h3>
                <p style={{ fontSize: "0.9rem", opacity: 0.6, marginBottom: "1rem" }}>How we re-engineered our global CDN to support the next generation of cloud messaging.</p>
                <Link href="#" style={{ fontSize: "0.9rem", fontWeight: 700, textDecoration: "underline" }}>Read More</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-us" className="section-container">
        <div className="glass-card" style={{ width: "100%", maxWidth: "800px", textAlign: "center" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: "1rem" }}>Ready to Scale?</h2>
          <p className="text-muted" style={{ margin: "0 auto 2rem" }}>Join thousands of developers building the future of messaging and cloud infrastructure on icloudy.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <button className="capsule-button">Contact Sales</button>
            <button className="capsule-button" style={{ background: "transparent", color: "var(--foreground)", border: "1px solid var(--nav-border)" }}>Join Community</button>
          </div>
        </div>
      </section>

      <IndustryTabs />

      <Footer />
    </main>
  );
}
