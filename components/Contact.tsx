"use client";

import React, { useState } from "react";
import { Mail, Phone, Copy, MessageCircle, Clock, Send } from "lucide-react";

interface ContactProps {
  onShowToast: (msg: string) => void;
}

export default function Contact({ onShowToast }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [opportunity, setOpportunity] = useState("HR Intern Role");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    onShowToast(`Copied ${label} to clipboard!`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const subject = encodeURIComponent(`[Portfolio] ${opportunity} — from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInterest: ${opportunity}\n\n${message}`);
    setTimeout(() => {
      setSubmitting(false);
      window.location.href = `mailto:pranavbakshi7@gmail.com?subject=${subject}&body=${body}`;
      setName("");
      setEmail("");
      setMessage("");
      onShowToast("Opening your email client to send the message!");
    }, 350);
  };

  return (
    <section id="contact" style={{ padding: "80px 0 100px 0" }}>
      <div className="container">
        {/* Title & Subtitle */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div
            className="sticker-pill accent"
            style={{
              marginBottom: "16px",
              color: "#ffffff",
              border: "2px solid var(--border-dark)",
            }}
          >
            <span>✨</span>
            <span>Get in Touch</span>
          </div>

          <h2
            style={{
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              maxWidth: "820px",
              margin: "0 auto 16px auto",
              lineHeight: 1.15,
            }}
          >
            Ready to support your{" "}
            <span style={{ color: "var(--accent-primary)" }}>HR &amp; Operations</span> team.
          </h2>

          <p className="section-subtitle" style={{ margin: "0 auto", textAlign: "center" }}>
            Open for HR Intern opportunities, recruitment sourcing, employee engagement initiatives, and Excel / Power BI reporting roles in Bangalore or remote.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gap: "40px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {/* Left: Contact Methods */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Email Card */}
            <div
              className="editorial-card"
              style={{
                padding: "26px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "var(--accent-primary-light)",
                    color: "var(--accent-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Mail size={24} />
                </div>
                <div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 700 }}>
                    DIRECT EMAIL
                  </div>
                  <a
                    href="mailto:pranavbakshi7@gmail.com"
                    style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--text-primary)" }}
                  >
                    pranavbakshi7@gmail.com
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleCopy("pranavbakshi7@gmail.com", "Email")}
                className="btn-outline"
                style={{ padding: "8px 16px", fontSize: "0.85rem" }}
              >
                <Copy size={15} />
                <span>Copy</span>
              </button>
            </div>

            {/* Phone & WhatsApp Card */}
            <div
              className="editorial-card"
              style={{
                padding: "26px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "var(--accent-green-bg)",
                    color: "var(--accent-green)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Phone size={24} />
                </div>
                <div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 700 }}>
                    PHONE &amp; WHATSAPP
                  </div>
                  <a
                    href="tel:+916360103943"
                    style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--text-primary)" }}
                  >
                    +91 6360103943
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <a
                  href="https://wa.me/916360103943"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{
                    padding: "8px 16px",
                    fontSize: "0.85rem",
                    backgroundColor: "#16A34A",
                    borderColor: "var(--border-dark)",
                    textDecoration: "none",
                  }}
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => handleCopy("6360103943", "Phone number")}
                  className="btn-outline"
                  style={{ padding: "8px 14px", fontSize: "0.85rem" }}
                  aria-label="Copy phone number"
                >
                  <Copy size={15} />
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div
              className="editorial-card"
              style={{
                padding: "26px",
                border: "2px solid var(--border-dark)",
                boxShadow: "var(--shadow-pop-sm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "var(--accent-primary-light)",
                    color: "#0077B5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0077B5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 700 }}>
                    LINKEDIN PROFILE
                  </div>
                  <div style={{ fontSize: "1.02rem", fontWeight: 700 }}>
                    Pranav Bakshi
                  </div>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/in/pranav-bakshi-8a260027b"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark"
                style={{ padding: "8px 18px", fontSize: "0.85rem", textDecoration: "none" }}
              >
                <span>Connect</span>
                <span>↗</span>
              </a>
            </div>

            {/* Current Status Pill */}
            <div
              style={{
                background: "var(--bg-canvas)",
                border: "1.5px dashed var(--border-color)",
                borderRadius: "var(--radius-md)",
                padding: "18px 22px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <Clock size={20} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                <strong style={{ color: "var(--text-primary)" }}>Location &amp; Availability:</strong> Based in Bangalore, KA — actively seeking HR Intern and HR Operations opportunities.
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div
            className="editorial-card"
            style={{
              padding: "36px",
              border: "2.5px solid var(--border-dark)",
              boxShadow: "var(--shadow-pop)",
            }}
          >
            <form onSubmit={handleSubmit}>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "8px" }}>
                Send a Direct Message
              </h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "24px" }}>
                Interested in discussing an HR Intern role or analytics project? Reach out below.
              </p>

              <div style={{ marginBottom: "18px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                  }}
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ananya Rao"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "var(--radius-md)",
                    border: "2px solid var(--border-dark)",
                    fontFamily: "inherit",
                    fontSize: "0.95rem",
                    background: "var(--bg-canvas)",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "18px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                  }}
                >
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "var(--radius-md)",
                    border: "2px solid var(--border-dark)",
                    fontFamily: "inherit",
                    fontSize: "0.95rem",
                    background: "var(--bg-canvas)",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ marginBottom: "18px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                  }}
                >
                  Opportunity / Interest
                </label>
                <select
                  value={opportunity}
                  onChange={(e) => setOpportunity(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "var(--radius-md)",
                    border: "2px solid var(--border-dark)",
                    fontFamily: "inherit",
                    fontSize: "0.95rem",
                    background: "var(--bg-canvas)",
                    outline: "none",
                  }}
                >
                  <option value="HR Intern Role">HR Intern Role</option>
                  <option value="HR Operations & Reporting">HR Operations &amp; Reporting</option>
                  <option value="Recruitment Sourcing & Coordination">Recruitment Sourcing &amp; Coordination</option>
                  <option value="Power BI & Excel Analytics">Power BI &amp; Excel Analytics</option>
                  <option value="Other Collaboration">Other Collaboration</option>
                </select>
              </div>

              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    marginBottom: "6px",
                    color: "var(--text-primary)",
                  }}
                >
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share role details, interview schedule, or team requirements..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "var(--radius-md)",
                    border: "2px solid var(--border-dark)",
                    fontFamily: "inherit",
                    fontSize: "0.95rem",
                    background: "var(--bg-canvas)",
                    outline: "none",
                    resize: "vertical",
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary"
                style={{ width: "100%", padding: "14px" }}
              >
                <span>{submitting ? "Preparing Email..." : "Send Message"}</span>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
