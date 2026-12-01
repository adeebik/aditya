"use client";

import React, { useState } from "react";

interface SkillItem {
  name: string;
  category: "growth" | "tools" | "style";
  bg?: string;
  featured?: boolean;
}

const allSkills: SkillItem[] = [
  // Growth & Marketing
  { name: "Stakeholder Outreach", category: "growth", bg: "#E6F6F4", featured: true },
  { name: "Customer Feedback Analysis", category: "growth", bg: "#FFF3EB", featured: true },
  { name: "Performance Reporting", category: "growth", bg: "#ECFDF5" },
  { name: "Written Communication", category: "growth", bg: "#FFFFFF" },
  { name: "Campaign Conversion Tracking", category: "growth", bg: "#FFFBEB" },
  { name: "Student & Audience Engagement", category: "growth", bg: "#FFFFFF" },

  // Tools & Reporting
  { name: "MS Excel", category: "tools", bg: "#ECFDF5", featured: true },
  { name: "MS PowerPoint", category: "tools", bg: "#FFF3EB" },
  { name: "MS Word", category: "tools", bg: "#E6F6F4" },
  { name: "Operational KPI Dashboards", category: "tools", bg: "#FFFFFF" },
  { name: "Audit & Data Accuracy", category: "tools", bg: "#FFFBEB" },

  // Working Style
  { name: "Problem-Solving", category: "style", bg: "#E6F6F4" },
  { name: "Active Listening", category: "style", bg: "#FFFFFF" },
  { name: "Patience Under Pressure", category: "style", bg: "#FFF3EB" },
  { name: "Root-Cause Analysis", category: "style", bg: "#FFFFFF" },
  { name: "Cross-Functional Alignment", category: "style", bg: "#ECFDF5" },
];

