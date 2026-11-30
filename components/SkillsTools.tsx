"use client";

import React, { useState } from "react";

interface SkillItem {
  name: string;
  category: "hr" | "biz" | "tools";
  bg?: string;
  featured?: boolean;
}

const allSkills: SkillItem[] = [
  // Featured Analytics & Office Tools (explicitly highlighted)
  { name: "Power BI", category: "tools", bg: "#FFFBEB", featured: true },
  { name: "MS Excel", category: "tools", bg: "#ECFDF5", featured: true },
  { name: "Tableau", category: "tools", bg: "#EFF6FF" },
  { name: "MS Word", category: "tools", bg: "#FFFFFF" },
  { name: "MS PowerPoint", category: "tools", bg: "#FFFFFF" },

  // HR & Recruitment
  { name: "HR Operations", category: "hr", bg: "#EFF6FF" },
  { name: "Employee Engagement", category: "hr", bg: "#FFFFFF" },
  { name: "Recruitment Sourcing", category: "hr", bg: "#ECFDF5" },
  { name: "HR Reports", category: "hr", bg: "#FFFBEB" },
  { name: "HR Trackers & Records", category: "hr", bg: "#FFFFFF" },
  { name: "Onboarding & Mentoring", category: "hr", bg: "#EFF6FF" },

  // Business & Marketing
  { name: "Market Research", category: "biz", bg: "#FFFFFF" },
  { name: "Lead Generation", category: "biz", bg: "#EFF6FF" },
  { name: "Customer Outreach", category: "biz", bg: "#FFFBEB" },
  { name: "Digital Marketing", category: "biz", bg: "#FFFFFF" },
  { name: "Reporting & Documentation", category: "biz", bg: "#ECFDF5" },
  { name: "Team Leadership", category: "biz", bg: "#FFFFFF" },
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
                stroke="#2563EB"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <h2 className="section-title" style={{ marginBottom: 0 }}>
              <span style={{ color: "var(--accent-primary)", marginRight: "4px" }}>*</span>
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
                stroke="#2563EB"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="section-subtitle" style={{ margin: "16px auto 32px auto", textAlign: "center" }}>
            Combining HR operations, recruitment sourcing, and team coordination with structured data reporting in{" "}
            <strong style={{ color: "var(--text-primary)" }}>Power BI</strong>,{" "}
            <strong style={{ color: "var(--text-primary)" }}>MS Excel</strong>, and{" "}
            <strong style={{ color: "var(--text-primary)" }}>Tableau</strong>.
          </p>

          {/* Filter Tabs */}
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "10px", marginBottom: "36px" }}>
            {[
              { id: "all", label: "All Skills" },
              { id: "hr", label: "HR & Recruitment" },
              { id: "tools", label: "Power BI, Excel & Tools" },
              { id: "biz", label: "Business & Marketing" },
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
                <span style={{ color: skill.featured ? "var(--accent-amber)" : "var(--accent-primary)" }}>
                  {skill.featured ? "★" : "✦"}
                </span>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tools Section */}
        <div style={{ marginTop: "80px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 className="section-title">
              tools<span className="dot">.</span>
            </h2>
            <p className="section-subtitle" style={{ margin: "0 auto", textAlign: "center" }}>
              Core analytics, reporting, and productivity tools I use to track pipelines, analyze survey data, and support management decisions.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: "28px",
            }}
          >
            {/* Card 1: BI & Data Analytics */}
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
                    Analytics &amp; BI
                  </h3>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      background: "var(--accent-amber-bg)",
                      color: "#B45309",
                      padding: "4px 10px",
                      borderRadius: "var(--radius-full)",
                    }}
                  >
                    Core Focus
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFBEB", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)", color: "#B45309" }}>
                      BI
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Power BI</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Dashboards</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Interactive HR &amp; outreach KPI dashboards, visual reporting &amp; trend summaries
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#ECFDF5", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)", color: "#047857" }}>
                      XL
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>MS Excel</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Analysis</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Survey analysis, 150+ entry trackers, structured filtering &amp; weekly reports
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#EFF6FF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)", color: "#1D4ED8" }}>
                      TB
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Tableau</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Visuals</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Data storytelling, metric comparisons &amp; stakeholder-ready visual charts
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: MS Office & Documentation */}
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
                    3 Suites
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFFFF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)" }}>
                      W
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>MS Word</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Docs</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Market research briefs, HR reports, SOPs &amp; weekly outreach summaries
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFFFF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)" }}>
                      P
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>MS PowerPoint</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Decks</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Presenting employee perception findings, benefits insights &amp; team reviews
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFFFF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)" }}>
                      TR
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>HR &amp; Lead Trackers</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Workflow</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Confidential contact databases, follow-up pipelines &amp; 30% faster lookup
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: HR & Business Operations */}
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
                    HR &amp; Outreach Ops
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
                    People Ops
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFFFF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)" }}>
                      HR
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Recruitment Sourcing</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Screening</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Prospective screening, interview-style calls &amp; stakeholder coordination
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFFFF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)" }}>
                      EE
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Employee Engagement</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Surveys</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Confidential employee surveys, allowance perception &amp; onboarding mentoring
                      </p>
                    </div>
                  </div>

                  <div style={{ background: "var(--bg-canvas)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "8px", backgroundColor: "#FFFFFF", border: "1.5px solid var(--border-dark)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 800, fontSize: "0.82rem", boxShadow: "var(--shadow-pop-sm)" }}>
                      DM
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                        <h4 style={{ fontSize: "0.98rem", fontWeight: 700 }}>Digital Marketing</h4>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", background: "#FFFFFF", padding: "2px 6px", borderRadius: "4px", border: "1px solid var(--border-color)" }}>Certified</span>
                      </div>
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.45 }}>
                        Google Digital Garage certified; market research &amp; customer outreach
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
