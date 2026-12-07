"use client";

import React from "react";
import Image from "next/image";
import { CircleCheck, TrendingUp, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        paddingTop: "42px",
        paddingBottom: "32px",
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
                stroke="#EA580C"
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
              <MapPin size={15} color="#0F766E" />
              <span>Phagwara • Growth Intern @ A4G &amp; Ex-IndiGo</span>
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
                stroke="#EA580C"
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
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.04em",
            maxWidth: "940px",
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
            Aditya Kumar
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
                stroke="#EA580C"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          <span className="wave-hand">👋</span>,<br />
          Growth, Marketing &amp; Operations Strategist
        </h1>

        <p
          style={{
            fontSize: "clamp(1.02rem, 1.8vw, 1.2rem)",
            color: "var(--text-secondary)",
            maxWidth: "770px",
            margin: "0 auto 38px auto",
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          MBA candidate at LPU (Class of 2028), Growth Intern at{" "}
          <strong style={{ color: "var(--text-primary)" }}>A4G Impact Collaborative</strong>, and Co-Founder of{" "}
          <strong style={{ color: "var(--text-primary)" }}>TOT&apos;EM</strong> — backed by 2 years at{" "}
          <strong style={{ color: "var(--text-primary)" }}>IndiGo</strong> &amp; Excel KPI reporting.
        </p>

        {/* Hero 3-Column Stage */}
        <div
          className="hero-stage"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1140px",
            margin: "0 auto",
            minHeight: "430px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Left Summary Quote Card */}
          <div
            className="hero-side-card hero-left-card"
            style={{
              width: "278px",
              textAlign: "left",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontSize: "2.8rem",
                color: "var(--accent-coral)",
                fontFamily: "var(--font-heading)",
                fontWeight: 800,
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
              Driving Patron Program expansion at A4G Impact Collaborative after 2 years at IndiGo—where I cut resolution times from hours to minutes with zero audit findings.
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
                  background: "var(--accent-primary)",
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
                Growth Intern • A4G Impact Collaborative
              </span>
            </div>
          </div>

          {/* Center Arched Portrait Stage */}
          <div
            className="hero-portrait-stage"
            style={{
              position: "relative",
              width: "370px",
              height: "420px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {/* Arched Portrait Frame */}
            <div
              style={{
                position: "relative",
                width: "320px",
                height: "390px",
                borderRadius: "160px 160px 28px 28px",
                background: "linear-gradient(160deg, #0D635C 0%, #0F766E 60%, #14B8A6 100%)",
                border: "2.5px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop)",
                zIndex: 2,
                overflow: "hidden",
              }}
            >
              <Image
                src="/aditya.jpg"
                alt="Aditya Kumar portrait"
                fill
                priority
                sizes="320px"
                style={{
                  objectFit: "cover",
                  objectPosition: "center top",
                }}
              />

              {/* Subtle bottom gradient for action pill legibility */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(16, 22, 25, 0.72) 0%, rgba(16, 22, 25, 0.08) 38%, transparent 65%)",
                  pointerEvents: "none",
                }}
              />

              {/* Top Role Tag */}
              <div
                style={{
                  position: "absolute",
                  top: "18px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 3,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(16, 22, 25, 0.78)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                  color: "#FFFFFF",
                  padding: "4px 12px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "#34D399",
                  }}
                />
                <span>Phagwara • MBA &apos;28</span>
              </div>
            </div>

            {/* 4 Floating Sticker Pills */}
            <div
              className="sticker-pill dark"
              style={{
                position: "absolute",
                top: "44px",
                left: "-22px",
                zIndex: 15,
                transform: "rotate(-6deg)",
              }}
            >
              <span>🌱</span>
              <span>A4G Growth</span>
            </div>

            <div
              className="sticker-pill dark"
              style={{
                position: "absolute",
                top: "72px",
                right: "-24px",
                zIndex: 15,
                transform: "rotate(6deg)",
              }}
            >
              <span>📊</span>
              <span>Excel KPIs</span>
            </div>

            <div
              className="sticker-pill dark"
              style={{
                position: "absolute",
                bottom: "108px",
                left: "-26px",
                zIndex: 15,
                transform: "rotate(4deg)",
              }}
            >
              <span>👜</span>
              <span>TOT&apos;EM ₹15K</span>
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
              <span>🤝</span>
              <span>Outreach</span>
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
                background: "rgba(16, 22, 25, 0.94)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "2px solid var(--border-dark)",
                borderRadius: "var(--radius-full)",
                padding: "4px 5px",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.28)",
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
                Connect
              </a>
            </div>
          </div>

          {/* Right Credentials & Impact Card */}
          <div
            className="hero-side-card hero-right-card"
            style={{
              width: "268px",
              textAlign: "right",
              zIndex: 10,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.1rem, 3vw, 2.7rem)",
                fontWeight: 800,
                color: "var(--text-primary)",
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              2+ Years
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
              IndiGo Cargo Ops • MBA @ LPU (2028)
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                marginTop: "12px",
                padding: "5px 12px",
                borderRadius: "var(--radius-full)",
                background: "var(--accent-coral-bg)",
                color: "#C2410C",
                fontSize: "0.78rem",
                fontWeight: 700,
                border: "1px solid rgba(234, 88, 12, 0.3)",
              }}
            >
              <TrendingUp size={14} />
              <span>TOT&apos;EM: ₹15,000 Sales</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
