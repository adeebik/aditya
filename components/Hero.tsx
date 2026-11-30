"use client";

import React from "react";
import { CircleCheck, TrendingUp, MapPin, BarChart3 } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        paddingTop: "42px",
        paddingBottom: "28px",
        overflow: "visible",
        zIndex: 10,
        width: "100%",
      }}
    >
      <div className="container" style={{ position: "relative", textAlign: "center" }}>
        {/* Welcome Pill with Sparkles */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "18px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              style={{
                position: "absolute",
                left: "-34px",
                top: "-8px",
                transform: "rotate(-15deg)",
              }}
            >
              <path
                d="M6 16L1 14M10 8L6 3M16 6L16 1"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <div
              style={{
                border: "2px solid var(--border-dark)",
                borderRadius: "var(--radius-full)",
                padding: "6px 20px",
                backgroundColor: "#FFFFFF",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "0.95rem",
                boxShadow: "var(--shadow-pop-sm)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <MapPin size={15} color="#2563EB" />
              <span>Bangalore, KA • Open for HR Intern Roles</span>
            </div>

            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              style={{
                position: "absolute",
                right: "-34px",
                top: "-8px",
                transform: "rotate(15deg)",
              }}
            >
              <path
                d="M26 16L31 14M22 8L26 3M16 6L16 1"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Main Headline */}
        <h1
          style={{
            fontSize: "clamp(2.3rem, 4.5vw, 3.85rem)",
            fontWeight: 700,
            lineHeight: 1.13,
            letterSpacing: "-0.04em",
            maxWidth: "920px",
            margin: "0 auto 14px auto",
            textAlign: "center",
          }}
        >
          I&apos;m{" "}
          <span
            style={{
              color: "var(--accent-primary)",
              position: "relative",
              display: "inline-block",
            }}
          >
            Pranav Bakshi
            <svg
              viewBox="0 0 260 18"
              fill="none"
              style={{
                position: "absolute",
                left: 0,
                bottom: "-10px",
                width: "100%",
                height: "14px",
              }}
            >
              <path
                d="M3 12C65 4 195 4 257 12"
                stroke="#F59E0B"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          <span className="wave-hand">👋</span>,<br />
          HR Operations &amp; Recruitment Enthusiast
        </h1>

        <p
          style={{
            fontSize: "clamp(1.02rem, 1.8vw, 1.2rem)",
            color: "var(--text-secondary)",
            maxWidth: "740px",
            margin: "0 auto 38px auto",
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          MBA candidate &amp; BBA graduate combining recruitment sourcing, 5-intern team leadership, and data reporting with{" "}
          <strong style={{ color: "var(--text-primary)" }}>MS Excel</strong> &amp;{" "}
          <strong style={{ color: "var(--text-primary)" }}>Power BI</strong>.
        </p>

        {/* Hero 3-Column Stage */}
        <div
          className="hero-stage"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1140px",
            margin: "0 auto",
            minHeight: "420px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Left Summary Quote Card */}
          <div
            className="hero-side-card hero-left-card"
            style={{
              width: "275px",
              textAlign: "left",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontSize: "2.8rem",
                color: "var(--accent-primary)",
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                lineHeight: 0.8,
                marginBottom: "8px",
              }}
            >
              “
            </div>
            <p
              style={{
                fontSize: "0.95rem",
                lineHeight: 1.55,
                color: "var(--text-secondary)",
                fontStyle: "italic",
                marginBottom: "12px",
              }}
            >
              Led a team of 5 interns and generated 120+ qualified leads while driving structured MS Office reporting, confidentiality, and stakeholder follow-ups.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "var(--accent-green)",
                  color: "#fff",
                }}
              >
                <CircleCheck size={13} strokeWidth={2.5} />
              </span>
              <span
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                }}
              >
                InternzValley Team Leader
              </span>
            </div>
          </div>

          {/* Center Executive Monogram & Analytics Card Stage */}
          <div
            className="hero-portrait-stage"
            style={{
              position: "relative",
              width: "370px",
              height: "410px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {/* Arched Visual Card */}
            <div
              style={{
                position: "relative",
                width: "320px",
                height: "380px",
                borderRadius: "160px 160px 28px 28px",
                background: "linear-gradient(160deg, #1E3A8A 0%, #2563EB 55%, #3B82F6 100%)",
                border: "2.5px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "32px 24px 64px 24px",
                overflow: "hidden",
              }}
            >
              {/* Subtle Grid Pattern Overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                  pointerEvents: "none",
                }}
              />

              {/* Top Mini KPI */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(17, 19, 24, 0.45)",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                  color: "#FFFFFF",
                  padding: "4px 12px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  marginBottom: "18px",
                }}
              >
                <BarChart3 size={13} color="#F59E0B" />
                <span>HR • Excel • Power BI</span>
              </div>

              {/* Center Monogram Emblem */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: "126px",
                  height: "126px",
                  borderRadius: "50%",
                  background: "#FFFFFF",
                  border: "3px solid var(--border-dark)",
                  boxShadow: "0 12px 28px rgba(17, 19, 24, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "2.8rem",
                    fontWeight: 700,
                    color: "var(--bg-dark)",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                  }}
                >
                  PB
                </span>
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 800,
                    color: "var(--accent-primary)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginTop: "2px",
                  }}
                >
                  Bengaluru
                </span>
              </div>

              {/* Mini Chart Bars Decoration */}
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "6px",
                  height: "34px",
                  marginBottom: "10px",
                }}
              >
                {[14, 22, 18, 28, 34, 26].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      width: "8px",
                      height: `${h}px`,
                      borderRadius: "4px",
                      background: i === 4 ? "#F59E0B" : "rgba(255,255,255,0.75)",
                    }}
                  />
                ))}
              </div>

              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  color: "rgba(255, 255, 255, 0.92)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                }}
              >
                MBA Candidate • BBA &apos;23
              </div>
            </div>

            {/* 4 Floating Sticker Pills */}
            <div
              className="sticker-pill dark"
              style={{
                position: "absolute",
                top: "42px",
                left: "-18px",
                zIndex: 15,
                transform: "rotate(-6deg)",
              }}
            >
              <span>📊</span>
              <span>Power BI</span>
            </div>

            <div
              className="sticker-pill dark"
              style={{
                position: "absolute",
                top: "68px",
                right: "-22px",
                zIndex: 15,
                transform: "rotate(6deg)",
              }}
            >
              <span>📗</span>
              <span>MS Excel</span>
            </div>

            <div
              className="sticker-pill dark"
              style={{
                position: "absolute",
                bottom: "105px",
                left: "-24px",
                zIndex: 15,
                transform: "rotate(4deg)",
              }}
            >
              <span>👥</span>
              <span>HR Operations</span>
            </div>

            <div
              className="sticker-pill dark"
              style={{
                position: "absolute",
                bottom: "98px",
                right: "-26px",
                zIndex: 15,
                transform: "rotate(-4deg)",
              }}
            >
              <span>🎯</span>
              <span>Sourcing</span>
            </div>

            {/* Floating Glass Pill Action Bar */}
            <div
              style={{
                position: "absolute",
                bottom: "4px",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 25,
                display: "inline-flex",
                alignItems: "center",
                background: "rgba(17, 19, 24, 0.94)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "2px solid var(--border-dark)",
                borderRadius: "var(--radius-full)",
                padding: "4px 5px",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.25)",
                whiteSpace: "nowrap",
              }}
            >
              <a
                href="#projects"
                style={{
                  background: "var(--accent-primary)",
                  color: "#FFFFFF",
                  padding: "7px 18px",
                  borderRadius: "var(--radius-full)",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
              >
                <span>Projects</span>
                <span style={{ fontSize: "0.95rem" }}>↗</span>
              </a>
              <a
                href="#contact"
                style={{
                  color: "#F0F0F5",
                  padding: "7px 18px",
                  borderRadius: "var(--radius-full)",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                }}
              >
                Hire me
              </a>
            </div>
          </div>

          {/* Right Credentials & Impact Card */}
          <div
            className="hero-side-card hero-right-card"
            style={{
              width: "260px",
              textAlign: "right",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.2rem, 3vw, 2.8rem)",
                fontWeight: 700,
                color: "var(--text-primary)",
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              MBA @ LPU
            </div>
            <p
              style={{
                fontSize: "0.95rem",
                color: "var(--text-secondary)",
                fontWeight: 600,
                marginTop: "6px",
                lineHeight: 1.35,
              }}
            >
              BBA • Kristu Jayanti College (2023)
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                marginTop: "12px",
                padding: "5px 12px",
                borderRadius: "var(--radius-full)",
                background: "var(--accent-green-bg)",
                color: "#047857",
                fontSize: "0.78rem",
                fontWeight: 700,
                border: "1px solid rgba(16, 185, 129, 0.3)",
              }}
            >
              <TrendingUp size={14} />
              <span>+20% Team Task Completion</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
