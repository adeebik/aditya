"use client";

import React, { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ProjectData, ProjectVisual } from "./ProjectModal";

export const projectsData: ProjectData[] = [
  {
    id: "south-indian-bank-study",
    num: "01",
    category: "HR Research & Excel Analytics",
    title: "Employee Perception of Allowance Schemes",
    subtitle: "South Indian Bank, Bengaluru • Survey Design & HR Benefits Analysis",
    description:
      "Designed and conducted an employee survey study on allowance schemes across 30+ respondents, analyzing results in MS Excel and presenting findings on HR benefits and engagement while keeping all responses strictly confidential.",
    fullStory: [
      "Structured an anonymous survey questionnaire to capture employee perspectives on existing allowance schemes, perceived fairness, and overall workplace satisfaction.",
      "Cleaned, tabulated, and analyzed responses from 30+ participants in MS Excel to surface clear patterns across benefits awareness and employee engagement.",
      "Compiled a management-ready summary and presentation highlighting actionable insights on HR benefits while safeguarding respondent confidentiality at every stage.",
    ],
    metrics: [
      { value: "30+", label: "Survey Respondents", arrow: true },
      { value: "100%", label: "Response Confidentiality", arrow: true },
      { value: "Excel", label: "Data Analysis & Charts", arrow: true },
    ],
    highlights: [
      "Survey Questionnaire Design",
      "MS Excel Data Tabulation & Analysis",
      "HR Benefits & Engagement Findings",
      "Strict Respondent Confidentiality",
    ],
    visualType: "bank-survey",
    tags: [
      "HR Research",
      "Employee Engagement",
      "MS Excel",
      "Survey Analysis",
      "HR Benefits",
      "Presentation",
    ],
  },
  {
    id: "lead-tracker-optimization",
    num: "02",
    category: "HR & Operations Trackers",
    title: "150+ Entry Contact Tracker & Follow-Up Pipeline",
    subtitle: "InternzValley, Bangalore • Recruitment-Style Screening & Data Hygiene",
    description:
      "Maintained and updated centralized lead and stakeholder trackers for 150+ entries, safeguarding contact confidentiality and cutting record-search time by 30% while coordinating follow-ups with 80+ contacts.",
    fullStory: [
      "Standardized record fields and status tags across 150+ entries so team members could locate contact histories and follow-up stages without duplication.",
      "Coordinated interview-style and candidate follow-ups with 80+ internal and external stakeholders after screening 120+ prospective leads.",
      "Cut record-search time by 30% through disciplined tracker maintenance and strict confidentiality protocols for contact information.",
    ],
    metrics: [
      { value: "150+", label: "Tracker Entries Maintained", arrow: true },
      { value: "30%", label: "Faster Record Lookup", arrow: true },
      { value: "80+", label: "Stakeholder Follow-Ups", arrow: true },
    ],
    highlights: [
      "150+ Standardized Contact Records",
      "30% Reduction in Record-Search Time",
      "80+ Interview-Style Follow-Ups",
      "Confidentiality of Contact Data",
    ],
    visualType: "tracker-ops",
    tags: [
      "HR Trackers",
      "Recruitment Sourcing",
      "MS Excel",
      "Stakeholder Coordination",
      "Data Confidentiality",
    ],
  },
  {
    id: "market-research-mentoring",
    num: "03",
    category: "Market Research & Team Leadership",
    title: "40+ Target Account Research & Intern Onboarding",
    subtitle: "InternzValley, Bangalore • Weekly Management Reporting & Mentoring",
    description:
      "Prepared weekly documentation and market research reports across 40+ target accounts to guide outreach priorities, while leading 5 interns (+20% on-time completion) and mentoring 3 new team members.",
    fullStory: [
      "Synthesized market research findings for 40+ target accounts into structured weekly reports and documentation for management decision-making.",
      "Applied 30+ hours of structured training in business development methodologies to onboard and mentor 3 new team members smoothly.",
      "Delegated tasks, set clear goals, and monitored weekly progress for a 5-intern team, lifting on-time task completion by 20%.",
    ],
    metrics: [
      { value: "40+", label: "Target Accounts Documented", arrow: true },
      { value: "+20%", label: "On-Time Task Completion", arrow: true },
      { value: "3", label: "New Members Mentored", arrow: true },
    ],
    highlights: [
      "Weekly Executive Reporting",
      "5-Intern Team Delegation & Tracking",
      "30+ Hours Methodology Training",
      "Structured Onboarding & Mentoring",
    ],
    visualType: "market-research",
    tags: [
      "Market Research",
      "Reporting & Documentation",
      "Team Leadership",
      "MS Word & PowerPoint",
      "Onboarding",
    ],
  },
];

interface ProjectsProps {
  onSelectProject: (project: ProjectData) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projectsData
      : projectsData.filter((p) => {
          if (activeFilter === "hr") return p.category.includes("HR Research");
          if (activeFilter === "ops") return p.category.includes("Trackers");
          if (activeFilter === "research") return p.category.includes("Market Research");
          return true;
        });

