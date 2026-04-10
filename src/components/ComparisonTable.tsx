"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const brandify = (text: string) => {
  return text.split(/(iCloudy)/g).map((part, idx) => part === "iCloudy" ? <span key={idx}><span className="brand-i">i</span>Cloudy</span> : part);
};

const COMPARISON_DATA = [
  { feature: "B2B Lead Qualification", icloudy: true, traditional: true, generic: false },
  { feature: "Native CRM Sync (HubSpot/SF)", icloudy: true, traditional: false, generic: false },
  { feature: "Intent-Based NLU Core", icloudy: true, traditional: false, generic: true },
  { feature: "Custom Knowledge Training", icloudy: true, traditional: false, generic: true },
  { feature: "Multi-Channel Deployment", icloudy: true, traditional: true, generic: false },
  { feature: "Real-Time Lead Scoring", icloudy: true, traditional: false, generic: false },
  { feature: "Enterprise Security (E2EE)", icloudy: true, traditional: true, generic: false },
  { feature: "White-Labeling Support", icloudy: true, traditional: false, generic: false },
  { feature: "Self-Learning Optimization", icloudy: true, traditional: false, generic: true },
  { feature: "Sub-100ms Global Latency", icloudy: true, traditional: false, generic: false },
  { feature: "Custom Human Handover", icloudy: true, traditional: true, generic: false },
  { feature: "24/7 Priority Enterprise SLA", icloudy: true, traditional: false, generic: false },
];

export default function ComparisonTable() {
  return (
    <section id="comparison" className="section-container" style={{ background: "var(--background)", padding: "8rem 1.5rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--brand-red)", textTransform: "uppercase", letterSpacing: "0.15em", display: "block", marginBottom: "1rem" }}>The {brandify("iCloudy")} Advantage</span>
          <h2 className="heading-xl" style={{ fontSize: "clamp(2.5rem, 6vw, 3.5rem)", marginBottom: "1.5rem" }}>Direct Comparison</h2>
          <p style={{ color: "var(--eucalyptus)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>
            See how {brandify("iCloudy")} redefines the standard for intelligent enterprise communication.
          </p>
        </motion.div>

        <div style={{ borderRadius: "32px", border: "1.5px solid var(--sage)", background: "var(--surface)", backdropFilter: "blur(10px)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "800px" }}>
            <thead style={{ position: "sticky", top: "5rem", zIndex: 40 }}>
              <tr>
                <th style={{ padding: "1.25rem 2.5rem", textAlign: "left", fontSize: "1.1rem", fontWeight: 800, color: "var(--slate)", width: "30%", background: "var(--surface)", borderBottom: "1.5px solid var(--sage)", borderTopLeftRadius: "30px" }}>Features</th>
                <th style={{
                  padding: "1.25rem 2.5rem",
                  textAlign: "center",
                  fontSize: "1.2rem",
                  fontWeight: 900,
                  color: "white",
                  background: "var(--gradient-btn)",
                  width: "23.33%",
                  borderBottom: "1.5px solid var(--sage)",
                  boxShadow: "0 10px 20px color-mix(in srgb, var(--brand-red) 15%, transparent)"
                }}>
                  {brandify("iCloudy")}
                </th>
                <th style={{ padding: "1.25rem 2.5rem", textAlign: "center", fontSize: "1rem", fontWeight: 700, color: "color-mix(in srgb, var(--slate) 70%, transparent)", width: "23.33%", background: "var(--surface)", borderBottom: "1.5px solid var(--sage)" }}>Traditional Chatbots</th>
                <th style={{ padding: "1.25rem 2.5rem", textAlign: "center", fontSize: "1rem", fontWeight: 700, color: "color-mix(in srgb, var(--slate) 70%, transparent)", width: "23.33%", background: "var(--surface)", borderBottom: "1.5px solid var(--sage)", borderTopRightRadius: "30px" }}>Generic AI</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_DATA.map((row, i) => (
                <tr key={i} style={{ borderBottom: i === COMPARISON_DATA.length - 1 ? "none" : "1px solid rgba(211, 212, 203, 0.4)" }}>
                  <td style={{ padding: "0.85rem 2.5rem", fontSize: "0.95rem", fontWeight: 700, color: "var(--slate)", background: "var(--surface)" }}>{row.feature}</td>

                  {/* iCloudy Column */}
                  <td style={{
                    padding: "0.85rem",
                    textAlign: "center",
                    background: "var(--card)", // 20% Darken look shade
                    borderLeft: "1.5px solid color-mix(in srgb, var(--midnight) 8%, transparent)",
                    borderRight: "1.5px solid color-mix(in srgb, var(--midnight) 8%, transparent)"
                  }}>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#4ade80", display: "flex", alignItems: "center", justifyContent: "center", color: "white", boxShadow: "0 4px 10px rgba(74, 222, 128, 0.3)" }}>
                        <Check size={16} strokeWidth={3} />
                      </div>
                    </div>
                  </td>

                  {/* Traditional Column */}
                  <td style={{ padding: "1rem", textAlign: "center" }}>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      {row.traditional ? (
                        <Check size={20} color="#4ade80" strokeWidth={2.5} />
                      ) : (
                        <X size={20} color="#ff3b30" strokeWidth={2.5} />
                      )}
                    </div>
                  </td>

                  {/* Generic AI Column */}
                  <td style={{ padding: "1rem", textAlign: "center" }}>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      {row.generic ? (
                        <Check size={20} color="#4ade80" strokeWidth={2.5} />
                      ) : (
                        <X size={20} color="#ff3b30" strokeWidth={2.5} />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            marginTop: "4rem",
            padding: "2rem",
            borderRadius: "24px",
            background: "var(--gradient-slate)",
            color: "white",
            textAlign: "center",
            boxShadow: "0 20px 40px color-mix(in srgb, var(--midnight) 15%, transparent)"
          }}
        >
          <p style={{ fontSize: "1.1rem", fontWeight: 600, opacity: 0.9, lineHeight: 1.6 }}>
            {brandify("iCloudy")} is engineered for high-growth enterprises that demand <span style={{ color: "var(--arctic)" }}>precision</span>, <span style={{ color: "var(--arctic)" }}>security</span>, and <span style={{ color: "var(--arctic)" }}>seamless integration</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
