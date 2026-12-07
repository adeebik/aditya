"use client";

import React from "react";

const stats = [
  { value: "₹15,000", label: "TOT'EM Live Project Sales" },
  { value: "A4G", label: "Growth Intern (Nov 2026–Present)" },
  { value: "2+ Yrs", label: "IndiGo Cargo Operations" },
  { value: "Hrs → Mins", label: "Issue Resolution Speed" },
  { value: "100%", label: "Audit-Clean Shipments" },
  { value: "0", label: "Compliance Findings" },
  { value: "6 Mos", label: "Root-Cause Delay Fixes" },
  { value: "2028", label: "MBA @ Lovely Professional Univ." },
];

function StarIcon() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 10px", flexShrink: 0 }}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 48 48"
        fill="#EA580C"
        style={{
          filter: "drop-shadow(0 0 10px rgba(234, 88, 12, 0.45))",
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
                    fontSize: "clamp(2.2rem, 4.2vw, 3.4rem)",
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
                    color: "#CBD5E1",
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