  return (
    <section id="projects" style={{ padding: "0 0 100px 0" }}>
      {/* Dark Segment Title Banner */}
      <div
        className="dark-segment"
        style={{
          padding: "70px 0",
          borderTop: "3px solid var(--border-dark)",
          borderBottom: "3px solid var(--border-dark)",
          marginBottom: "70px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <span
              className="text-outline"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(4.5rem, 9vw, 7.5rem)",
                lineHeight: 0.9,
                userSelect: "none",
              }}
            >
              00
            </span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.6rem, 6vw, 5rem)",
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "-0.04em",
                margin: 0,
                lineHeight: 1,
              }}
            >
              featured <span style={{ fontStyle: "italic", fontWeight: 400 }}>Projects</span>
            </h2>
          </div>

          <p
            style={{
              color: "#A3AAC0",
              fontSize: "1.08rem",
              maxWidth: "640px",
              margin: "16px auto 0 auto",
            }}
          >
            HR benefits survey research, confidential tracker optimization, and weekly management reporting backed by measurable outcomes.
          </p>

          <div
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              marginTop: "24px",
              color: "var(--accent-amber)",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "32px",
                borderRadius: "10px",
                border: "2px solid #555C6E",
                display: "flex",
                justifyContent: "center",
                paddingTop: "6px",
              }}
            >
              <div
                style={{
                  width: "4px",
                  height: "8px",
                  borderRadius: "2px",
                  backgroundColor: "var(--accent-amber)",
                }}
              />
            </div>
            <ChevronDown size={18} />
          </div>
        </div>
      </div>

      <div className="container">
        {/* Filter Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "50px",
          }}
        >
          {[
            { id: "all", label: "All Projects" },
            { id: "hr", label: "HR Survey & Benefits" },
            { id: "ops", label: "Trackers & Operations" },
            { id: "research", label: "Research & Leadership" },
          ].map((btn) => {
            const isActive = activeFilter === btn.id;
            return (
              <button
                key={btn.id}
                onClick={() => setActiveFilter(btn.id)}
                style={{
                  padding: "8px 20px",
                  borderRadius: "var(--radius-full)",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  border: "2px solid var(--border-dark)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  backgroundColor: isActive ? "var(--bg-dark)" : "#FFFFFF",
                  color: isActive ? "#FFFFFF" : "var(--text-primary)",
                  boxShadow: isActive ? "var(--shadow-pop)" : "var(--shadow-pop-sm)",
                  transform: isActive ? "translateY(-2px)" : "none",
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "50px" }}>
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="editorial-card project-item-card"
              style={{
                padding: "40px",
                border: "2.5px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
                borderRadius: "var(--radius-xl)",
                display: "grid",
                gap: "36px",
                alignItems: "center",
              }}
            >
              {/* Content Column */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.25rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      background: "var(--bg-canvas)",
                      padding: "4px 12px",
                      borderRadius: "8px",
                      border: "1.5px solid var(--border-dark)",
                    }}
                  >
                    {proj.num}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "var(--accent-primary)",
                      background: "var(--accent-primary-light)",
                      padding: "4px 14px",
                      borderRadius: "var(--radius-full)",
                    }}
                  >
                    {proj.category}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "clamp(1.45rem, 2.6vw, 2rem)",
                    fontWeight: 700,
                    lineHeight: 1.2,
                    marginBottom: "8px",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {proj.title}
                </h3>

                <div
                  style={{
                    fontSize: "0.88rem",
                    fontWeight: 700,
                    color: "var(--text-muted)",
                    marginBottom: "14px",
                  }}
                >
                  {proj.subtitle}
                </div>

                <p
                  style={{
                    fontSize: "1.02rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    marginBottom: "24px",
                  }}
                >
                  {proj.description}
                </p>

                {/* Metric Boxes */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                    gap: "12px",
                    marginBottom: "24px",
                  }}
                >
                  {proj.metrics.map((m, idx) => (
                    <div key={idx} className="metric-box">
                      <div className="metric-value">
                        <span>{m.value}</span>
                        {m.arrow && <span className="metric-arrow">↑</span>}
                      </div>
                      <div className="metric-label">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights List */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "28px",
                  }}
                >
                  {proj.highlights.map((h, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        background: "#EFF1F5",
                        color: "var(--text-primary)",
                        padding: "5px 12px",
                        borderRadius: "var(--radius-full)",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      <span style={{ color: "var(--accent-primary)" }}>✓</span>
                      <span>{h}</span>
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onSelectProject(proj)}
                  className="btn-primary"
                  style={{ width: "100%", maxWidth: "260px" }}
                >
                  <span>View Case Study</span>
                  <ArrowUpRight size={18} />
                </button>
              </div>

              {/* Interactive Visual Card */}
              <div
                onClick={() => onSelectProject(proj)}
                style={{
                  position: "relative",
                  width: "100%",
                  height: "340px",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  border: "2px solid var(--border-dark)",
                  boxShadow: "var(--shadow-pop-sm)",
                  cursor: "pointer",
                }}
              >
                <ProjectVisual type={proj.visualType} />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "rgba(17, 19, 24, 0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: 0,
                    transition: "opacity 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}
                >
                  <span
                    className="btn-primary"
                    style={{
                      boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
                      pointerEvents: "none",
                    }}
                  >
                    <span>Inspect Project</span>
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
