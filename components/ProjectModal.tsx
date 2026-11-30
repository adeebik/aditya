"use client";

import React from "react";
import { X, CheckCircle } from "lucide-react";

export type ProjectVisualType = "bank-survey" | "tracker-ops" | "market-research";

export interface ProjectData {
  id: string;
  num: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  fullStory?: string[];
  metrics: { value: string; label: string; arrow?: boolean }[];
  highlights: string[];
  visualType: ProjectVisualType;
  tags: string[];
}

export function ProjectVisual({ type }: { type: ProjectVisualType }) {
  if (type === "bank-survey") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #0F172A 0%, #1E293B 100%)",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#93C5FD", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            Excel Survey Analysis • HR Benefits
          </span>
          <span style={{ fontSize: "0.74rem", fontWeight: 700, background: "rgba(16, 185, 129, 0.2)", color: "#34D399", padding: "3px 10px", borderRadius: "9999px" }}>
            Confidential Study
          </span>
        </div>

        <div style={{ margin: "12px 0" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", fontWeight: 700 }}>
            South Indian Bank, Bengaluru
          </div>
          <div style={{ fontSize: "0.82rem", color: "#94A3B8", marginTop: "2px" }}>
            Employee Perception of Allowance Schemes (30+ Respondents)
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {[
            { label: "Allowance Awareness", pct: 86, color: "#3B82F6" },
            { label: "Benefits Alignment", pct: 78, color: "#10B981" },
            { label: "Engagement Impact", pct: 84, color: "#F59E0B" },
          ].map((bar) => (
            <div key={bar.label}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "#CBD5E1", marginBottom: "4px" }}>
                <span>{bar.label}</span>
                <span>{bar.pct}%</span>
              </div>
              <div style={{ width: "100%", height: "8px", background: "rgba(255,255,255,0.1)", borderRadius: "9999px", overflow: "hidden" }}>
                <div style={{ width: `${bar.pct}%`, height: "100%", background: bar.color, borderRadius: "9999px" }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "#94A3B8", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <span>Tool: MS Excel &amp; Presentation Deck</span>
          <span>n = 30+ Employees</span>
        </div>
      </div>
    );
  }

  if (type === "tracker-ops") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #111318 0%, #1E3A8A 100%)",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#FCD34D", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            Pipeline &amp; Tracker System
          </span>
          <span style={{ fontSize: "0.74rem", fontWeight: 700, background: "rgba(37, 99, 235, 0.35)", color: "#BFDBFE", padding: "3px 10px", borderRadius: "9999px" }}>
            InternzValley
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", margin: "12px 0" }}>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "12px", padding: "14px", border: "1px solid rgba(255,255,255,0.12)" }}>
            <div style={{ fontSize: "1.6rem", fontWeight: 700, fontFamily: "var(--font-heading)", color: "#34D399" }}>-30%</div>
            <div style={{ fontSize: "0.75rem", color: "#CBD5E1" }}>Record-Search Time</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "12px", padding: "14px", border: "1px solid rgba(255,255,255,0.12)" }}>
            <div style={{ fontSize: "1.6rem", fontWeight: 700, fontFamily: "var(--font-heading)", color: "#FCD34D" }}>150+</div>
            <div style={{ fontSize: "0.75rem", color: "#CBD5E1" }}>Confidential Entries</div>
          </div>
        </div>

        <div style={{ background: "rgba(15, 23, 42, 0.6)", borderRadius: "12px", padding: "12px 14px", border: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontSize: "0.75rem", color: "#94A3B8", marginBottom: "6px" }}>Follow-Up Workflow</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.82rem", fontWeight: 700 }}>
            <span>120+ Screened</span>
            <span style={{ color: "#60A5FA" }}>→</span>
            <span>80+ Contacts</span>
            <span style={{ color: "#60A5FA" }}>→</span>
            <span style={{ color: "#34D399" }}>Tracked</span>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "#94A3B8", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <span>Strict Contact Confidentiality</span>
          <span>Sep 2023 – Mar 2024</span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(145deg, #064E3B 0%, #0F172A 100%)",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#6EE7B7", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Market Intelligence &amp; Mentoring
        </span>
        <span style={{ fontSize: "0.74rem", fontWeight: 700, background: "rgba(245, 158, 11, 0.25)", color: "#FCD34D", padding: "3px 10px", borderRadius: "9999px" }}>
          Weekly Reporting
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "110px", padding: "10px 8px 0 8px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
        {[48, 65, 58, 82, 74, 96, 88].map((val, idx) => (
          <div key={idx} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
            <div
              style={{
                width: "100%",
                height: `${val}px`,
                borderRadius: "6px 6px 0 0",
                background: idx >= 5 ? "#F59E0B" : "#34D399",
              }}
            />
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", textAlign: "center" }}>
        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.1rem" }}>40+</div>
          <div style={{ fontSize: "0.7rem", color: "#A7F3D0" }}>Accounts</div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.1rem" }}>30+ hrs</div>
          <div style={{ fontSize: "0.7rem", color: "#A7F3D0" }}>Training</div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.1rem" }}>3</div>
          <div style={{ fontSize: "0.7rem", color: "#A7F3D0" }}>Mentored</div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "#94A3B8", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <span>Team of 5 Interns Led</span>
        <span>+20% On-Time Completion</span>
      </div>
    </div>
  );
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content editorial-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "920px",
          width: "100%",
          padding: "32px",
          maxHeight: "92vh",
          overflowY: "auto",
          position: "relative",
          border: "2.5px solid var(--border-dark)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "24px",
            paddingBottom: "16px",
            borderBottom: "2px solid var(--border-color)",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  background: "var(--bg-canvas)",
                  padding: "3px 10px",
                  borderRadius: "6px",
                  border: "1.5px solid var(--border-dark)",
                }}
              >
                {project.num}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "var(--accent-primary)",
                  background: "var(--accent-primary-light)",
                  padding: "3px 12px",
                  borderRadius: "var(--radius-full)",
                }}
              >
                {project.category}
              </span>
            </div>
            <h3 style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1.25 }}>
              {project.title}
            </h3>
            <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginTop: "4px" }}>
              {project.subtitle}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              backgroundColor: "var(--bg-canvas)",
              border: "1.5px solid var(--border-dark)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "var(--shadow-pop-sm)",
              cursor: "pointer",
              flexShrink: 0,
            }}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Visual Preview */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "320px",
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
            border: "2px solid var(--border-dark)",
            boxShadow: "var(--shadow-pop-sm)",
            marginBottom: "28px",
          }}
        >
          <ProjectVisual type={project.visualType} />
        </div>

        {/* Metrics Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "14px",
            marginBottom: "28px",
          }}
        >
          {project.metrics.map((m, idx) => (
            <div key={idx} className="metric-box">
              <div className="metric-value">
                <span>{m.value}</span>
                {m.arrow && <span className="metric-arrow">↑</span>}
              </div>
              <div className="metric-label">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Story / Detailed Overview */}
        <div style={{ marginBottom: "28px" }}>
          <h4 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "12px" }}>
            Project Context &amp; Execution
          </h4>
          <p style={{ fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "14px" }}>
            {project.description}
          </p>
          {project.fullStory && (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {project.fullStory.map((paragraph, idx) => (
                <p key={idx} style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Key Deliverables & Highlights */}
        <div style={{ marginBottom: "28px" }}>
          <h4 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "12px" }}>
            Key Deliverables &amp; Outcomes
          </h4>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "10px",
            }}
          >
            {project.highlights.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: "var(--bg-canvas)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-sm)",
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
              >
                <CheckCircle size={18} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", paddingTop: "16px", borderTop: "1px dashed var(--border-color)" }}>
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                background: "var(--bg-canvas)",
                border: "1px solid var(--border-color)",
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
