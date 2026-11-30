"use client";

import React from "react";
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        backgroundColor: "var(--bg-dark)",
        color: "#ffffff",
        borderTop: "2px solid #232834",
        padding: "60px 0 36px 0",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "36px",
            paddingBottom: "48px",
            borderBottom: "1px solid #262C38",
          }}
        >
          {/* Bio Column */}
          <div style={{ maxWidth: "430px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  border: "2px solid var(--accent-primary)",
                  backgroundColor: "#191D26",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "1.05rem",
                  color: "#FFFFFF",
                  flexShrink: 0,
                }}
              >
                PB
              </div>
              <div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#ffffff" }}>
                  Pranav Bakshi
                </h3>
                <p style={{ fontSize: "0.8rem", color: "#A3AAC0" }}>
                  MBA Candidate • HR Operations &amp; Analytics
                </p>
              </div>
            </div>

            <p style={{ fontSize: "0.92rem", color: "#949CB3", lineHeight: 1.6 }}>
              Seeking HR Intern opportunities in technology-driven environments. Experienced in recruitment sourcing, 5-intern team leadership, MS Excel reporting, and Power BI analytics.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
            <div>
              <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#ffffff", marginBottom: "14px" }}>
                Navigation
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "0.88rem",
                  color: "#A3AAC0",
                }}
              >
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#experience">Experience</a>
                </li>
                <li>
                  <a href="#skills">Skills &amp; Tools</a>
                </li>
                <li>
                  <a href="#projects">Projects</a>
                </li>
                <li>
                  <a href="#education">Education</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#ffffff", marginBottom: "14px" }}>
                Connect
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "0.88rem",
                  color: "#A3AAC0",
                }}
              >
                <li>
                  <a
                    href="https://www.linkedin.com/in/pranav-bakshi-8a260027b"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: "6px" }}
                  >
                    <svg
                      width="14"
                      height="14"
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
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:pranavbakshi7@gmail.com"
                    style={{ display: "flex", alignItems: "center", gap: "6px" }}
                  >
                    <Mail size={14} color="#60A5FA" />
                    <span>pranavbakshi7@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+916360103943"
                    style={{ display: "flex", alignItems: "center", gap: "6px" }}
                  >
                    <Phone size={14} color="#34D399" />
                    <span>+91 6360103943</span>
                  </a>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <MapPin size={14} color="#F59E0B" />
                  <span>Bangalore, KA</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Back to Top Button */}
          <div>
            <button
              onClick={scrollToTop}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background: "#1E2430",
                color: "#ffffff",
                border: "1.5px solid #353D4F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              aria-label="Back to top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "14px",
            marginTop: "24px",
            fontSize: "0.82rem",
            color: "#7B8191",
          }}
        >
          <div>© {new Date().getFullYear()} Pranav Bakshi. All rights reserved.</div>
          <div>HR Operations, Recruitment &amp; Analytics Portfolio • Bangalore, KA</div>
        </div>
      </div>
    </footer>
  );
}
