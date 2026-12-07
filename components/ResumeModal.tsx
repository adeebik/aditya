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
              Aditya Kumar — Resume
            </h3>
            <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", fontWeight: 600 }}>
              Growth &amp; Marketing • Stakeholder Outreach • Operations &amp; Excel Reporting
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
              Aditya Kumar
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
                <MapPin size={14} color="#0F766E" /> Phagwara
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <Phone size={14} color="#0F766E" /> +91-9580072770
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <Mail size={14} color="#0F766E" /> mailaditya1205@gmail.com
              </span>
              <a
                href="https://www.linkedin.com/in/adityakumar1205"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "var(--accent-primary)" }}
              >
                <ExternalLink size={14} /> linkedin.com/in/adityakumar1205
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "6px" }}>
              Summary
            </h4>
            <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              MBA candidate at Lovely Professional University (Class of 2028) and BBA graduate, with two years of experience at IndiGo managing high-volume client and vendor communication, monitoring performance metrics and resolving process gaps. Proficient in Excel-based reporting and written communication, and experienced in working with cross-functional teams.
            </p>
          </div>

          {/* Experience */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Experience
            </h4>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "6px" }}>
              <strong style={{ fontSize: "0.98rem" }}>Executive, Cargo Operations — IndiGo</strong>
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>Delhi | January 2024 – February 2026</span>
            </div>
            <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              <li>Cut average issue-resolution time from hours to minutes across high-volume daily client and vendor requests, as the single point of contact between clients, vendors, and internal teams.</li>
              <li>Reduced recurring delays and complaints in the very first 6 months by tracing root causes and getting teammates to implement the fixes.</li>
              <li>Delivered weekly and monthly reports on operational KPIs to leadership that informed overall productivity, monitored order fulfillment time, and tracked supply chain speed—built in Excel from daily operational data records.</li>
              <li>Kept all shipments audit-clean (zero compliance findings) by owning documentation and data accuracy end to end.</li>
            </ul>
          </div>

          {/* Internship */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Internship
            </h4>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "6px" }}>
              <strong style={{ fontSize: "0.98rem" }}>Growth Intern — A4G Impact Collaborative</strong>
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>November 2026 – Present</span>
            </div>
            <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              <li>Contributing to the development and expansion of the Patron Program through strategic outreach, engagement, and relationship management.</li>
              <li>Identifying and engaging with key stakeholders, industry professionals, and potential patrons whose expertise, influence, and vision align with A4G&apos;s mission and objectives.</li>
              <li>Driving strategic networking initiatives to establish meaningful professional relationships and explore potential collaborations.</li>
              <li>Building a sustainable ecosystem of trusted individuals who can contribute their expertise, resources, and support towards A4G&apos;s long-term vision.</li>
              <li>Supporting organisational growth by strengthening stakeholder relationships and developing a collaborative network built on shared values, mutual trust, and long-term impact.</li>
            </ul>
          </div>

          {/* Live Project */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Projects
            </h4>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "6px" }}>
              <strong style={{ fontSize: "0.98rem" }}>TOT’EM – Co-Founder | Live Entrepreneurship Project</strong>
              <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>₹15,000 Total Sales</span>
            </div>
            <ul style={{ paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              <li>Established TOT’EM, a tote bag brand, as part of a team-based entrepreneurship project.</li>
              <li>Led product promotion, marketing, and group sales activities, generating ₹15,000 in total sales.</li>
              <li>Gained hands-on experience in brand development, customer engagement, and sales management.</li>
            </ul>
          </div>

          {/* Education */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Education
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <strong>Lovely Professional University, MBA (Pursuing)</strong>
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>Expected completion: 2028</span>
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                  <strong>Kristu Jayanti College, BBA</strong>
                  <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>3 Years</span>
                </div>
                <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginTop: "3px" }}>
                  Relevant coursework: Marketing Management, Business Communication, Information Technology for Business, Financial Accounting, Principles of Management
                </p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <strong>Mount Litera Zee School, Senior Secondary</strong>
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>Science (Physics, Chemistry, Mathematics)</span>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h4 style={{ fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--accent-primary)", marginBottom: "8px" }}>
              Skills
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              <div><strong style={{ color: "var(--text-primary)" }}>Growth &amp; marketing:</strong> Stakeholder outreach, customer feedback analysis, performance reporting, written communication</div>
              <div><strong style={{ color: "var(--text-primary)" }}>Tools:</strong> MS Office (Excel, PowerPoint, Word)</div>
              <div><strong style={{ color: "var(--text-primary)" }}>Working style:</strong> Problem-solving, active listening, patience under pressure</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
