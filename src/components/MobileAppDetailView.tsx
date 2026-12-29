"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Navbar from "./Navbar";
import FloatingDock from "./FloatingDock";
import Footer from "./Footer";
import MobileDeviceFrame from "./MobileDeviceFrame";
import CravePromoReel from "./CravePromoReel";
import CaseStudyAllScreens from "./CaseStudyAllScreens";
import CraveHero3DStage from "./CraveHero3DStage";
import MobileFlowDiagram from "./MobileFlowDiagram";
import type { MobileAppProject } from "@/data/mobileApps";

interface MobileAppDetailViewProps {
  app: MobileAppProject;
  nextApp: MobileAppProject;
}

function CompetitorBadgeIcon({
  kind,
}: {
  kind: "bank" | "tracker" | "marketplace" | "storefront";
}) {
  if (kind === "bank") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M3 10h18M5 10v8M10 10v8M14 10v8M19 10v8M2 20h20M12 3L3 8h18L12 3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "tracker") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 18V6M4 18h16M8 14l3-4 4 2 4-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "marketplace") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M6 8h12l1.2 11a1.5 1.5 0 0 1-1.5 1.6H6.3A1.5 1.5 0 0 1 4.8 19L6 8zm3-1a3 3 0 0 1 6 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 10l1.4-5h13.2L20 10M5 10v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9M9 20v-5h6v5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getContrastInk(hex: string): "#111111" | "#ffffff" {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#ffffff";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return lum > 155 ? "#111111" : "#ffffff";
}

function getTypeStyleAndSpecimen(
  slug: MobileAppProject["slug"],
  family: string,
  index: number
): { sample: string; fontFamily: string; fontWeight: number } {
  if (slug === "kyro") {
    if (family.includes("Mulish")) {
      return {
        sample: "₹84,250.00",
        fontFamily: "var(--font-mulish), sans-serif",
        fontWeight: 700,
      };
    }
    if (family.includes("Instrument")) {
      return {
        sample: "Freeze card",
        fontFamily: "var(--font-instrument-sans), sans-serif",
        fontWeight: 400,
      };
    }
    return {
      sample: "•••• 09/29",
      fontFamily: "var(--font-source-code-pro), monospace",
      fontWeight: 500,
    };
  }

  if (index === 0) {
    return {
      sample: "Crave Fresh",
      fontFamily: "var(--primary-font), system-ui, sans-serif",
      fontWeight: 700,
    };
  }
  if (index === 1) {
    return {
      sample: "14 min away",
      fontFamily: "ui-rounded, var(--primary-font), system-ui, sans-serif",
      fontWeight: 600,
    };
  }
  return {
    sample: "₹420.00",
    fontFamily: "var(--font-source-code-pro), ui-monospace, monospace",
    fontWeight: 500,
  };
}

