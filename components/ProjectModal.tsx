"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, CheckCircle } from "lucide-react";

export type ProjectVisualType = "totem-brand" | "resolution-spoc" | "audit-rootcause" | "excel-kpi";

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
  gallery?: { src: string; caption: string }[];
  tags: string[];
}

export function ProjectVisual({ type }: { type: ProjectVisualType }) {
  if (type === "totem-brand") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #1E1B18 0%, #2C241E 100%)",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
          <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "#FDE68A", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            TOT&apos;EM • Where Folklore Meets Forest
          </span>
          <span style={{ fontSize: "0.72rem", fontWeight: 700, background: "rgba(234, 88, 12, 0.3)", color: "#FED7AA", padding: "3px 10px", borderRadius: "9999px" }}>
            ₹15,000 Sales
          </span>
        </div>

        {/* 3-Image Collage */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "10px",
            flex: 1,
            minHeight: 0,
          }}
        >
          <div style={{ position: "relative", borderRadius: "10px", overflow: "hidden", border: "1.5px solid rgba(255,255,255,0.18)" }}>
            <Image
              src="/projects/totem-cream.jpg"
              alt="TOT'EM cream floral canvas tote bag"
              fill
              sizes="180px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div style={{ position: "relative", borderRadius: "10px", overflow: "hidden", border: "1.5px solid rgba(255,255,255,0.18)" }}>
            <Image
              src="/projects/totem-black.jpg"
              alt="TOT'EM black gold-embroidered tote bag"
              fill
              sizes="180px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div style={{ position: "relative", borderRadius: "10px", overflow: "hidden", border: "1.5px solid rgba(255,255,255,0.18)" }}>
            <Image
              src="/projects/totem-brand.jpg"
              alt="TOT'EM brand crest and tagline"
              fill
              sizes="180px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", color: "#E7E5E4", paddingTop: "10px", marginTop: "10px", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <span>Co-Founder • Live Entrepreneurship</span>
          <span>Click to view all 3 visuals ↗</span>
        </div>
      </div>
    );
  }

  if (type === "resolution-spoc") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #101619 0%, #0F766E 100%)",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#99F6E4", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            High-Volume Escalation Desk
          </span>
          <span style={{ fontSize: "0.74rem", fontWeight: 700, background: "rgba(234, 88, 12, 0.28)", color: "#FED7AA", padding: "3px 10px", borderRadius: "9999px" }}>
            IndiGo • Delhi
          </span>
        </div>

        <div style={{ margin: "10px 0" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontWeight: 700 }}>
            Issue Resolution: Hours → Minutes
          </div>
          <div style={{ fontSize: "0.82rem", color: "#CCFBF1", marginTop: "2px" }}>
            Single Point of Contact Across Clients, Vendors &amp; Internal Teams
          </div>
        </div>

        <div style={{ background: "rgba(16, 22, 25, 0.55)", borderRadius: "12px", padding: "14px", border: "1px solid rgba(255,255,255,0.14)" }}>
          <div style={{ fontSize: "0.74rem", color: "#99F6E4", marginBottom: "8px", fontWeight: 600 }}>
            Cross-Functional Resolution Flow
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.84rem", fontWeight: 700 }}>
            <span>Client Request</span>
            <span style={{ color: "#FB923C" }}>→</span>
            <span>SPOC Triage</span>
            <span style={{ color: "#FB923C" }}>→</span>
            <span style={{ color: "#34D399" }}>Minutes</span>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "#CCFBF1", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <span>Daily High-Volume Requests</span>
          <span>Jan 2024 – Feb 2026</span>
        </div>
      </div>
    );
  }

  if (type === "audit-rootcause") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #172024 0%, #7C2D12 100%)",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#FED7AA", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            Root-Cause &amp; Compliance
          </span>
          <span style={{ fontSize: "0.74rem", fontWeight: 700, background: "rgba(16, 185, 129, 0.22)", color: "#6EE7B7", padding: "3px 10px", borderRadius: "9999px" }}>
            100% Audit-Clean
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", margin: "12px 0" }}>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "12px", padding: "14px", border: "1px solid rgba(255,255,255,0.14)" }}>
            <div style={{ fontSize: "1.6rem", fontWeight: 700, fontFamily: "var(--font-heading)", color: "#34D399" }}>0</div>
            <div style={{ fontSize: "0.75rem", color: "#E2E8F0" }}>Compliance Findings</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "12px", padding: "14px", border: "1px solid rgba(255,255,255,0.14)" }}>
            <div style={{ fontSize: "1.6rem", fontWeight: 700, fontFamily: "var(--font-heading)", color: "#FDBA74" }}>6 Mos</div>
            <div style={{ fontSize: "0.75rem", color: "#E2E8F0" }}>Delay Fix Horizon</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {[
            { label: "Documentation Accuracy", pct: 100, color: "#10B981" },
            { label: "Process Gap Closure", pct: 94, color: "#FB923C" },
          ].map((bar) => (
            <div key={bar.label}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#E2E8F0", marginBottom: "4px" }}>
                <span>{bar.label}</span>
                <span>{bar.pct}%</span>
              </div>
              <div style={{ width: "100%", height: "8px", background: "rgba(255,255,255,0.12)", borderRadius: "9999px", overflow: "hidden" }}>
                <div style={{ width: `${bar.pct}%`, height: "100%", background: bar.color, borderRadius: "9999px" }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "#CBD5E1", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
          <span>End-to-End Ownership</span>
          <span>Team-Wide Implementation</span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "linear-gradient(145deg, #064E3B 0%, #101619 100%)",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "#FFFFFF",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#6EE7B7", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Leadership KPI Reporting
        </span>
        <span style={{ fontSize: "0.74rem", fontWeight: 700, background: "rgba(234, 88, 12, 0.25)", color: "#FED7AA", padding: "3px 10px", borderRadius: "9999px" }}>
          MS Excel
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "110px", padding: "10px 8px 0 8px", borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
        {[52, 68, 62, 84, 78, 95, 92].map((val, idx) => (
          <div key={idx} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
            <div
              style={{
                width: "100%",
                height: `${val}px`,
                borderRadius: "6px 6px 0 0",
                background: idx >= 5 ? "#EA580C" : "#14B8A6",
              }}
            />
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", textAlign: "center" }}>
        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem" }}>Productivity</div>
          <div style={{ fontSize: "0.7rem", color: "#A7F3D0" }}>Tracked</div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem" }}>Fulfillment</div>
          <div style={{ fontSize: "0.7rem", color: "#A7F3D0" }}>Time Monitored</div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem" }}>Supply Chain</div>
          <div style={{ fontSize: "0.7rem", color: "#A7F3D0" }}>Speed KPIs</div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", color: "#CBD5E1", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
        <span>Daily Operational Data</span>
        <span>Weekly &amp; Monthly Cadence</span>
      </div>
    </div>
  );
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!project) return null;

  const hasGallery = project.gallery && project.gallery.length > 0;
  const currentIdx = hasGallery && activeImageIdx < project.gallery!.length ? activeImageIdx : 0;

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

        {/* Visual Preview or Interactive Gallery */}
        {hasGallery ? (
          <div style={{ marginBottom: "28px" }}>
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "420px",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop-sm)",
                background: "#1E1B18",
              }}
            >
              <Image
                src={project.gallery![currentIdx].src}
                alt={project.gallery![currentIdx].caption}
                fill
                sizes="860px"
                style={{ objectFit: "contain" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "12px",
                  background: "rgba(16, 22, 25, 0.85)",
                  color: "#FFFFFF",
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                }}
              >
                {project.gallery![currentIdx].caption}
              </div>
            </div>

            {/* Thumbnail Switcher */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginTop: "12px" }}>
              {project.gallery!.map((img, idx) => (
                <button
                  key={img.src}
                  onClick={() => setActiveImageIdx(idx)}
                  style={{
                    position: "relative",
                    height: "92px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    border: currentIdx === idx ? "3px solid var(--accent-coral)" : "1.5px solid var(--border-color)",
                    opacity: currentIdx === idx ? 1 : 0.72,
                    cursor: "pointer",
                    background: "#1E1B18",
                    transition: "all 0.2s ease",
                  }}
                >
                  <Image
                    src={img.src}
                    alt={img.caption}
                    fill
                    sizes="260px"
                    style={{ objectFit: "cover" }}
                  />
                </button>
              ))}
            </div>
          </div>
        ) : (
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
        )}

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
            Context &amp; Execution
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
