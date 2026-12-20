"use client";

import { motion, Variants } from "framer-motion";
import Navbar from "./Navbar";

const ArrowUpRightSvg = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

export default function HeroSection() {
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
    <div className="hero-wrapper">
      <div className="hero-content-layer">
        <Navbar />

        <main className="hero-content">
          <div className="hero-main-row hero-split-grid">
            {/* Left Typography & CTA Column */}
            <div className="hero-left-col">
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
                  <a href="#mobile-apps" className="hero-btn-primary">
                    <span>Explore My Work</span>
                    <ArrowUpRightSvg />
                  </a>
                  <a href="#contact" className="hero-btn-secondary">
                    Get In Touch
                  </a>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Character Illustration Visual */}
            <div className="hero-visual-col">
              <HeroCharacterVisual />
            </div>
          </div>

          {/* Bottom 4 Numbered Capability Columns */}
          <div className="hero-bottom-strip-wrap">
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
          </div>
        </main>
      </div>
    </div>
  );
}

function HeroCharacterVisual() {
  return (
    <div className="hero-character-stage">
      <img
        src="/Red Neon Daydreamer with Laptop.png"
        alt="Chaithanya character illustration with red neon laptop"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="hero-character-img"
      />
    </div>
  );
}
