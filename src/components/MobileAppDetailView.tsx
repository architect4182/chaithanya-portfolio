"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import FloatingDock from "./FloatingDock";
import Footer from "./Footer";
import MobileDeviceFrame from "./MobileDeviceFrame";
import type { MobileAppProject } from "@/data/mobileApps";

interface MobileAppDetailViewProps {
  app: MobileAppProject;
  nextApp: MobileAppProject;
}

const ArrowLeftIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function MobileAppDetailView({ app, nextApp }: MobileAppDetailViewProps) {
  const [activeScreenId, setActiveScreenId] = useState(app.screens[0].id);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeScreen = app.screens.find((s) => s.id === activeScreenId) ?? app.screens[0];

  const handleCopyHex = (hex: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex((curr) => (curr === hex ? null : curr)), 1600);
  };

  return (
    <div
      className="case-study-root"
      style={
        {
          "--app-accent": app.accentHex,
          "--app-accent-secondary": app.accentSecondaryHex,
          "--app-glow": app.accentGlowRgba,
        } as React.CSSProperties
      }
    >
      <FloatingDock />
      <div className="projects-nav-container">
        <Navbar />
      </div>

      <main className="case-study-main section-container">
        {/* Top Back Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="case-breadcrumb-row"
        >
          <Link href="/#mobile-apps" className="case-back-pill" aria-label="Back to Mobile Apps">
            <ArrowLeftIcon />
            <span>Back</span>
          </Link>
          <span className="case-meta-pill">
            CASE STUDY {app.index} · {app.category}
          </span>
        </motion.div>

        {/* Bento Hero Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="case-hero-bento"
        >
          <div className="case-hero-left">
            <div className="case-platform-row">
              {app.platforms.map((p) => (
                <span key={p} className="mobile-mini-pill">
                  {p}
                </span>
              ))}
            </div>

            <div className="case-brand-lockup">
              <img
                src={app.logoSrc}
                alt={`${app.name} app icon`}
                width={68}
                height={68}
                loading="eager"
                decoding="async"
                className="case-app-logo"
              />
              <div>
                <h1 className="case-hero-title">{app.name}</h1>
                <p className="case-hero-tagline">{app.tagline}</p>
              </div>
            </div>
            <p className="case-hero-summary">{app.summary}</p>

            {/* Problem & UX Solution Bento Pair */}
            <div className="case-problem-solution-grid">
              <div className="case-bento-note">
                <span className="case-note-label">Design Challenge</span>
                <p>{app.problemStatement}</p>
              </div>
              <div className="case-bento-note case-bento-note-accent">
                <span className="case-note-label">UX Architecture</span>
                <p>{app.uxSolution}</p>
              </div>
            </div>

            {/* Tech Stack Chips */}
            <div className="case-stack-wrap">
              {app.techStack.map((tech) => (
                <span key={tech} className="case-tech-chip">
                  {tech}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="case-hero-actions">
              <a
                href={app.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-case-study-btn"
              >
                <span>Open Live App</span>
                <ArrowUpRightIcon />
              </a>
              <a
                href={app.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-ghost-pill case-github-btn"
              >
                <GitHubIcon />
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>

          <div className="case-hero-right">
            <div className="case-device-stage">
              <MobileDeviceFrame app={app} caption={`${app.name} Home Screen`} />
              <div className="case-floating-stat case-floating-stat-top">
                <span className="case-stat-dot" />
                <div>
                  <span className="case-stat-kicker">Home Interface</span>
                  <span className="case-stat-val">
                    {app.homeScreenshotSrc ? "iPhone 16 Pro · Live UI" : "Ready for Screenshot"}
                  </span>
                </div>
              </div>
              <div className="case-floating-stat case-floating-stat-bottom">
                <span className="case-stat-kicker">{app.highlights[0].label}</span>
                <span className="case-stat-val">
                  {app.highlights[0].value} · {app.highlights[0].note}
                </span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Highlights Strip */}
        <section className="case-highlights-grid">
          {app.highlights.map((h) => (
            <div key={h.label} className="case-highlight-tile">
              <span className="case-highlight-value">{h.value}</span>
              <span className="case-highlight-label">{h.label}</span>
              <span className="case-highlight-note">{h.note}</span>
            </div>
          ))}
        </section>

        {/* UX Pillars Bento Grid */}
        <section className="case-section-block">
          <div className="case-block-header">
            <span className="case-eyebrow">UX Principles</span>
            <h2 className="case-section-heading">Interface & Experience Architecture</h2>
          </div>

          <div className="case-pillars-grid">
            {app.bentoPillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="case-pillar-card"
              >
                <span className="case-pillar-eyebrow">{pillar.eyebrow}</span>
                <h3 className="case-pillar-title">{pillar.title}</h3>
                <p className="case-pillar-detail">{pillar.detail}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Interactive Screen-by-Screen Explorer */}
        <section className="case-section-block">
          <div className="case-block-header">
            <span className="case-eyebrow">Interactive Screen Map</span>
            <h2 className="case-section-heading">Screen-by-Screen UI/UX Breakdown</h2>
          </div>

          <div className="case-screen-tabs" role="tablist" aria-label={`${app.name} screens`}>
            {app.screens.map((screen) => {
              const isActive = screen.id === activeScreen.id;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveScreenId(screen.id)}
                  className={`case-screen-tab ${isActive ? "active" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="case-screen-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="case-screen-tab-indicator"
                    />
                  )}
                  <span className="case-screen-tab-text">
                    <span className="case-screen-tab-num">{screen.number}</span>
                    {screen.name}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeScreen.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="case-screen-explorer-panel"
            >
              <div className="case-screen-info">
                <span className="case-route-badge">{activeScreen.routeFile}</span>
                <h3 className="case-screen-headline">{activeScreen.headline}</h3>
                <p className="case-screen-desc">{activeScreen.description}</p>

                <div className="case-interactions-box">
                  <span className="case-sub-label">Key Micro-Interactions</span>
                  <ul className="case-interactions-list">
                    {activeScreen.interactions.map((item) => (
                      <li key={item}>
                        <span className="case-check-badge">
                          <CheckIcon />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="case-components-wrap">
                  <span className="case-sub-label">Core Components</span>
                  <div className="case-stack-wrap">
                    {activeScreen.components.map((comp) => (
                      <span key={comp} className="case-component-chip">
                        &lt;{comp} /&gt;
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="case-screen-preview-col">
                <MobileDeviceFrame
                  app={app}
                  screenNumber={activeScreen.number}
                  caption={activeScreen.placeholderCaption}
                  compact
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Visual Design System: Color Palette & Typography */}
        <section className="case-section-block">
          <div className="case-block-header">
            <span className="case-eyebrow">Design System</span>
            <h2 className="case-section-heading">Color Tokens & Typography Hierarchy</h2>
          </div>

          <div className="case-design-system-grid">
            {/* Color Swatches */}
            <div className="case-tokens-card">
              <div className="case-tokens-header">
                <h3>Color Tokens</h3>
                <span className="case-tokens-hint">Click any swatch to copy hex</span>
              </div>

              <div className="case-swatch-grid">
                {app.colors.map((color) => {
                  const isCopied = copiedHex === color.hex;
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => handleCopyHex(color.hex)}
                      className="case-swatch-card"
                    >
                      <span
                        className="case-swatch-preview"
                        style={{ backgroundColor: color.hex }}
                      />
                      <div className="case-swatch-meta">
                        <div className="case-swatch-title-row">
                          <span className="case-swatch-name">{color.name}</span>
                          <span className="case-swatch-hex">
                            {isCopied ? "Copied!" : color.hex}
                          </span>
                        </div>
                        <span className="case-swatch-usage">{color.usage}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typography Hierarchy */}
            <div className="case-tokens-card">
              <div className="case-tokens-header">
                <h3>Typography System</h3>
                <span className="case-tokens-hint">Cross-platform scale</span>
              </div>

              <div className="case-type-list">
                {app.typography.map((spec) => (
                  <div key={spec.role} className="case-type-row">
                    <div className="case-type-top">
                      <span className="case-type-role">{spec.role}</span>
                      <span className="case-type-weight">{spec.weight}</span>
                    </div>
                    <div className="case-type-sample">{spec.family}</div>
                    <p className="case-type-usage">{spec.usage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* End-to-End User Flow */}
        <section className="case-section-block">
          <div className="case-block-header">
            <span className="case-eyebrow">User Journey</span>
            <h2 className="case-section-heading">End-to-End Experience Flow</h2>
          </div>

          <div className="case-flow-grid">
            {app.userFlow.map((node) => (
              <div key={node.step} className="case-flow-card">
                <span className="case-flow-step">{node.step}</span>
                <h3 className="case-flow-title">{node.title}</h3>
                <p className="case-flow-detail">{node.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* User Reviews & UI Feedback */}
        <section className="case-section-block">
          <div className="case-block-header">
            <span className="case-eyebrow">User Reviews</span>
            <h2 className="case-section-heading">What People Say About the UI</h2>
          </div>

          <div className="case-reviews-grid">
            {app.reviews.map((review) => (
              <blockquote key={review.author} className="case-review-card">
                <div className="case-review-top">
                  <span className="case-review-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                  <span className="case-review-focus">{review.focus}</span>
                </div>
                <p className="case-review-quote">&ldquo;{review.quote}&rdquo;</p>
                <footer className="case-review-meta">
                  <span className="case-review-author">{review.author}</span>
                  <span className="case-review-role">{review.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Next Mobile Case Study Banner */}
        <section className="case-next-wrap">
          <Link href={`/mobile-apps/${nextApp.slug}`} className="case-next-card">
            <div className="case-next-brand">
              <img
                src={nextApp.logoSrc}
                alt={`${nextApp.name} app icon`}
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
                className="mobile-app-logo"
              />
              <div>
                <span className="case-eyebrow">Next Mobile Case Study</span>
                <h3 className="case-next-title">
                  {nextApp.name} — {nextApp.tagline}
                </h3>
              </div>
            </div>
            <span className="case-next-btn">
              <span>Explore {nextApp.name}</span>
              <ArrowRightIcon />
            </span>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
