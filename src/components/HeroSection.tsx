"use client";

import { useRef } from "react";
import { motion, Variants, useScroll, useTransform } from "framer-motion";
import Navbar from "./Navbar";

const ArrowUpRightSvg = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const leftColY = useTransform(scrollYProgress, [0, 1], [0, -65]);
  const leftColOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.12]);

  const visualY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const visualOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.15]);

  const footerRowY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const footerRowOpacity = useTransform(scrollYProgress, [0, 0.68], [1, 0]);

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariant: Variants = {
    hidden: { y: 28, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  const capabilities = [
    {
      num: "01",
      title: "Analysis & Business Solutions",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
    },
    {
      num: "02",
      title: "Java & Spring Boot",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
    {
      num: "03",
      title: "SQL & Data Management",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
    },
    {
      num: "04",
      title: "Enterprise Applications",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
    },
  ];

  return (
    <div ref={heroRef} className="hero-wrapper">
      <div className="hero-content-layer">
        <Navbar />

        <main className="hero-content">
          <div className="hero-main-row hero-split-grid">
            {/* Left Typography & CTA Column */}
            <motion.div
              style={{
                y: leftColY,
                opacity: leftColOpacity,
              }}
              className="hero-left-col"
            >
              <motion.div variants={staggerContainer} initial="hidden" animate="show">
                <motion.div variants={itemVariant} className="hero-eyebrow">
                  <span className="hero-eyebrow-line" />
                  <span>HELLO, I&apos;M CHAITHANYA</span>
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
                  <a href="#projects" className="hero-btn-primary">
                    <span>Explore My Work</span>
                    <ArrowUpRightSvg />
                  </a>
                  <a href="#contact" className="hero-btn-secondary">
                    Get In Touch
                  </a>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right 3D Orbital Globe + 4 Glass Cards */}
            <motion.div
              style={{
                y: visualY,
                opacity: visualOpacity,
              }}
              className="hero-visual-col"
            >
              <OrbitalArchitectureVisual />
            </motion.div>
          </div>

          {/* Bottom 4 Numbered Capability Columns */}
          <motion.div
            style={{
              y: footerRowY,
              opacity: footerRowOpacity,
            }}
            className="hero-bottom-strip-wrap"
          >
            <motion.div
              initial="hidden"
              animate="show"
              variants={staggerContainer}
              className="hero-bottom-strip"
            >
              {capabilities.map((cap) => (
                <motion.div key={cap.num} variants={itemVariant} className="hero-cap-item">
                  <span className="hero-cap-num">{cap.num}</span>
                  <div className="hero-cap-row">
                    <span className="hero-cap-icon">{cap.icon}</span>
                    <span className="hero-cap-title">{cap.title}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

function OrbitalArchitectureVisual() {
  const barHeights = [22, 34, 28, 46, 38, 56, 68, 86];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="orbital-stage"
    >
      {/* Ambient Radial Backlight */}
      <div className="orbital-glow" aria-hidden="true" />

      {/* SVG Connector Lines (Desktop/Tablet around centered globe) */}
      <svg className="orbital-connectors" viewBox="0 0 760 500" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="connLeft" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="rgba(255, 85, 110, 0.72)" />
            <stop offset="100%" stopColor="rgba(255, 65, 95, 0.22)" />
          </linearGradient>
          <linearGradient id="connRight" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(255, 85, 110, 0.72)" />
            <stop offset="100%" stopColor="rgba(255, 65, 95, 0.22)" />
          </linearGradient>
        </defs>
        {/* Top-left filament */}
        <path d="M 326 205 Q 272 172 224 156" stroke="url(#connLeft)" strokeWidth="1.2" />
        <circle cx="224" cy="156" r="6" fill="rgba(255, 65, 95, 0.24)" />
        <circle cx="224" cy="156" r="2.6" fill="#ff667e" />
        {/* Bottom-left filament */}
        <path d="M 326 274 Q 274 294 228 312" stroke="url(#connLeft)" strokeWidth="1.2" />
        <circle cx="228" cy="312" r="6" fill="rgba(255, 65, 95, 0.24)" />
        <circle cx="228" cy="312" r="2.6" fill="#ff667e" />
        {/* Top-right filament */}
        <path d="M 434 205 Q 488 174 536 160" stroke="url(#connRight)" strokeWidth="1.2" />
        <circle cx="536" cy="160" r="6" fill="rgba(255, 65, 95, 0.24)" />
        <circle cx="536" cy="160" r="2.6" fill="#ff667e" />
        {/* Bottom-right filament */}
        <path d="M 434 274 Q 488 296 534 316" stroke="url(#connRight)" strokeWidth="1.2" />
        <circle cx="534" cy="316" r="6" fill="rgba(255, 65, 95, 0.24)" />
        <circle cx="534" cy="316" r="2.6" fill="#ff667e" />
      </svg>

      {/* Center 3D Crimson-Obsidian Orbital Globe */}
      <div className="orbital-globe-wrap" aria-hidden="true">
        <img
          src="/globe-hero.png"
          alt=""
          className="orbital-globe-img"
        />
      </div>

      {/* 4 Telemetry Frosted Glass Cards */}
      <div className="orbital-cards-layer">
        {/* Card 1: Development */}
        <div className="orbital-card orbital-card-tl">
          <div className="orbital-card-header">
            <div className="orbital-card-title-group">
              <span className="orbital-card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </span>
              <div>
                <div className="orbital-card-title">Development</div>
                <div className="orbital-card-sub">Java · Spring Boot</div>
              </div>
            </div>
            <span className="orbital-dots">•••</span>
          </div>
          <pre className="orbital-code">
            <code>
              <span className="code-accent">@RestController</span>
              {"\n"}
              <span className="code-muted">public class</span>{" "}
              <span className="code-bright">ApiController</span> {"{\n"}
              <span className="code-comment">  // Build. Scale. Deliver.</span>
              {"\n}"}
            </code>
          </pre>
        </div>

        {/* Card 2: Data & Analysis */}
        <div className="orbital-card orbital-card-tr">
          <div className="orbital-card-header">
            <div className="orbital-card-title-group">
              <span className="orbital-card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </span>
              <div>
                <div className="orbital-card-title">Data &amp; Analysis</div>
                <div className="orbital-card-sub">SQL · Insights</div>
              </div>
            </div>
            <span className="orbital-dots">•••</span>
          </div>
          <div className="orbital-chart">
            {barHeights.map((h, idx) => (
              <span key={idx} className="orbital-chart-bar" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        {/* Card 3: Enterprise Systems */}
        <div className="orbital-card orbital-card-bl">
          <div className="orbital-card-header">
            <div className="orbital-card-title-group">
              <span className="orbital-card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="5" r="2.5" />
                  <circle cx="5" cy="19" r="2.5" />
                  <circle cx="19" cy="19" r="2.5" />
                  <path d="M12 7.5V12m0 0L6.5 16.8M12 12l5.5 4.8" />
                </svg>
              </span>
              <div>
                <div className="orbital-card-title">Enterprise Systems</div>
                <div className="orbital-card-sub">Microservices · APIs</div>
              </div>
            </div>
            <span className="orbital-dots">•••</span>
          </div>
          <div className="orbital-topology" aria-hidden="true">
            <svg viewBox="0 0 180 56" className="orbital-topology-svg" fill="none">
              <rect x="74" y="4" width="32" height="14" rx="3" stroke="#ff3d56" strokeWidth="1.2" fill="rgba(255,45,70,0.14)" />
              <path d="M90 18 V28 M90 28 H32 V36 M90 28 V36 M90 28 H148 V36" stroke="rgba(255,90,110,0.55)" strokeWidth="1.2" />
              <rect x="16" y="36" width="32" height="14" rx="3" stroke="rgba(255,70,95,0.55)" strokeWidth="1.2" fill="rgba(255,45,70,0.08)" />
              <rect x="74" y="36" width="32" height="14" rx="3" stroke="rgba(255,70,95,0.55)" strokeWidth="1.2" fill="rgba(255,45,70,0.08)" />
              <rect x="132" y="36" width="32" height="14" rx="3" stroke="rgba(255,70,95,0.55)" strokeWidth="1.2" fill="rgba(255,45,70,0.08)" />
            </svg>
          </div>
        </div>

        {/* Card 4: Architecture */}
        <div className="orbital-card orbital-card-br">
          <div className="orbital-card-header">
            <div className="orbital-card-title-group">
              <span className="orbital-card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </span>
              <div>
                <div className="orbital-card-title">Architecture</div>
                <div className="orbital-card-sub">Scalable Solutions</div>
              </div>
            </div>
            <span className="orbital-dots">•••</span>
          </div>
          <div className="orbital-cloud" aria-hidden="true">
            <svg width="56" height="40" viewBox="0 0 64 46" fill="none">
              <path
                d="M19 38H47C53.6274 38 59 32.6274 59 26C59 19.776 54.262 14.6579 48.1912 14.0598C45.9255 6.99375 39.3077 2 31.5 2C21.835 2 14 9.83502 14 19.5C14 20.1173 14.032 20.7271 14.0942 21.3278C8.96935 22.3901 5 26.9422 5 32.4C5 35.4928 7.50721 38 10.6 38H19Z"
                stroke="#ff3d56"
                strokeWidth="1.6"
                fill="rgba(255,45,70,0.08)"
              />
              <path d="M32 32V18M32 18L26.5 23.5M32 18L37.5 23.5" stroke="#ff5c72" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
