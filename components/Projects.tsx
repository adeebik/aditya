"use client";

import React, { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ProjectData, ProjectVisual } from "./ProjectModal";

export const projectsData: ProjectData[] = [
  {
    id: "totem-live-entrepreneurship",
    num: "01",
    category: "Entrepreneurship & Brand",
    title: "TOT’EM – Co-Founder | Live Entrepreneurship Project",
    subtitle: "Where Folklore Meets Forest • Tote Bag Brand & Group Sales",
    description:
      "Established TOT’EM, a tote bag brand, as part of a team-based live entrepreneurship project—leading product promotion, marketing, and group sales activities to generate ₹15,000 in total sales.",
    fullStory: [
      "Co-founded TOT’EM around the storytelling identity 'Where Folklore meets Forest — Carried by wing, rooted by mountain, held by story,' crafting distinct product editions including botanical cream canvas and gold-embroidered black totes.",
      "Spearheaded product promotion, marketing outreach, and coordinated group sales drives across buyers, converting brand interest into ₹15,000 in total sales.",
      "Built hands-on capability in brand positioning, customer engagement, pricing conversations, and end-to-end sales management.",
    ],
    metrics: [
      { value: "₹15,000", label: "Total Sales Generated", arrow: true },
      { value: "Co-Founder", label: "Team Venture Role", arrow: false },
      { value: "Brand + Sales", label: "End-to-End Execution", arrow: false },
    ],
    highlights: [
      "Brand Identity & Product Positioning",
      "Product Promotion & Marketing",
      "Group Sales Activities (₹15,000)",
      "Customer Engagement & Sales Management",
    ],
    visualType: "totem-brand",
    gallery: [
      {
        src: "/projects/totem-cream.jpg",
        caption: "TOT'EM Cream Botanical Edition — \"Where Folklore meets Forest\"",
      },
      {
        src: "/projects/totem-black.jpg",
        caption: "TOT'EM Black Crest Edition — Gold-Embroidered Emblem",
      },
      {
        src: "/projects/totem-brand.jpg",
        caption: "TOT'EM Brand Identity — \"Carried by wing, rooted by mountain, held by story.\"",
      },
    ],
    tags: [
      "Brand Development",
      "Marketing & Promotion",
      "Sales Management",
      "Customer Engagement",
      "Entrepreneurship",
    ],
  },
  {
    id: "issue-resolution-spoc",
    num: "02",
    category: "Stakeholder & Client Ops",
    title: "High-Volume Issue Resolution & Single-Point Coordination",
    subtitle: "IndiGo Cargo Operations, Delhi • Hours-to-Minutes Turnaround",
    description:
      "Served as the single point of contact between clients, vendors, and internal operations teams—cutting average issue-resolution time from hours to minutes across high-volume daily requests.",
    fullStory: [
      "Triaged urgent client and vendor escalations across daily cargo queues, replacing fragmented handoffs with clear single-owner communication.",
      "Coordinated directly across internal teams and external vendors so bottlenecks were resolved in minutes rather than stalling for hours.",
      "Built the responsive communication habits and stakeholder follow-through directly applicable to high-velocity growth, community outreach, and partnership building.",
    ],
    metrics: [
      { value: "Hrs → Mins", label: "Issue Resolution Time", arrow: true },
      { value: "360°", label: "Client & Vendor SPOC", arrow: false },
      { value: "Daily", label: "High-Volume Queue", arrow: false },
    ],
    highlights: [
      "Single Point of Contact (SPOC)",
      "Cross-Functional Team Alignment",
      "Rapid Escalation Turnaround",
      "Clear Written & Verbal Updates",
    ],
    visualType: "resolution-spoc",
    tags: [
      "Stakeholder Outreach",
      "Cross-Functional Teams",
      "Active Listening",
      "Patience Under Pressure",
      "Written Communication",
    ],
  },
  {
    id: "root-cause-audit-compliance",
    num: "03",
    category: "Process & Compliance",
    title: "Root-Cause Delay Reduction & Zero-Finding Audit Governance",
    subtitle: "IndiGo Cargo Operations, Delhi • First 6 Months Process Fix",
    description:
      "Reduced recurring operational delays and client complaints within the first 6 months by tracing root causes and rallying teammates around process fixes—while keeping every shipment 100% audit-clean.",
    fullStory: [
      "Analyzed recurring complaints and delay patterns during my first 6 months to uncover underlying process gaps rather than applying temporary patches.",
      "Partnered with teammates across shifts to standardize corrective workflows, cutting repeat escalations significantly.",
      "Owned end-to-end shipment documentation and data accuracy, achieving zero compliance findings across all audits.",
    ],
    metrics: [
      { value: "6 Mos", label: "Recurring Delays Reduced", arrow: true },
      { value: "0", label: "Audit Compliance Findings", arrow: false },
      { value: "100%", label: "Audit-Clean Shipments", arrow: true },
    ],
    highlights: [
      "Root-Cause Feedback Analysis",
      "Team-Wide Process Adoption",
      "End-to-End Documentation",
      "Zero Audit Findings Record",
    ],
    visualType: "audit-rootcause",
    tags: [
      "Customer Feedback Analysis",
      "Problem-Solving",
      "Audit Compliance",
      "Process Optimization",
      "Data Accuracy",
    ],
  },
  {
    id: "excel-kpi-reporting",
    num: "04",
    category: "Analytics & Reporting",
    title: "Leadership Operational KPI Reporting in MS Excel",
    subtitle: "IndiGo Cargo Operations, Delhi • Weekly & Monthly Visibility",
    description:
      "Built weekly and monthly operational KPI reports in MS Excel from daily operational records—giving leadership clear visibility into productivity, order fulfillment time, and supply chain speed.",
    fullStory: [
      "Consolidated daily operational data logs into structured MS Excel trackers and executive summary tables for leadership review.",
      "Monitored key throughput indicators including overall team productivity, order fulfillment turnaround, and supply chain velocity.",
      "Translated raw operational records into crisp, decision-ready reporting—forming the analytical backbone for tracking marketing outreach and growth metrics.",
    ],
    metrics: [
      { value: "Weekly", label: "& Monthly KPI Cadence", arrow: false },
      { value: "Excel", label: "Daily Data Synthesis", arrow: true },
      { value: "3 Core", label: "Productivity & Speed KPIs", arrow: false },
    ],
    highlights: [
      "Daily-to-Monthly Data Pipelines",
      "Productivity & Speed Tracking",
      "Order Fulfillment Monitoring",
      "Leadership-Ready Summaries",
    ],
    visualType: "excel-kpi",
    tags: [
      "MS Excel",
      "Performance Reporting",
      "MS PowerPoint",
      "Operational KPIs",
      "Data-Driven Decisions",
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
          if (activeFilter === "brand") return p.category.includes("Entrepreneurship");
          if (activeFilter === "ops") return p.category.includes("Stakeholder");
          if (activeFilter === "process") return p.category.includes("Process");
          if (activeFilter === "analytics") return p.category.includes("Analytics");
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
              color: "#A6B4BD",
              fontSize: "1.08rem",
              maxWidth: "660px",
              margin: "16px auto 0 auto",
            }}
          >
            Live entrepreneurship with TOT&apos;EM (₹15,000 sales) alongside stakeholder, process, and Excel KPI initiatives from 2 years at IndiGo.
          </p>

          <div
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              marginTop: "24px",
              color: "var(--accent-coral)",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "32px",
                borderRadius: "10px",
                border: "2px solid #52626A",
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
                  backgroundColor: "var(--accent-coral)",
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
            { id: "brand", label: "TOT'EM Brand" },
            { id: "ops", label: "Stakeholder Ops" },
            { id: "process", label: "Process & Audits" },
            { id: "analytics", label: "Excel KPI Reporting" },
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
                        background: "#F2EFE9",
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
                  <span>{proj.gallery ? "View Brand & Photos" : "Inspect Case Study"}</span>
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
                    backgroundColor: "rgba(16, 22, 25, 0.45)",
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
                    <span>{proj.gallery ? "View Gallery" : "Inspect Case Study"}</span>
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
