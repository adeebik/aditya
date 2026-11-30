"use client";

import React from "react";

const stats = [
  { value: "120+", label: "Qualified Leads Sourced" },
  { value: "5", label: "Interns Led & Guided" },
  { value: "20%", label: "On-Time Task Boost" },
  { value: "30%", label: "Faster Record Search" },
  { value: "150+", label: "Tracker Entries Managed" },
  { value: "80+", label: "Stakeholder Follow-Ups" },
  { value: "40+", label: "Target Accounts Researched" },
  { value: "30+", label: "Survey Respondents Analyzed" },
];

function StarIcon() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 10px", flexShrink: 0 }}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 48 48"
        fill="#F59E0B"
        style={{
          filter: "drop-shadow(0 0 10px rgba(245, 158, 11, 0.45))",
          transform: "rotate(12deg)",
        }}
      >
        <path d="M24 0L27.5 14.5L41 7.5L34 21L48 24L34 27.5L41 41L27.5 34L24 48L20.5 34L7 41L14 27.5L0 24L14 21L7 7.5L20.5 14.5L24 0Z" />
      </svg>
    </div>
  );
}

export default function StatsMarquee() {
  const items = [...stats, ...stats];

  return (
    <section
      style={{
        padding: 0,
        backgroundColor: "var(--bg-dark)",
        borderTop: "3px solid var(--border-dark)",
        borderBottom: "3px solid var(--border-dark)",
        position: "relative",
        overflow: "hidden",
        width: "100%",
        zIndex: 5,
      }}
    >
      <div
        className="marquee-container"
        style={{
          display: "flex",
          overflow: "hidden",
          userSelect: "none",
          padding: "26px 0",
        }}
      >
        <div className="marquee-track" style={{ display: "flex", flexShrink: 0 }}>
          {items.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "40px",
                padding: "0 30px",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {item.value}
                </span>
                <span
                  style={{
                    color: "#D6DCEB",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    marginTop: "8px",
                    fontFamily: "var(--font-heading)",
                    whiteSpace: "nowrap",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.label}
                </span>
              </div>
              <StarIcon />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
