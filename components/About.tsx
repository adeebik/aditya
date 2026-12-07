"use client";

import React from "react";
import Image from "next/image";
import { Megaphone, BarChart2, ShieldCheck, ArrowRight, MapPin, GraduationCap } from "lucide-react";

export default function About() {
  return (
    <section id="about" style={{ padding: "90px 0" }}>
      <div className="container">
        <div
          className="about-grid"
          style={{
            display: "grid",
            gap: "50px",
            alignItems: "center",
          }}
        >
          {/* Left: Bio & Highlights */}
          <div>
            <h2 className="section-title">
              about<span className="dot">.</span>
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <p
                style={{
                  fontSize: "1.12rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                  fontWeight: 400,
                }}
              >
                I&apos;m <strong style={{ color: "var(--text-primary)" }}>Aditya Kumar</strong>, an MBA candidate at{" "}
                <span
                  style={{
                    borderBottom: "3px solid var(--accent-coral)",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                  }}
                >
                  Lovely Professional University (Class of 2028)
                </span>{" "}
                and BBA graduate from Kristu Jayanti College, currently contributing as a{" "}
                <strong style={{ color: "var(--text-primary)" }}>Growth Intern at A4G Impact Collaborative</strong>.
              </p>

              <p
                style={{
                  fontSize: "1.12rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                  fontWeight: 400,
                }}
              >
                Prior to my MBA, I spent two years at{" "}
                <strong style={{ color: "var(--text-primary)" }}>IndiGo</strong> in Delhi as Executive, Cargo Operations—managing high-volume client and vendor communication, monitoring performance metrics in Excel, resolving process gaps, and maintaining zero audit compliance findings.
              </p>

              <p
                style={{
                  fontSize: "1.12rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                  fontWeight: 400,
                }}
              >
                Beyond corporate operations and Patron Program stakeholder outreach at A4G, I also co-founded{" "}
                <strong style={{ color: "var(--text-primary)" }}>TOT&apos;EM</strong>—a live entrepreneurship tote bag brand generating{" "}
                <strong style={{ color: "var(--text-primary)" }}>₹15,000 in sales</strong>—combining Excel-based reporting, clear written communication, and cross-functional execution.
              </p>
            </div>

            {/* 3 Value Proposition Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
                marginTop: "32px",
              }}
            >
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    background: "var(--accent-coral-bg)",
                    color: "var(--accent-coral)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Megaphone size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700 }}>
                    Growth &amp; Outreach
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    A4G Patron &amp; Brand Sales
                  </p>
                </div>
              </div>

              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    background: "var(--accent-primary-light)",
                    color: "var(--accent-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <BarChart2 size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700 }}>
                    Excel KPI Reporting
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Performance &amp; Metrics
                  </p>
                </div>
              </div>

              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    background: "var(--accent-green-bg)",
                    color: "var(--accent-green)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700 }}>
                    Audit-Clean Rigor
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Zero Compliance Gaps
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Profile & Snapshot Card */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "410px",
                borderRadius: "var(--radius-xl)",
                border: "2px solid var(--border-dark)",
                backgroundColor: "#FFFFFF",
                boxShadow: "var(--shadow-pop)",
                overflow: "hidden",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {/* Location & Status Top Bar */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
                <div
                  style={{
                    backgroundColor: "var(--bg-dark)",
                    color: "#ffffff",
                    padding: "6px 14px",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <MapPin size={13} color="#EA580C" />
                  <span>Phagwara, India</span>
                </div>

                <span
                  style={{
                    backgroundColor: "var(--accent-green-bg)",
                    color: "#047857",
                    border: "1px solid rgba(16, 185, 129, 0.35)",
                    padding: "5px 12px",
                    borderRadius: "var(--radius-full)",
                    fontSize: "0.76rem",
                    fontWeight: 700,
                  }}
                >
                  Growth Intern @ A4G
                </span>
              </div>

              {/* Portrait Banner */}
              <div
                style={{
                  borderRadius: "var(--radius-lg)",
                  border: "2px solid var(--border-dark)",
                  background: "linear-gradient(135deg, #101619 0%, #0F766E 100%)",
                  padding: "20px",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "72px",
                    height: "72px",
                    borderRadius: "18px",
                    border: "2px solid #FFFFFF",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src="/aditya.jpg"
                    alt="Aditya Kumar"
                    fill
                    sizes="72px"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.3rem", fontWeight: 700 }}>
                    Aditya Kumar
                  </div>
                  <div style={{ fontSize: "0.84rem", color: "#D1FAE5", marginTop: "2px" }}>
                    MBA Candidate • Growth &amp; Operations
                  </div>
                </div>
              </div>

              {/* Quick Snapshot Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div
                  style={{
                    background: "var(--bg-canvas)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-md)",
                    padding: "14px",
                  }}
                >
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                    Experience
                  </div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontWeight: 700, marginTop: "4px" }}>
                    2+ Years
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                    IndiGo + A4G Intern
                  </div>
                </div>

                <div
                  style={{
                    background: "var(--bg-canvas)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-md)",
                    padding: "14px",
                  }}
                >
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                    TOT&apos;EM Brand
                  </div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", fontWeight: 700, marginTop: "4px" }}>
                    ₹15,000
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                    Live Sales Generated
                  </div>
                </div>
              </div>

              {/* Education Tag */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 14px",
                  background: "var(--accent-primary-light)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid rgba(15, 118, 110, 0.22)",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                }}
              >
                <GraduationCap size={18} color="#0F766E" style={{ flexShrink: 0 }} />
                <span>MBA &apos;28 (LPU) • BBA, Kristu Jayanti College</span>
              </div>

              {/* Card Footer Bar */}
              <div
                style={{
                  background: "var(--bg-canvas)",
                  border: "1.5px solid var(--border-dark)",
                  borderRadius: "var(--radius-md)",
                  padding: "12px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>
                    Connect on LinkedIn
                  </div>
                  <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
                    /in/adityakumar1205
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/adityakumar1205"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "0.84rem",
                    fontWeight: 700,
                    color: "var(--accent-primary)",
                  }}
                >
                  <span>Profile</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
