"use client";

import React, { useState } from "react";
import { FileText, ArrowUpRight, Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenResume: () => void;
}

export default function Header({ onOpenResume }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills & Tools" },
    { href: "#projects", label: "Impact" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        backgroundColor: "rgba(250, 248, 244, 0.88)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1.5px solid rgba(228, 223, 214, 0.9)",
        transition: "all 0.25s ease",
        padding: "16px 0",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Brand / Monogram Avatar */}
        <a
          href="#hero"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              border: "2px solid var(--border-dark)",
              backgroundColor: "var(--bg-dark)",
              color: "#FFFFFF",
              boxShadow: "var(--shadow-pop-sm)",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "1.05rem",
              letterSpacing: "-0.03em",
            }}
          >
            AK
            <span
              style={{
                position: "absolute",
                top: "-4px",
                right: "-4px",
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: "var(--accent-coral)",
                border: "2px solid var(--border-dark)",
              }}
            />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "1.15rem",
                  letterSpacing: "-0.02em",
                  color: "var(--text-primary)",
                }}
              >
                Aditya Kumar
              </span>
              <span
                className="pulse-badge"
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: "var(--accent-green)",
                  boxShadow: "0 0 8px rgba(16, 185, 129, 0.6)",
                }}
                title="Open to Growth, Marketing & Operations Roles"
              />
            </div>
            <p
              style={{
                fontSize: "0.76rem",
                color: "var(--text-muted)",
                fontWeight: 600,
              }}
            >
              Growth, Marketing &amp; Operations
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <ul
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              listStyle: "none",
              background: "rgba(255, 255, 255, 0.88)",
              padding: "8px 20px",
              borderRadius: "var(--radius-full)",
              border: "1.5px solid var(--border-color)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--text-secondary)",
                    transition: "color 0.2s ease",
                    padding: "4px 6px",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            onClick={onOpenResume}
            id="nav-resume-btn"
            className="btn-outline"
            style={{
              fontSize: "0.85rem",
              padding: "9px 18px",
            }}
          >
            <FileText size={15} />
            <span>Resume</span>
          </button>

          <a
            href="#contact"
            className="btn-primary"
            style={{
              fontSize: "0.88rem",
              padding: "10px 20px",
              textDecoration: "none",
            }}
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            aria-label="Toggle Navigation Menu"
            style={{
              background: "var(--bg-card)",
              border: "2px solid var(--border-dark)",
              borderRadius: "10px",
              width: "42px",
              height: "42px",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "var(--shadow-pop-sm)",
              cursor: "pointer",
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            background: "var(--bg-card)",
            borderBottom: "2px solid var(--border-dark)",
            padding: "20px 24px",
            marginTop: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.05rem",
                fontWeight: 700,
                padding: "6px 0",
              }}
            >
              {item.label}
            </a>
          ))}
          <div style={{ paddingTop: "12px", borderTop: "1px dashed var(--border-color)", display: "flex", gap: "10px" }}>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="btn-outline"
              style={{ flex: 1, padding: "10px" }}
            >
              <FileText size={15} />
              <span>View Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