export default function MobileAppDetailView({
  app,
  nextApp,
}: MobileAppDetailViewProps) {
  const [activeScreenId, setActiveScreenId] = useState(app.screens[0].id);
  const [screenDirection, setScreenDirection] = useState<1 | -1>(1);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeScreen =
    app.screens.find((s) => s.id === activeScreenId) ?? app.screens[0];
  const isHomeTab = activeScreen.id === app.screens[0].id;
  const activeScreenshotSrc =
    activeScreen.screenshotSrc ?? (isHomeTab ? app.homeScreenshotSrc : undefined);

  const capturedScreens = app.screens.filter((s) => Boolean(s.screenshotSrc));

  const handleSelectScreen = (nextId: string) => {
    if (nextId === activeScreenId) return;
    const prevIdx = app.screens.findIndex((s) => s.id === activeScreenId);
    const nextIdx = app.screens.findIndex((s) => s.id === nextId);
    setScreenDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveScreenId(nextId);
  };

  const platformsLine =
    app.platforms.length > 1
      ? `${app.platforms.slice(0, -1).join(", ")} and ${app.platforms[app.platforms.length - 1]}`
      : app.platforms[0] ?? "";

  const handleCopyHex = (hex: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(hex)
        .then(() => setCopiedHex(hex))
        .catch(() => setCopiedHex(hex));
    } else {
      setCopiedHex(hex);
    }
    setTimeout(() => {
      setCopiedHex((curr) => (curr === hex ? null : curr));
    }, 1800);
  };

  return (
    <div
      className={`case-study-root cs ${app.slug === "crave" ? "cs-crave" : ""}`}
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

      <main className="cs-main">
        <nav className="cs-nav" aria-label="Case study breadcrumb">
          <Link href="/mobile-apps">← Back</Link>
          <span>Case study</span>
        </nav>

        <header className={`cs-hero v${app.slug === "crave" ? " cs-hero-3d" : ""}`}>
          <div className="cs-hero-copy">
            <h1>{app.name}</h1>
            <h3>{app.tagline}</h3>
            <p>{app.summary}</p>
            <p className="m">{platformsLine}</p>
            <p className="cs-cta-row">
              <a
                className="btn"
                href={app.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open live app
              </a>{" "}
              <a href={app.repoUrl} target="_blank" rel="noopener noreferrer">
                GitHub repository
              </a>
            </p>
          </div>
          {app.slug === "crave" && capturedScreens.length > 0 ? (
            <CraveHero3DStage appName={app.name} screens={capturedScreens} />
          ) : app.homeScreenshotSrc ? (
            <img
              className="ph"
              src={app.homeScreenshotSrc}
              alt={`${app.name} home screen`}
            />
          ) : (
            <MobileDeviceFrame app={app} caption={`${app.name} Home Screen`} />
          )}
        </header>

        <div className="g g4">
          {app.highlights.map((h) => (
            <div key={h.label} className="card">
              <b>{h.value}</b>
              {h.label}
              <p className="m">{h.note}</p>
            </div>
          ))}
        </div>

        <section className="cs-hmw" aria-label="Problem statement and How Might We framing">
          <p className="cs-hmw-context">{app.problemContext}</p>
          <blockquote className="cs-hmw-quote">
            &ldquo;{app.hmwQuestion}&rdquo;
          </blockquote>
        </section>

        <div className="g g2 cs-challenge-grid">
          <div className="card big">
            <h2>The challenge</h2>
            <p>{app.problemStatement}</p>
          </div>
          <div className="card big v">
            <h2>The answer</h2>
            <p>{app.uxSolution}</p>
          </div>
        </div>

        <h2 id="screen-by-screen">Screen by screen</h2>

        <div className="tabs" role="tablist" aria-label={`${app.name} screens`}>
          {app.screens.map((screen) => {
            const isActive = screen.id === activeScreen.id;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-pressed={isActive}
                aria-selected={isActive}
                onClick={() => handleSelectScreen(screen.id)}
              >
                {screen.number} · {screen.name}
              </button>
            );
          })}
        </div>

        <div className="card scr">
          <AnimatePresence mode="wait" custom={screenDirection}>
            <motion.div
              key={`${activeScreen.id}-copy`}
              className="cs-scr-copy"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: screenDirection * 22 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, x: -screenDirection * 18 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="mono">{activeScreen.routeFile}</p>
              <h3>{activeScreen.headline}</h3>
              <p>{activeScreen.description}</p>
              <ul>
                {activeScreen.interactions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mono">{activeScreen.components.join(", ")}</p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait" custom={screenDirection}>
            <motion.div
              key={`${activeScreen.id}-media`}
              className="cs-scr-media"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: screenDirection * 36, scale: 0.96 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, x: -screenDirection * 28, scale: 0.97 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {activeScreenshotSrc ? (
                <img
                  className="ph"
                  src={activeScreenshotSrc}
                  alt={`${activeScreen.name} screen`}
                />
              ) : (
                <div className="cs-frame-wrap">
                  <MobileDeviceFrame
                    app={app}
                    screenNumber={activeScreen.number}
                    caption={activeScreen.placeholderCaption}
                    compact
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <h2>
          {app.slug === "kyro"
            ? "From open to audit"
            : "From craving to doorstep"}
        </h2>
        <MobileFlowDiagram app={app} />

        {app.slug === "crave" && <CravePromoReel />}

        <h2>Interface and experience</h2>
        <div className="ex">
          {app.bentoPillars.map((pillar) => (
            <article key={pillar.title} tabIndex={0}>
              <h3>{pillar.title}</h3>
              <p>{pillar.detail}</p>
            </article>
          ))}
        </div>

        <section className="cs-swot-section" aria-labelledby="cs-swot-heading">
          <h2 id="cs-swot-heading">Research: Competitive &amp; SWOT analyses</h2>
          <div className="cs-swot-grid">
            {app.competitors.map((comp) => (
              <article key={comp.name} className="cs-swot-col">
                <div className="cs-swot-icon">
                  <CompetitorBadgeIcon kind={comp.iconKind} />
                </div>

                <div className="cs-swot-matrix">
                  <div className="cs-swot-cell">
                    <div className="cs-swot-cell-head">Strengths</div>
                    <ul>
                      {comp.strengths.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="cs-swot-cell">
                    <div className="cs-swot-cell-head">Opportunities</div>
                    <ul>
                      {comp.opportunities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="cs-swot-cell">
                    <div className="cs-swot-cell-head">Weaknesses</div>
                    <ul>
                      {comp.weaknesses.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="cs-swot-cell">
                    <div className="cs-swot-cell-head">Threats</div>
                    <ul>
                      {comp.threats.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <h3 className="cs-swot-name">{comp.name}</h3>
                <p className="cs-swot-summary">{comp.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cs-story" aria-labelledby="cs-story-heading">
          <h2 id="cs-story-heading">Project background</h2>
          <div className="cs-story-body">
            {app.backgroundParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        <h2>User journey</h2>
        <ol className="g g4">
          {app.userFlow.map((node) => (
            <li key={node.step}>
              <h3>{node.title}</h3>
              <p className="m">{node.detail}</p>
            </li>
          ))}
        </ol>

        <h2>What people say about the UI</h2>
        <div className="g g3">
          {app.reviews.map((review) => (
            <figure key={review.author} className="card">
              <div className="st" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption>
                <b>{review.author}</b>
                <span className="m">{review.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <h2>Built with</h2>
        <p className="chips">
          {app.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </p>

        <h2>Colour</h2>
        <p className="m" aria-live="polite">
          {copiedHex ? `Copied ${copiedHex}` : "Click a colour to copy its hex."}
        </p>
        <div className="g g3">
          {app.colors.map((color) => (
            <button
              key={color.hex}
              type="button"
              className="sw"
              onClick={() => handleCopyHex(color.hex)}
              style={{
                background: color.hex,
                color: getContrastInk(color.hex),
              }}
            >
              <strong>{color.name}</strong>
              <span>
                {color.hex}
                <br />
                {color.usage}
              </span>
            </button>
          ))}
        </div>

        <h2>Type</h2>
        {app.typography.map((spec, idx) => {
          const preview = getTypeStyleAndSpecimen(app.slug, spec.family, idx);
          return (
            <div key={spec.role} className="type">
              <div>
                <h3>{spec.family}</h3>
                <p>
                  {spec.role}, {spec.weight}
                </p>
                <p className="m">{spec.usage}</p>
              </div>
              <div
                style={{
                  fontFamily: preview.fontFamily,
                  fontWeight: preview.fontWeight,
                }}
              >
                {preview.sample}
              </div>
            </div>
          );
        })}

        {capturedScreens.length > 1 && (
          <CaseStudyAllScreens
            appName={app.name}
            slug={app.slug}
            screens={capturedScreens}
          />
        )}

        <Link href={`/mobile-apps/${nextApp.slug}`} className="next">
          <span>
            Next case study
            <strong>{nextApp.name}</strong>
            {nextApp.tagline}
          </span>
          <span>Explore {nextApp.name} →</span>
        </Link>
      </main>

      <Footer />
    </div>
  );
}
