import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "framer-motion";
import { TrendingUp, Users, Zap, ArrowUpRight, Target, ShieldCheck, DollarSign, Activity, Globe } from "lucide-react";

function Counter({ value }: { value: string }) {
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(value.replace(/[0-9.]+/g, "0"));
  
  useEffect(() => {
    const numberPart = value.match(/[0-9.]+/)?.[0] || "0";
    const prefix = value.split(numberPart)[0] || "";
    const suffix = value.split(numberPart)[1] || "";
    const target = parseFloat(numberPart);
    const decimalPlaces = numberPart.includes(".") ? numberPart.split(".")[1].length : 0;

    const controls = animate(count, target, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(prefix + latest.toFixed(decimalPlaces) + suffix);
      }
    });
    return () => controls.stop();
  }, [value]);

  return <span>{displayValue}</span>;
}

const SLIDES = [
  {
    id: 0,
    title: "Global Performance",
    subtitle: "Real-time network health",
    metrics: [
      { label: "Active Nodes", value: "1.2M", color: "#6366f1" },
      { label: "Uptime", value: "99.99%", color: "#4ade80" },
      { label: "Load State", value: "Optimal", color: "#2dd4bf" }
    ],
    contentLeft: {
      title: "Intent Analysis",
      sub: "Conversion Optimization",
      type: "donut",
      value: 75,
      label: "Qualified"
    },
    contentRight: {
      title: "Messaging Volume",
      sub: "+18.4% vs last week",
      type: "line"
    }
  },
  {
    id: 1,
    title: "Qualification Funnel",
    subtitle: "User journey efficiency",
    metrics: [
      { label: "Qual Rate", value: "68%", color: "#f43f5e" },
      { label: "Resp Speed", value: "1.2s", color: "#4ade80" }, // Removed '<' for simpler parsing
      { label: "AI Accuracy", value: "98.4%", color: "#6366f1" }
    ],
    contentLeft: {
      title: "Conversion Funnel",
      sub: "User Progression",
      type: "funnel"
    },
    contentRight: {
      title: "Edge Latency",
      sub: "Global Node Offsets",
      type: "nodes"
    }
  },
  {
    id: 2,
    title: "ROI & Conversion",
    subtitle: "Financial performance insights",
    metrics: [
      { label: "Cost/Lead", value: "$0.12", color: "#6366f1" },
      { label: "Monthly Sav.", value: "$14.2K", color: "#4ade80" },
      { label: "Bot Sentiment", value: "8.9/10", color: "#2dd4bf" }
    ],
    contentLeft: {
      title: "Savings Index",
      sub: <>
        Traditional vs <span className="brand"><span className="brand-i">i</span>Cloudy</span>
      </>,
      type: "bars"
    },
    contentRight: {
      title: "ROI Projection",
      sub: "Projected Q4 Growth",
      type: "growth"
    }
  }
];

