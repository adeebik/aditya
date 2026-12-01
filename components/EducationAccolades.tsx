"use client";

import React from "react";
import { Award, ExternalLink, FileText, BookOpen } from "lucide-react";

interface EducationAccoladesProps {
  onOpenResume: () => void;
}

const bbaCoursework = [
  "Marketing Management",
  "Business Communication",
  "Information Technology for Business",
  "Financial Accounting",
  "Principles of Management",
];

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
          {/* Left: Education */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                education<span className="dot">.</span>
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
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
                      Master of Business Administration (MBA)
                    </p>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div
                      style={{
                        display: "inline-block",
                        background: "var(--accent-coral-bg)",
                        color: "#C2410C",
                        border: "1px solid var(--accent-coral)",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: "8px",
                      }}
                    >
                      Pursuing • 2028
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
                      Bachelor of Business Administration (BBA)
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
                      3 Years
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: "14px", paddingTop: "14px", borderTop: "1px dashed var(--border-color)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.8rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "8px" }}>
                    <BookOpen size={14} color="#0F766E" />
                    <span>Relevant Coursework</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {bbaCoursework.map((course) => (
                      <span
                        key={course}
                        style={{
                          fontSize: "0.76rem",
                          fontWeight: 600,
                          background: "var(--bg-canvas)",
                          color: "var(--text-primary)",
                          border: "1px solid var(--border-color)",
                          padding: "4px 10px",
                          borderRadius: "var(--radius-full)",
                        }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Senior Secondary */}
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
                        background: "var(--accent-primary-light)",
                        color: "var(--accent-primary)",
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        padding: "3px 12px",
                        borderRadius: "var(--radius-full)",
                        marginBottom: "8px",
                        letterSpacing: "0.02em",
                      }}
                    >
                      Senior Secondary
                    </span>
                    <h3 style={{ fontSize: "1.18rem", fontWeight: 700 }}>
                      Mount Litera Zee School
                    </h3>
                    <p
                      style={{
                        fontSize: "0.92rem",
                        color: "var(--text-secondary)",
                        fontWeight: 600,
                        marginTop: "2px",
                      }}
                    >
                      Science Stream (Physics, Chemistry, Mathematics)
                    </p>
                  </div>

                  <button
                    onClick={onOpenResume}
                    className="btn-outline"
                    style={{ padding: "8px 16px", fontSize: "0.84rem" }}
                  >
                    <FileText size={14} />
                    <span>Resume</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Core Strengths & LinkedIn Card */}
          <div>
            <div style={{ marginBottom: "32px" }}>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                strengths<span className="dot">.</span>
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "36px" }}>
              {/* Resolution Speed */}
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
                      Single Point of Contact (SPOC)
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
                      Hours → Minutes
                    </span>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    IndiGo • Clients, Vendors &amp; Internal Teams
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.5 }}>
                    Handled daily high-volume requests across stakeholders, cutting turnaround from hours to minutes with calm follow-through.
                  </p>
                </div>
              </div>

              {/* Root-Cause Fixing */}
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
                    backgroundColor: "var(--accent-coral-bg)",
                    color: "#C2410C",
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
                      Root-Cause Fixer &amp; Team Alignment
                    </h4>
                    <span
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: "#C2410C",
                        background: "var(--accent-coral-bg)",
                        padding: "2px 8px",
                        borderRadius: "var(--radius-full)",
                      }}
                    >
                      First 6 Months
                    </span>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    Process Gaps • Cross-Functional Execution
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.5 }}>
                    Traced recurring delays and complaints back to root causes and got teammates aligned to ship lasting operational fixes.
                  </p>
                </div>
              </div>

              {/* Audit-Clean & Excel */}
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
                      Excel KPI Reporting &amp; Zero-Error Audits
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
                      0 Findings
                    </span>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    Daily Operational Data • Leadership Visibility
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: 1.5 }}>
                    Built weekly and monthly Excel KPI reports on productivity and supply chain speed while maintaining 100% audit compliance.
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
                  Follow my MBA journey, growth &amp; marketing projects, and experience.
                </p>
              </div>

              <a
                href="https://www.linkedin.com/in/adityakumar1205"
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
                  stroke="#5EEAD4"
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
