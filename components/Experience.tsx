"use client";

import React from "react";
import { FileText, Calendar } from "lucide-react";

interface ExpItem {
  id: string;
  initials: string;
  badgeBg: string;
  badgeType?: string;
  role: string;
  company: string;
  location: string;
  period: string;
  kpis: { value: string; label: string }[];
  bullets: string[];
  tags: string[];
}

const experiences: ExpItem[] = [
  {
    id: "a4g-growth-intern",
    initials: "A4G",
    badgeBg: "#EA580C",
    badgeType: "Internship",
    role: "Growth Intern",
    company: "A4G Impact Collaborative",
    location: "Patron Program & Partnerships",
    period: "November 2026 – Present",
    kpis: [
      { value: "Patron", label: "Program Expansion" },
      { value: "360°", label: "Stakeholder Outreach" },
      { value: "Strategic", label: "Networking Initiatives" },
      { value: "Active", label: "Current Role" },
    ],
    bullets: [
      "Contributing to the development and expansion of the Patron Program through strategic outreach, engagement, and relationship management.",
      "Identifying and engaging with key stakeholders, industry professionals, and potential patrons whose expertise, influence, and vision align with A4G's mission and objectives.",
      "Driving strategic networking initiatives to establish meaningful professional relationships and explore potential collaborations.",
      "Building a sustainable ecosystem of trusted individuals who can contribute their expertise, resources, and support towards A4G's long-term vision.",
      "Supporting organisational growth by strengthening stakeholder relationships and developing a collaborative network built on shared values, mutual trust, and long-term impact.",
    ],
    tags: [
      "Patron Program",
      "Strategic Outreach",
      "Stakeholder Engagement",
      "Relationship Management",
      "Networking",
      "Ecosystem Building",
    ],
  },
  {
    id: "indigo-cargo",
    initials: "6E",
    badgeBg: "#0F766E",
    badgeType: "Full-Time",
    role: "Executive, Cargo Operations",
    company: "IndiGo",
    location: "Delhi",
    period: "January 2024 – February 2026",
    kpis: [
      { value: "2+ Yrs", label: "Operations Tenure" },
      { value: "Hrs → Mins", label: "Resolution Speed" },
      { value: "6 Mos", label: "Delay Root-Cause Fix" },
      { value: "0", label: "Audit Findings" },
    ],
    bullets: [
      "Cut average issue-resolution time from hours to minutes across high-volume daily client and vendor requests, serving as the single point of contact between clients, vendors, and internal teams.",
      "Reduced recurring operational delays and client complaints within the first 6 months by tracing root causes and rallying teammates to implement lasting fixes.",
      "Delivered weekly and monthly operational KPI reports to leadership—built in MS Excel from daily operational records—to track productivity, order fulfillment time, and supply chain speed.",
      "Kept all shipments 100% audit-clean (zero compliance findings) by owning documentation and data accuracy end to end.",
    ],
    tags: [
      "Stakeholder Communication",
      "Root-Cause Analysis",
      "Excel KPI Reporting",
      "Cross-Functional Ops",
      "Audit Compliance",
      "Supply Chain Speed",
      "Process Improvement",
    ],
  },
];

interface ExperienceProps {
  onOpenResume: () => void;
}

export default function Experience({ onOpenResume }: ExperienceProps) {
  return (
    <section id="experience" style={{ padding: "70px 0 90px 0" }}>
      <div className="container">
        {/* Section Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "36px",
          }}
        >
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            experience<span className="dot">.</span>
          </h2>

          <button
            onClick={onOpenResume}
            className="btn-outline"
            style={{
              fontSize: "0.88rem",
              padding: "9px 20px",
              borderRadius: "var(--radius-full)",
            }}
          >
            <FileText size={15} />
            <span>View Full Resume</span>
          </button>
        </div>

        {/* Timeline with company badge */}
        <div style={{ position: "relative", paddingLeft: "36px" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "14px",
              top: "20px",
              bottom: "20px",
              width: "3px",
              backgroundColor: "var(--border-color)",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
            {experiences.map((exp) => (
              <div key={exp.id} style={{ position: "relative" }}>
                {/* Initials badge on timeline */}
                <div
                  style={{
                    position: "absolute",
                    left: "-36px",
                    top: "0px",
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    backgroundColor: exp.badgeBg,
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: exp.initials.length > 2 ? "0.68rem" : "0.82rem",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                    border: "2px solid #ffffff",
                    zIndex: 2,
                  }}
                >
                  {exp.initials}
                </div>

                {/* Editorial Card Content */}
                <div
                  className="editorial-card"
                  style={{
                    padding: "28px 32px",
                    border: "2px solid var(--border-dark)",
                    boxShadow: "var(--shadow-pop)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                        <h3 style={{ fontSize: "1.32rem", fontWeight: 700, color: "var(--text-primary)" }}>
                          {exp.role}
                        </h3>
                        {exp.badgeType && (
                          <span
                            style={{
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              padding: "2px 9px",
                              borderRadius: "var(--radius-full)",
                              background: exp.badgeType === "Internship" ? "var(--accent-coral-bg)" : "var(--accent-primary-light)",
                              color: exp.badgeType === "Internship" ? "#C2410C" : "var(--accent-primary)",
                            }}
                          >
                            {exp.badgeType}
                          </span>
                        )}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "0.96rem",
                          fontWeight: 700,
                          color: "var(--accent-primary)",
                          marginTop: "4px",
                        }}
                      >
                        <span>{exp.company}</span>
                        <span>•</span>
                        <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "var(--bg-canvas)",
                        border: "1.5px solid var(--border-dark)",
                        padding: "5px 14px",
                        borderRadius: "var(--radius-full)",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                      }}
                    >
                      <Calendar size={13} color={exp.badgeBg} />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Quick Impact KPIs Strip */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                      gap: "10px",
                      marginBottom: "20px",
                    }}
                  >
                    {exp.kpis.map((kpi, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: "var(--bg-canvas)",
                          border: "1px solid var(--border-color)",
                          borderRadius: "var(--radius-md)",
                          padding: "10px 14px",
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "1.26rem",
                            fontWeight: 700,
                            color: "var(--text-primary)",
                            lineHeight: 1.1,
                          }}
                        >
                          {kpi.value}
                        </div>
                        <div style={{ fontSize: "0.76rem", fontWeight: 600, color: "var(--text-muted)", marginTop: "2px" }}>
                          {kpi.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bulleted Points */}
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: "16px 0",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {exp.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                          fontSize: "0.95rem",
                          color: "var(--text-secondary)",
                          lineHeight: 1.58,
                        }}
                      >
                        <span
                          style={{
                            color: exp.badgeBg,
                            marginTop: "2px",
                            flexShrink: 0,
                            fontWeight: 900,
                          }}
                        >
                          •
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Competency Pill Tags */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginTop: "18px",
                      paddingTop: "14px",
                      borderTop: "1px dashed var(--border-color)",
                    }}
                  >
                    {exp.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          background: "var(--bg-canvas)",
                          color: "var(--text-primary)",
                          border: "1px solid var(--border-color)",
                          padding: "4px 10px",
                          borderRadius: "var(--radius-full)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