export default function AnalyticsDashboard() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500); // 4.5 seconds for better readability
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[activeSlide];

  return (
    <section id="analytics" className="section-container" style={{ background: "var(--background)", padding: "6rem 1.5rem", overflow: "hidden" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", display: "flex", flexWrap: "wrap", gap: "4rem", alignItems: "center" }}>
        
        {/* Left Side Content (35%) */}
        <motion.div style={{ flex: "1 1 350px", maxWidth: "400px" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--brand-red)", textTransform: "uppercase", letterSpacing: "0.15em", display: "block", marginBottom: "1rem" }}>Intelligence Engine</span>
          <h2 className="heading-xl" style={{ textAlign: "left", fontSize: "clamp(2.5rem, 5vw, 3.5rem)", marginBottom: "1.5rem" }}>
            Deep-Dive <span style={{ color: "var(--brand-red)" }}>Insights</span>
          </h2>
          <p style={{ color: "var(--eucalyptus)", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "2rem" }}>
            Unified analytics across every touchpoint. From edge latency monitoring to automated lead qualification funnels, <span className="brand"><span className="brand-i">i</span>Cloudy</span> gives you the clarity to scale.
          </p>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { icon: <Target size={18} />, text: "Automated Funnel Attribution" },
              { icon: <ShieldCheck size={18} />, text: "Enterprise Compliance Logging" },
              { icon: <DollarSign size={18} />, text: "Dynamic Cost Optimization" }
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "var(--slate)", fontWeight: 600, fontSize: "0.95rem" }}>
                <div style={{ color: "var(--brand-red)" }}>{item.icon}</div>
                {item.text}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side Dashboard Slideshow (65%) */}
        <div style={{ flex: "1 1 600px", position: "relative" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              style={{ 
                background: "var(--surface)", 
                backdropFilter: "blur(20px)",
                borderRadius: "40px", 
                boxShadow: "0 40px 80px color-mix(in srgb, var(--midnight) 12%, transparent)",
                border: "1.5px solid var(--sage)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                minHeight: "480px"
              }}
            >
              {/* Partition 1: Top Metrics */}
              <div style={{ padding: "1.5rem 2rem", borderBottom: "1.5px solid var(--sage)", display: "flex", flexWrap: "wrap", gap: "1rem", background: "var(--surface)", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: "1rem" }}>
                  {slide.metrics.map((stat, i) => (
                    <div key={i} className="capsule" style={{ background: "var(--card)", padding: "0.5rem 1rem", display: "flex", gap: "0.5rem", alignItems: "center", border: "1px solid color-mix(in srgb, var(--midnight) 6%, transparent)" }}>
                      <span style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--eucalyptus)", textTransform: "uppercase" }}>{stat.label}</span>
                      <span style={{ fontSize: "0.9rem", fontWeight: 900, color: "var(--slate)" }}>
                        {stat.value.match(/[0-9.]+/) ? <Counter value={stat.value} /> : stat.value}
                      </span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--eucalyptus)", fontSize: "0.8rem", fontWeight: 700 }}>
                  <Activity size={14} color="#4ade80" /> LIVE
                </div>
              </div>

              {/* Main Visualization Area */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", flex: 1 }}>
                
                {/* Visual Segment A */}
                <div style={{ padding: "2rem", borderRight: "1.5px solid var(--sage)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <h5 style={{ fontWeight: 800, color: "var(--slate)", fontSize: "0.85rem", marginBottom: "1.5rem", textTransform: "uppercase" }}>{slide.contentLeft.title}</h5>
                  
                  {slide.contentLeft.type === "donut" && (
                    <div style={{ position: "relative", width: "140px", height: "140px" }}>
                      <svg viewBox="0 0 36 36" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
                        <circle cx="18" cy="18" r="15.915" fill="none" stroke="color-mix(in srgb, var(--midnight) 5%, transparent)" strokeWidth="3" />
                        <motion.circle
                          cx="18" cy="18" r="15.915" fill="none" stroke="var(--brand-red)" strokeWidth="3.5" strokeDasharray="75, 100" strokeLinecap="round"
                          initial={{ strokeDasharray: "0, 100" }} animate={{ strokeDasharray: "75, 100" }} transition={{ duration: 1.5 }}
                        />
                      </svg>
                      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                         <span style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--slate)" }}>{slide.contentLeft.value}%</span>
                         <span style={{ fontSize: "0.55rem", fontWeight: 700, color: "var(--eucalyptus)", textTransform: "uppercase" }}>{slide.contentLeft.label}</span>
                      </div>
                    </div>
                  )}

                  {slide.contentLeft.type === "funnel" && (
                    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {[
                        { l: "Traffic", w: "100%", c: "color-mix(in srgb, var(--midnight) 5%, transparent)" },
                        { l: "Chatting", w: "70%", c: "color-mix(in srgb, var(--midnight) 10%, transparent)" },
                        { l: "Identified", w: "45%", c: "var(--brand-red)" }
                      ].map((f, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                          <div style={{ width: "60px", fontSize: "0.65rem", fontWeight: 700 }}>{f.l}</div>
                          <motion.div 
                            initial={{ width: 0 }} animate={{ width: f.w }} transition={{ delay: i * 0.2 }}
                            style={{ height: "24px", background: f.c, borderRadius: "6px" }} 
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {slide.contentLeft.type === "bars" && (
                    <div style={{ width: "100%", height: "120px", display: "flex", alignItems: "flex-end", gap: "1rem", justifyContent: "center" }}>
                      {[
                        { val: 40, label: "Legacy", color: "color-mix(in srgb, var(--midnight) 10%, transparent)" },
                        { val: 90, label: <><span className="brand-i">i</span>Cloudy</>, color: "var(--brand-red)" },
                        { val: 65, label: "Bot Base", color: "color-mix(in srgb, var(--midnight) 5%, transparent)" }
                      ].map((b, i) => (
                        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                          <motion.div initial={{ height: 0 }} animate={{ height: b.val + "%" }} style={{ width: "30px", background: b.color, borderRadius: "8px 8px 0 0" }} />
                          <span style={{ fontSize: "0.6rem", fontWeight: 700 }}>{b.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p style={{ marginTop: "1rem", fontSize: "0.7rem", color: "var(--eucalyptus)", fontWeight: 500 }}>{slide.contentLeft.sub}</p>
                </div>

                {/* Visual Segment B */}
                <div style={{ padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <h5 style={{ fontWeight: 800, color: "var(--slate)", fontSize: "0.85rem", marginBottom: "1.5rem", textTransform: "uppercase" }}>{slide.contentRight.title}</h5>
                  
                  {slide.contentRight.type === "line" && (
                    <div style={{ height: "100px", width: "100%" }}>
                       <svg viewBox="0 0 100 40" style={{ width: "100%", height: "100%", overflow: "visible" }}>
                        <motion.path
                          d="M0,35 Q10,30 20,38 T40,25 T60,20 T80,15 T100,5" fill="none" stroke="var(--brand-red)" strokeWidth="2.5" strokeLinecap="round"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }}
                        />
                      </svg>
                    </div>
                  )}

                  {slide.contentRight.type === "nodes" && (
                    <div style={{ position: "relative", height: "100px", display: "flex", justifyContent: "center", gap: "0.5rem", alignItems: "center" }}>
                      {[1, 2, 3, 4, 5].map(n => (
                        <motion.div 
                          key={n}
                          animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }}
                          transition={{ repeat: Infinity, duration: 2, delay: n * 0.3 }}
                          style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--brand-red)" }} 
                        />
                      ))}
                      <div style={{ position: "absolute", bottom: 0, fontSize: "0.65rem", fontWeight: 700, color: "var(--eucalyptus)" }}>Global Sync: 99.8%</div>
                    </div>
                  )}

                  {slide.contentRight.type === "growth" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      <div style={{ fontSize: "2rem", fontWeight: 900, color: "var(--slate)" }}>+$24.8K</div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#4ade80", fontWeight: 700, fontSize: "0.85rem" }}>
                        <ArrowUpRight size={16} /> Accelerated Yield
                      </div>
                    </div>
                  )}

                  <p style={{ marginTop: "1rem", fontSize: "0.75rem", color: "#4ade80", fontWeight: 700 }}>{slide.contentRight.sub}</p>
                </div>

              </div>

              {/* Bottom Navigation Ribbon */}
              <div style={{ background: "var(--gradient-slate)", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.75rem", fontWeight: 600 }}>{slide.subtitle}</span>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  {SLIDES.map(s => (
                    <button 
                      key={s.id} 
                      onClick={() => setActiveSlide(s.id)}
                      style={{ 
                        width: "8px", height: "8px", borderRadius: "50%", padding: 0, border: "none", cursor: "pointer",
                        background: activeSlide === s.id ? "var(--brand-red)" : "rgba(255,255,255,0.2)",
                        transition: "all 0.3s ease"
                      }} 
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
