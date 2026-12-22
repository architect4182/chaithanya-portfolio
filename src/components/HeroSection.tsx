"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Navbar from "./Navbar";

const ArrowUpRightSvg = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const CopySvg = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const CheckSvg = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

interface ArchitectureLayer {
  num: string;
  title: string;
  role: string;
  summary: string;
  stack: string[];
  metric: string;
}

const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    num: "01",
    title: "Analysis & Workflows",
    role: "Domain Requirements",
    summary:
      "Translating complex insurance policy lifecycles, endorsements, renewals, and claims rules into clear, testable engineering specs.",
    stack: ["Business Flows", "System Design", "Stakeholder Specs"],
    metric: "Core Enterprise Delivery",
  },
  {
    num: "02",
    title: "Backend & APIs",
    role: "Service Architecture",
    summary:
      "Engineering resilient RESTful & SOAP microservices with role-based access control and clean domain boundaries.",
    stack: ["Java 11", "Spring Boot", "Spring Security (RBAC)"],
    metric: "Enterprise-Grade Reliability",
  },
  {
    num: "03",
    title: "Data & Performance",
    role: "Analytics & Tuning",
    summary:
      "Optimizing Oracle and SQL Server queries while turning operational datasets into actionable Power BI and Python insights.",
    stack: ["Oracle SQL", "SQL Server", "Power BI", "Python"],
    metric: "+20% Faster Query Retrieval",
  },
  {
    num: "04",
    title: "Product Interfaces",
    role: "Web & Mobile UI/UX",
    summary:
      "Crafting responsive Angular, React, Next.js, and Expo React Native interfaces focused on speed, clarity, and polish.",
    stack: ["Angular", "React & Next.js", "React Native / Expo"],
    metric: "+25% Efficiency · -30% Load Time",
  },
];

export default function HeroSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("chaithanya.pr41@gmail.com").catch(() => {});
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
      },
    },
  };

  const itemVariant: Variants = {
    hidden: { y: 8, opacity: 1 },
    show: { y: 0, opacity: 1, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="hero-wrapper">
      <div className="hero-content-layer">
        <Navbar />

        <main className="hero-content">
          <div className="hero-main-row hero-split-grid">
            {/* Left Editorial Typography & CTA */}
            <div className="hero-left-col">
              <motion.div variants={staggerContainer} initial="hidden" animate="show">
                <motion.div variants={itemVariant} className="hero-eyebrow-row">
                  <div className="hero-eyebrow">
                    <span className="hero-eyebrow-line" />
                    <span>HELLO, I&apos;M CHAITHANYA</span>
                  </div>
                  <span className="hero-live-status">
                    <span className="hero-status-dot" aria-hidden="true" />
                    <span>{istTime ? `Hyderabad · ${istTime}` : "Hyderabad · IST"}</span>
                  </span>
                </motion.div>

                <motion.h1 variants={itemVariant} className="hero-display-title">
                  IT Analyst
                </motion.h1>

                <motion.p variants={itemVariant} className="hero-subtitle">
                  Turning Business Requirements
                  <br />
                  Into <span className="hero-subtitle-accent">Technology Solutions.</span>
                </motion.p>

                <motion.p variants={itemVariant} className="hero-body-copy">
                  Experienced in enterprise application development, backend engineering and business workflows.
                </motion.p>

                <motion.div variants={itemVariant} className="hero-cta-group">
                  <a href="#mobile-apps" className="hero-btn-primary">
                    <span>Explore My Work</span>
                    <ArrowUpRightSvg />
                  </a>
                  <a href="#contact" className="hero-btn-secondary">
                    Get In Touch
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="hero-email-copy"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <CheckSvg /> : <CopySvg />}
                    <span>{copiedEmail ? "Email Copied" : "chaithanya.pr41@gmail.com"}</span>
                  </button>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Interactive System Craft Layers */}
            <div className="hero-visual-col">
              <HeroCraftInspector />
            </div>
          </div>

          {/* Bottom Single-Line Editorial Telemetry Strip */}
          <div className="hero-telemetry-bar">
            <div className="hero-telemetry-item">
              <span className="hero-telemetry-label">CURRENT ROLE</span>
              <span className="hero-telemetry-value">IT Analyst · NTT DATA (2022 – Present)</span>
            </div>
            <div className="hero-telemetry-item">
              <span className="hero-telemetry-label">CORE DISCIPLINES</span>
              <span className="hero-telemetry-value">Java · Spring Boot · SQL · React &amp; Next.js</span>
            </div>
            <div className="hero-telemetry-item">
              <span className="hero-telemetry-label">CREDENTIALS</span>
              <span className="hero-telemetry-value">200+ Skillsoft · IBM AI · DataCamp</span>
            </div>
            <div className="hero-telemetry-item hero-telemetry-action">
              <span className="hero-telemetry-label">CURRICULUM VITAE</span>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-telemetry-link"
              >
                <span>Open Resume</span>
                <ArrowUpRightSvg />
              </a>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function HeroCraftInspector() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <div className="hero-craft-root">
      <div className="hero-craft-header">
        <span className="hero-craft-kicker">SYSTEM ARCHITECTURE &amp; CRAFT</span>
        <span className="hero-craft-count">01 — 04</span>
      </div>

      <div className="hero-craft-list" role="tablist" aria-label="Engineering layers">
        {ARCHITECTURE_LAYERS.map((layer, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={layer.num}
              className={`hero-craft-row ${isActive ? "active" : ""}`}
              onMouseEnter={() => setActiveIndex(idx)}
            >
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className="hero-craft-trigger"
              >
                <div className="hero-craft-title-wrap">
                  <span className="hero-craft-num">{layer.num}</span>
                  <span className="hero-craft-title">{layer.title}</span>
                </div>
                <span className="hero-craft-role">{layer.role}</span>
              </button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="hero-craft-panel-wrap"
                  >
                    <div className="hero-craft-panel">
                      <p className="hero-craft-summary">{layer.summary}</p>
                      <div className="hero-craft-meta">
                        <span className="hero-craft-stack">
                          {layer.stack.join(" · ")}
                        </span>
                        <span className="hero-craft-metric">{layer.metric}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
