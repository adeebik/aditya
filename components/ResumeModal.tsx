"use client";

import React from "react";
import { X, Printer, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content editorial-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "860px",
          width: "100%",
          padding: "32px",
          maxHeight: "92vh",
          overflowY: "auto",
          position: "relative",
          border: "2.5px solid var(--border-dark)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
          backgroundColor: "#FFFFFF",
        }}
      >
        {/* Top Modal Actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "24px",
            paddingBottom: "16px",
            borderBottom: "2px solid var(--border-color)",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>
              Pranav Bakshi — Resume
            </h3>
            <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>
              HR Operations • Recruitment Sourcing • Power BI &amp; MS Excel
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              onClick={handlePrint}
              className="btn-primary"
              style={{ padding: "8px 18px", fontSize: "0.85rem" }}
            >
              <Printer size={15} />
              <span>Print / Save PDF</span>
            </button>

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
              }}
              aria-label="Close resume modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Resume Sheet */}
        <div
          style={{
            background: "#FFFFFF",
            border: "1.5px solid var(--border-color)",
            borderRadius: "var(--radius-md)",
            padding: "28px",
            color: "var(--text-primary)",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}
        >
          {/* Header */}
          <div style={{ borderBottom: "2px solid var(--border-dark)", paddingBottom: "16px" }}>
            <h2 style={{ fontSize: "1.9rem", fontWeight: 700, letterSpacing: "-0.03em" }}>
              Pranav Bakshi
            </h2>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
                marginTop: "8px",
                fontSize: "0.86rem",
                color: "var(--text-secondary)",
                fontWeight: 600,
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <MapPin size={14} color="#2563EB" /> Bangalore, KA
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <Phone size={14} color="#2563EB" /> 6360103943
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <Mail size={14} color="#2563EB" /> pranavbakshi7@gmail.com
              </span>
              <a
                href="https://www.linkedin.com/in/pranav-bakshi-8a260027b"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "var(--accent-primary)" }}
              >
                <ExternalLink size={14} /> linkedin.com/in/pranav-bakshi-8a260027b
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "6px" }}>
              Summary
            </h4>
            <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              Motivated MBA candidate seeking an HR Intern role, with a BBA degree and hands-on experience in recruitment sourcing and MS Office reporting. Led a team of 5 interns and generated 120+ qualified leads during a business development internship, supporting HR operations and employee engagement initiatives in fast-paced, technology-driven settings.
            </p>
          </div>

          {/* Experience */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Experience
            </h4>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "6px" }}>
              <strong style={{ fontSize: "0.98rem" }}>InternzValley — Business Development Intern &amp; Team Leader</strong>
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>Bangalore, KA | Sep 2023 – Mar 2024</span>
            </div>
            <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              <li>Led a team of 5 interns through goal setting, task delegation, and weekly performance monitoring, improving on-time task completion by 20%.</li>
              <li>Sourced and screened 120+ prospective leads, then coordinated interview-style follow-ups and candidate follow-ups with 80+ contacts across internal and external stakeholders.</li>
              <li>Maintained and updated lead records and trackers for 150+ entries, keeping confidentiality of contact information and cutting record-search time by 30%.</li>
              <li>Prepared weekly reports and documentation on market research findings for 40+ target accounts, supporting management decisions on outreach priorities.</li>
              <li>Completed 30+ hours of structured training in business development methodologies and applied it to onboarding and mentoring 3 new team members.</li>
            </ul>
          </div>

          {/* Education */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Education
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.9rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <strong>Master of Business Administration (General), Lovely Professional University</strong>
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>In Progress</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <strong>Bachelor of Business Administration (General), Kristu Jayanti College</strong>
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>2023</span>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Skills
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              <div><strong style={{ color: "var(--text-primary)" }}>HR &amp; Recruitment:</strong> HR operations, employee engagement, HR reports, trackers</div>
              <div><strong style={{ color: "var(--text-primary)" }}>Business &amp; Marketing:</strong> Market research, lead generation, customer outreach, digital marketing, reporting and documentation</div>
              <div><strong style={{ color: "var(--text-primary)" }}>Tools:</strong> MS Office (Excel, Word, PowerPoint), Power BI, Tableau</div>
            </div>
          </div>

          {/* Projects & Certifications */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
            <div>
              <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
                Projects
              </h4>
              <strong style={{ fontSize: "0.92rem" }}>Employee Perception of Allowance Schemes, South Indian Bank, Bengaluru</strong>
              <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.5 }}>
                Designed and conducted an employee survey study on allowance schemes (30+ respondents), analyzing results in Excel and presenting findings on HR benefits and engagement while keeping responses confidential.
              </p>
            </div>

            <div>
              <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
                Certifications
              </h4>
              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                <strong style={{ color: "var(--text-primary)" }}>Fundamentals of Digital Marketing</strong>, Google Digital Garage (Aug 2023)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
