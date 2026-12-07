"use client";

import React from "react";

const skills = [
  "GROWTH & MARKETING",
  "PATRON PROGRAM OUTREACH",
  "BRAND DEVELOPMENT",
  "EXCEL KPI REPORTING",
  "STAKEHOLDER ENGAGEMENT",
  "CUSTOMER FEEDBACK ANALYSIS",
  "PROCESS OPTIMIZATION",
  "WRITTEN COMMUNICATION",
  "CROSS-FUNCTIONAL OPS",
  "AUDIT COMPLIANCE",
];

export default function SkillsMarquee() {
  const items = [...skills, ...skills];

  return (
    <div
      style={{
        padding: "36px 0",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          background: "#FFFFFF",
          borderTop: "2px solid var(--border-dark)",
          borderBottom: "2px solid var(--border-dark)",
          padding: "16px 0",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.03)",
          transform: "rotate(-1deg)",
          margin: "0 -20px",
        }}
      >
        <div className="marquee-container">
          <div className="marquee-track" style={{ animationDuration: "32s" }}>
            {items.map((skill, idx) => (
              <div
                key={idx}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "24px",
                  padding: "0 24px",
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  color: "var(--text-primary)",
                  whiteSpace: "nowrap",
                }}
              >
                <span>{skill}</span>
                <span
                  style={{
                    color: "var(--accent-coral)",
                    fontSize: "1.25rem",
                    display: "inline-block",
                  }}
                >
                  ✦
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