export default function SkillsTools() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredSkills =
    activeTab === "all"
      ? allSkills
      : allSkills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" style={{ padding: "60px 0 90px 0" }}>
      <div className="container">
        {/* Section Header with sparkles */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <div style={{ position: "relative", display: "inline-block" }}>
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              style={{
                position: "absolute",
                left: "-45px",
                top: "-15px",
                transform: "rotate(-10deg)",
              }}
            >
              <path
                d="M12 28L4 32M16 18L6 14M24 12L20 2"
                stroke="#EA580C"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <h2 className="section-title" style={{ marginBottom: 0 }}>
              <span style={{ color: "var(--accent-coral)", marginRight: "4px" }}>*</span>
              skills<span className="dot">.</span>
            </h2>

            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              style={{
                position: "absolute",
                right: "-45px",
                top: "-15px",
                transform: "rotate(10deg)",
              }}
            >
              <path
                d="M28 28L36 32M24 18L34 14M16 12L20 2"
                stroke="#EA580C"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="section-subtitle" style={{ margin: "16px auto 32px auto", textAlign: "center" }}>
            Pairing structured{" "}
            <strong style={{ color: "var(--text-primary)" }}>MS Office &amp; Excel reporting</strong> with{" "}
            <strong style={{ color: "var(--text-primary)" }}>stakeholder outreach</strong>, feedback loops, and calm problem-solving under pressure.
          </p>

          {/* Filter Tabs */}
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "10px", marginBottom: "36px" }}>
            {[
              { id: "all", label: "All Capabilities" },
              { id: "growth", label: "Growth & Marketing" },
              { id: "tools", label: "MS Office & Reporting" },
              { id: "style", label: "Working Style" },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: "8px 20px",
                    borderRadius: "var(--radius-full)",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: "0.88rem",
                    border: "2px solid var(--border-dark)",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    backgroundColor: isActive ? "var(--bg-dark)" : "#FFFFFF",
                    color: isActive ? "#FFFFFF" : "var(--text-primary)",
                    boxShadow: isActive ? "var(--shadow-pop)" : "var(--shadow-pop-sm)",
                    transform: isActive ? "translateY(-2px)" : "none",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Sticker Pills Display */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "14px",
              maxWidth: "980px",
              margin: "0 auto",
            }}
          >
            {filteredSkills.map((skill, idx) => (
              <div
                key={idx}
                className="sticker-pill"
                style={{
                  padding: "12px 22px",
                  fontSize: "0.98rem",
                  backgroundColor: skill.bg || "#FFFFFF",
                }}
              >
                <span style={{ color: skill.featured ? "var(--accent-coral)" : "var(--accent-primary)" }}>
                  {skill.featured ? "★" : "✦"}
                </span>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tools & Capabilities Section */}
        <div style={{ marginTop: "80px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 className="section-title">
              toolkit<span className="dot">.</span>
            </h2>
            <p className="section-subtitle" style={{ margin: "0 auto", textAlign: "center" }}>
              The marketing, reporting, and interpersonal toolkit I rely on to drive outreach, track KPIs, and keep teams aligned.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: "28px",
            }}
          >
            {/* Card 1: Growth & Marketing */}
            <div
              className="editorial-card"
              style={{
                padding: "32px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "24px",
                    paddingBottom: "16px",
                    borderBottom: "2px solid var(--border-color)",
                  }}
                >
                  <h3 style={{ fontSize: "1.28rem", fontWeight: 700 }}>
                    Growth &amp; Marketing
                  </h3>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      background: "var(--accent-coral-bg)",
                      color: "#C2410C",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-full)",
                    }}
                  >
                    Core Focus
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#E6F6F4", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)", color: "#0F766E" }}>
                      SO
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Stakeholder Outreach</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>SPOC</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        High-volume client, vendor, and campus communication with rapid follow-through
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFF3EB", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)", color: "#C2410C" }}>
                      CF
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Feedback Analysis</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Campaigns</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Turning user insights and complaints into root-cause fixes and higher conversion
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#ECFDF5", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)", color: "#047857" }}>
                      WC
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Written Communication</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Clarity</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Structured leadership summaries, crisp outreach copy, and audit documentation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: MS Office & Reporting */}
            <div
              className="editorial-card"
              style={{
                padding: "32px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "24px",
                    paddingBottom: "16px",
                    borderBottom: "2px solid var(--border-color)",
                  }}
                >
                  <h3 style={{ fontSize: "1.28rem", fontWeight: 700 }}>
                    MS Office &amp; Reporting
                  </h3>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      background: "var(--accent-primary-light)",
                      color: "var(--accent-primary)",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-full)",
                    }}
                  >
                    Data Stack
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#ECFDF5", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)", color: "#047857" }}>
                      XL
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>MS Excel</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>KPIs</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Weekly &amp; monthly KPI reporting from daily records, fulfillment speed &amp; conversion tracking
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFF3EB", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)", color: "#C2410C" }}>
                      PP
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>MS PowerPoint</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Decks</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Executive KPI briefings, operational reviews, and stakeholder presentations
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#E6F6F4", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)", color: "#0F766E" }}>
                      WD
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>MS Word</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>SOPs</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Audit-clean shipment documentation, process playbooks, and compliance logs
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Working Style */}
            <div
              className="editorial-card"
              style={{
                padding: "32px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "24px",
                    paddingBottom: "16px",
                    borderBottom: "2px solid var(--border-color)",
                  }}
                >
                  <h3 style={{ fontSize: "1.28rem", fontWeight: 700 }}>
                    Working Style
                  </h3>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      background: "var(--accent-green-bg)",
                      color: "#047857",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-full)",
                    }}
                  >
                    Execution
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFFFF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)" }}>
                      PS
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Problem-Solving</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>RCA</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Tracing root causes behind recurring bottlenecks and driving team-wide fixes
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFFFF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)" }}>
                      AL
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Active Listening</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Empathy</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Translating client, vendor, and user pain points into actionable improvements
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFFFF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)" }}>
                      PP
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Patience Under Pressure</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Ops</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Steady coordination across fast-moving daily queues and tight operational SLAs
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
