"use client";

import React from "react";
import { Users, BarChart2, ShieldCheck, ArrowRight, MapPin, GraduationCap } from "lucide-react";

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
                I&apos;m <strong style={{ color: "var(--text-primary)" }}>Pranav Bakshi</strong>, a motivated MBA candidate at{" "}
                <span
                  style={{
                    borderBottom: "3px solid var(--accent-primary)",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                  }}
                >
                  Lovely Professional University
                </span>{" "}
                and a BBA graduate from Kristu Jayanti College (2023), currently seeking an{" "}
                <strong style={{ color: "var(--text-primary)" }}>HR Intern</strong> role in fast-paced, technology-driven settings.
              </p>

              <p
                style={{
                  fontSize: "1.12rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                  fontWeight: 400,
                }}
              >
                During my Business Development &amp; Team Leader internship at{" "}
                <strong style={{ color: "var(--text-primary)" }}>InternzValley</strong> in Bangalore, I led a team of 5 interns, generated 120+ qualified leads, coordinated follow-ups across 80+ contacts, and maintained confidential trackers of 150+ entries—cutting record-search time by 30%.
              </p>

              <p
                style={{
                  fontSize: "1.12rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                  fontWeight: 400,
                }}
              >
                Paired with hands-on survey research at South Indian Bank and strong command of{" "}
                <strong style={{ color: "var(--text-primary)" }}>MS Excel</strong>,{" "}
                <strong style={{ color: "var(--text-primary)" }}>Power BI</strong>, and{" "}
                <strong style={{ color: "var(--text-primary)" }}>Tableau</strong>, I bring structured reporting, analytical clarity, and people-first coordination to HR operations and employee engagement initiatives.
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
                    background: "var(--accent-primary-light)",
                    color: "var(--accent-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Users size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 700 }}>
                    HR &amp; Engagement
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Operations &amp; Onboarding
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
                    background: "var(--accent-amber-bg)",
                    color: "var(--accent-amber)",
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
                    Power BI &amp; Excel
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    HR Reports &amp; Trackers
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
                    Data Integrity
                  </h4>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    Confidential Records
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
                maxWidth: "400px",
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
                  <MapPin size={13} color="#F59E0B" />
                  <span>Bangalore, KA</span>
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
                  Available Immediately
                </span>
              </div>

              {/* Monogram Banner */}
              <div
                style={{
                  borderRadius: "var(--radius-lg)",
                  border: "2px solid var(--border-dark)",
                  background: "linear-gradient(135deg, #111318 0%, #1E3A8A 100%)",
                  padding: "28px 22px",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  gap: "18px",
                }}
              >
                <div
                  style={{
                    width: "68px",
                    height: "68px",
                    borderRadius: "18px",
                    background: "var(--accent-primary)",
                    border: "2px solid #FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.8rem",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  PB
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.3rem", fontWeight: 700 }}>
                    Pranav Bakshi
                  </div>
                  <div style={{ fontSize: "0.84rem", color: "#CBD5E1", marginTop: "2px" }}>
                    MBA Candidate • HR &amp; Operations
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
                    Leadership
                  </div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontWeight: 700, marginTop: "4px" }}>
                    5 Interns
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                    +20% completion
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
                    Analytics Stack
                  </div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", fontWeight: 700, marginTop: "4px" }}>
                    Excel &amp; Power BI
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                    + Tableau &amp; Office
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
                  border: "1px solid rgba(37, 99, 235, 0.2)",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                }}
              >
                <GraduationCap size={18} color="#2563EB" style={{ flexShrink: 0 }} />
                <span>MBA (In Progress), LPU • BBA &apos;23, Kristu Jayanti</span>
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
                    /in/pranav-bakshi-8a260027b
                  </div>
                </div>

                <a
                  href="https://www.linkedin.com/in/pranav-bakshi-8a260027b"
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
