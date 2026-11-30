"use client";

import React from "react";
import { Award, ExternalLink, FileText } from "lucide-react";

interface EducationAccoladesProps {
  onOpenResume: () => void;
}

export default function EducationAccolades({ onOpenResume }: EducationAccoladesProps) {
  return (
    <section id="education" style={{ padding: "60px 0 80px 0" }}>
      <div className="container">
        <div
          className="exp-edu-grid"
          style={{
            display: "grid",
            gap: "50px",
          }}
        >
          {/* Left: Education & Certification */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                education<span className="dot">.</span>
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "44px" }}>
              {/* MBA */}
              <div className="editorial-card" style={{ padding: "24px 28px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: "inline-block",
                        background: "var(--accent-primary)",
                        color: "#ffffff",
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        padding: "3px 12px",
                        borderRadius: "var(--radius-full)",
                        marginBottom: "8px",
                        letterSpacing: "0.02em",
                      }}
                    >
                      Master&apos;s Degree
                    </span>
                    <h3 style={{ fontSize: "1.18rem", fontWeight: 700 }}>
                      Lovely Professional University
                    </h3>
                    <p
                      style={{
                        fontSize: "0.92rem",
                        color: "var(--text-secondary)",
                        fontWeight: 600,
                        marginTop: "2px",
                      }}
                    >
                      Master of Business Administration (General)
                    </p>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        display: "inline-block",
                        background: "var(--accent-amber-bg)",
                        color: "#B45309",
                        border: "1px solid var(--accent-amber)",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: "8px",
                      }}
                    >
                      In Progress
                    </div>
                  </div>
                </div>
              </div>

              {/* BBA */}
              <div className="editorial-card" style={{ padding: "24px 28px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: "inline-block",
                        background: "var(--bg-dark)",
                        color: "#ffffff",
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        padding: "3px 12px",
                        borderRadius: "var(--radius-full)",
                        marginBottom: "8px",
                        letterSpacing: "0.02em",
                      }}
                    >
                      Bachelor&apos;s Degree
                    </span>
                    <h3 style={{ fontSize: "1.18rem", fontWeight: 700 }}>
                      Kristu Jayanti College
                    </h3>
                    <p
                      style={{
                        fontSize: "0.92rem",
                        color: "var(--text-secondary)",
                        fontWeight: 600,
                        marginTop: "2px",
                      }}
                    >
                      Bachelor of Business Administration (General)
                    </p>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        display: "inline-block",
                        background: "var(--accent-green-bg)",
                        color: "#047857",
                        border: "1px solid var(--accent-green)",
                        fontSize: "0.84rem",
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: "8px",
                      }}
                    >
                      Graduated 2023
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "16px" }}>
                Certifications
              </h3>
              <div
                style={{
                  background: "#FFFFFF",
                  border: "2px solid var(--border-dark)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px 22px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "14px",
                  boxShadow: "var(--shadow-pop-sm)",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                    <span
                      style={{
                        fontSize: "0.74rem",
                        fontWeight: 700,
                        color: "var(--accent-primary)",
                        background: "var(--accent-primary-light)",
                        padding: "2px 8px",
                        borderRadius: "4px",
                      }}
                    >
                      Digital Marketing
                    </span>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600 }}>
                      Aug 2023
                    </span>
                  </div>
                  <h4 style={{ fontSize: "1.05rem", fontWeight: 700 }}>
                    Fundamentals of Digital Marketing
                  </h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                    Google Digital Garage
                  </p>
                </div>

                <button
                  onClick={onOpenResume}
                  className="btn-outline"
                  style={{ padding: "8px 16px", fontSize: "0.84rem" }}
                >
                  <FileText size={14} />
                  <span>View in Resume</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Leadership Highlights & LinkedIn Card */}
          <div>
            <div style={{ marginBottom: "32px" }}>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                highlights<span className="dot">.</span>
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "36px" }}>
              {/* Team Leadership */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px 24px",
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "var(--accent-primary-light)",
                    color: "var(--accent-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Award size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "4px",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <h4 style={{ fontSize: "1.02rem", fontWeight: 700 }}>
                      Team Leader — 5 Interns
                    </h4>
                    <span
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: "#047857",
                        background: "var(--accent-green-bg)",
                        padding: "2px 8px",
                        borderRadius: "var(--radius-full)",
                      }}
                    >
                      +20% On-Time
                    </span>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    InternzValley • Goal Setting &amp; Weekly Monitoring
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.5 }}>
                    Directed task delegation and weekly performance reviews, improving on-time task completion across the team by 20%.
                  </p>
                </div>
              </div>

              {/* Training & Onboarding */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px 24px",
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "var(--accent-amber-bg)",
                    color: "#B45309",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Award size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "4px",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <h4 style={{ fontSize: "1.02rem", fontWeight: 700 }}>
                      30+ Hours Structured Training &amp; Mentoring
                    </h4>
                    <span
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: "#B45309",
                        background: "var(--accent-amber-bg)",
                        padding: "2px 8px",
                        borderRadius: "var(--radius-full)",
                      }}
                    >
                      3 Mentored
                    </span>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    Onboarding &amp; Business Development Methodologies
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.5 }}>
                    Applied 30+ hours of structured training directly to onboarding and mentoring 3 new team members.
                  </p>
                </div>
              </div>

              {/* Confidentiality & Process Efficiency */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1.5px solid var(--border-color)",
                  borderRadius: "var(--radius-md)",
                  padding: "20px 24px",
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "var(--accent-green-bg)",
                    color: "#047857",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Award size={22} />
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "4px",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    <h4 style={{ fontSize: "1.02rem", fontWeight: 700 }}>
                      Confidential Survey &amp; Tracker Accuracy
                    </h4>
                    <span
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: "var(--accent-primary)",
                        background: "var(--accent-primary-light)",
                        padding: "2px 8px",
                        borderRadius: "var(--radius-full)",
                      }}
                    >
                      -30% Search Time
                    </span>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    South Indian Bank &amp; InternzValley
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.5 }}>
                    Upheld strict confidentiality across 30+ employee survey responses and 150+ contact tracker records.
                  </p>
                </div>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div
              style={{
                position: "relative",
                background: "#FFFFFF",
                border: "2px solid var(--border-dark)",
                borderRadius: "var(--radius-lg)",
                padding: "24px",
                boxShadow: "var(--shadow-pop)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: "1.2rem",
                    color: "var(--accent-primary)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Let&apos;s Connect on LinkedIn
                </div>
                <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                  Explore my academic journey, HR projects &amp; professional updates.
                </p>
              </div>

              <a
                href="https://www.linkedin.com/in/pranav-bakshi-8a260027b"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark"
                style={{
                  padding: "10px 20px",
                  fontSize: "0.9rem",
                  gap: "8px",
                  textDecoration: "none",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>Open LinkedIn</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
