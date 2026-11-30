"use client";

import React from "react";
import { FileText, Calendar } from "lucide-react";

interface ExpItem {
  id: string;
  initials: string;
  badgeBg: string;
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
    id: "internzvalley",
    initials: "IV",
    badgeBg: "#2563EB",
    role: "Business Development Intern & Team Leader",
    company: "InternzValley",
    location: "Bangalore, KA",
    period: "Sep 2023 – Mar 2024",
    kpis: [
      { value: "5", label: "Interns Led" },
      { value: "+20%", label: "On-Time Tasks" },
      { value: "120+", label: "Leads Sourced" },
      { value: "-30%", label: "Search Time" },
    ],
    bullets: [
      "Led a team of 5 interns through goal setting, task delegation, and weekly performance monitoring, improving on-time task completion by 20%.",
      "Sourced and screened 120+ prospective leads, then coordinated interview-style follow-ups and candidate follow-ups with 80+ contacts across internal and external stakeholders.",
      "Maintained and updated lead records and trackers for 150+ entries, keeping confidentiality of contact information and cutting record-search time by 30%.",
      "Prepared weekly reports and documentation on market research findings for 40+ target accounts, supporting management decisions on outreach priorities.",
      "Completed 30+ hours of structured training in business development methodologies and applied it to onboarding and mentoring 3 new team members.",
    ],
    tags: [
      "Team Leadership",
      "Recruitment Sourcing",
      "Stakeholder Follow-Ups",
      "MS Excel Trackers",
      "Confidential Records",
      "Market Research",
      "Onboarding & Mentoring",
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
                    fontSize: "0.85rem",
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
                      <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--text-primary)" }}>
                        {exp.role}
                      </h3>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "0.94rem",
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
                      <Calendar size={13} color="#2563EB" />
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
                            fontSize: "1.35rem",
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
