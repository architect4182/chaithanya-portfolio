"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const CONTACT_SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/architect4182",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pchaithanyareddy/",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="18" height="18" x="3" y="3" rx="4" />
        <path d="M8 11v5" />
        <path d="M8 8v.01" />
        <path d="M12 16v-5" />
        <path d="M16 16v-3a2 2 0 1 0-4 0" />
      </svg>
    ),
  },
  {
    id: "behance",
    label: "Behance",
    href: "https://www.behance.net/chaithanyapedhagali",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="18" x="2" y="3" rx="4" />
        <path d="M6.5 15.5v-7h2.7a1.8 1.8 0 0 1 0 3.5H6.5" />
        <path d="M9.4 12a1.85 1.85 0 0 1 0 3.5H6.5" />
        <path d="M14.2 13.4h4.3a2.1 2.1 0 0 0-4.2-.2 2.2 2.2 0 0 0 2.2 2.3c.9 0 1.6-.4 1.9-1" />
        <path d="M14.7 9.4h3.2" />
      </svg>
    ),
  },
  {
    id: "resume",
    label: "Resume",
    href: "/resume.pdf",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
      </svg>
    ),
  },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = "chaithanya.pr41@gmail.com";

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <motion.section
      id="contact"
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="contact-section section-container"
      style={{
        paddingTop: "4rem",
        paddingBottom: "5rem",
        position: "relative",
      }}
    >
      {/* Liquid Glass Card Container */}
      <div
        style={{
          position: "relative",
          maxWidth: "1040px",
          margin: "0 auto",
          borderRadius: "32px",
          padding: "clamp(3.25rem, 6vw, 5rem) clamp(1.5rem, 5vw, 4rem)",
          textAlign: "center",
          background: "linear-gradient(165deg, rgba(255, 255, 255, 0.05) 0%, rgba(22, 22, 26, 0.45) 35%, rgba(10, 10, 14, 0.72) 100%)",
          backdropFilter: "blur(32px) saturate(130%)",
          WebkitBackdropFilter: "blur(32px) saturate(130%)",
          border: "1px solid rgba(255, 255, 255, 0.09)",
          boxShadow: "0 30px 60px -15px rgba(0, 0, 0, 0.8), inset 0 1px 1px 0 rgba(255, 255, 255, 0.22), inset 0 -1px 1px 0 rgba(0, 0, 0, 0.4)",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "relative", zIndex: 1 }}>

          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: "clamp(2.15rem, 5vw, 4rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              marginBottom: "1.5rem",
              maxWidth: "880px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Let&rsquo;s build software that feels effortless for users and bulletproof under load.
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontSize: "clamp(1.08rem, 2.1vw, 1.3rem)",
              lineHeight: 1.65,
              color: "rgba(255, 255, 255, 0.7)",
              maxWidth: "720px",
              marginLeft: "auto",
              marginRight: "auto",
              marginBottom: "2.85rem",
              fontWeight: 400,
            }}
          >
            Whether you need a Senior Full Stack Engineer, a Spring Boot &amp; Microservices specialist, or a Data Analytics Architect &mdash; my inbox is open.
          </motion.p>

          {/* Email Card Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="contact-email-card"
          >
            <a href={`mailto:${email}`} className="contact-email-main">
              <span className="contact-email-icon-box" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>

              <span style={{ textAlign: "left", minWidth: 0 }}>
                <span
                  style={{
                    display: "block",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    color: copied ? "#34d399" : "rgba(255, 255, 255, 0.5)",
                    fontFamily: "var(--font-geist-mono), monospace",
                    textTransform: "uppercase",
                    marginBottom: "2px",
                    transition: "color 0.2s ease",
                  }}
                >
                  {copied ? "COPIED" : "EMAIL"}
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: "clamp(0.95rem, 3.2vw, 1.12rem)",
                    fontWeight: 500,
                    color: "#ffffff",
                    letterSpacing: "-0.01em",
                    overflowWrap: "anywhere",
                    lineHeight: 1.25,
                  }}
                >
                  {email}
                </span>
              </span>
            </a>

            <div className="contact-email-actions">
              <button
                type="button"
                onClick={handleCopy}
                className={`contact-copy-circle${copied ? " is-copied" : ""}`}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copied ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                )}
              </button>

              <a
                href={`mailto:${email}`}
                className="contact-copy-circle"
                aria-label="Send email"
                title={`Send email to ${email}`}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2 11 13" />
                  <path d="m22 2-7 20-4-9-9-4Z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Social & Resume Pill Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.48 }}
            className="contact-social-row"
          >
            {CONTACT_SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-pill"
              >
                <span className="contact-social-pill-icon">{item.icon}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
