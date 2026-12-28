"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Navbar from "./Navbar";
import FloatingDock from "./FloatingDock";
import Footer from "./Footer";
import MobileDeviceFrame from "./MobileDeviceFrame";
import CravePromoReel from "./CravePromoReel";
import type { MobileAppProject } from "@/data/mobileApps";

interface MobileAppDetailViewProps {
  app: MobileAppProject;
  nextApp: MobileAppProject;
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
  const [activeSection, setActiveSection] = useState<string>("All");
  const [activeScreenId, setActiveScreenId] = useState(app.screens[0].id);
  const [screenDirection, setScreenDirection] = useState<1 | -1>(1);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const sections = Array.from(
    new Set(app.screens.map((s) => s.section).filter((s): s is string => Boolean(s)))
  );
  const hasSectionFilters = sections.length > 1;

  const filteredScreens =
    activeSection === "All"
      ? app.screens
      : app.screens.filter((s) => s.section === activeSection);

  const activeScreen =
    filteredScreens.find((s) => s.id === activeScreenId) ??
    filteredScreens[0] ??
    app.screens[0];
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

  const handleSelectSection = (section: string) => {
    setActiveSection(section);
    const matches =
      section === "All"
        ? app.screens
        : app.screens.filter((s) => s.section === section);
    if (matches.length > 0 && !matches.some((s) => s.id === activeScreenId)) {
      const prevIdx = app.screens.findIndex((s) => s.id === activeScreenId);
      const nextIdx = app.screens.findIndex((s) => s.id === matches[0].id);
      setScreenDirection(nextIdx >= prevIdx ? 1 : -1);
      setActiveScreenId(matches[0].id);
    }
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
          <span>Case study {app.index}</span>
        </nav>

        <header className="cs-hero v">
          <div>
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
          {app.homeScreenshotSrc ? (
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

        <div className="g g2">
          <div className="card big">
            <h2>The challenge</h2>
            <p>{app.problemStatement}</p>
          </div>
          <div className="card big v">
            <h2>The answer</h2>
            <p>{app.uxSolution}</p>
          </div>
        </div>

        <p className="chips">
          {app.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </p>

        <h2>Interface and experience</h2>
        <div className="ex">
          {app.bentoPillars.map((pillar) => (
            <article key={pillar.title} tabIndex={0}>
              <h3>{pillar.title}</h3>
              <p>{pillar.detail}</p>
            </article>
          ))}
        </div>

        <h2 id="screen-by-screen">Screen by screen</h2>
        {hasSectionFilters && (
          <div className="tabs cs-section-filters" role="group" aria-label="Filter screens by flow section">
            <button
              type="button"
              aria-pressed={activeSection === "All"}
              onClick={() => handleSelectSection("All")}
            >
              All ({app.screens.length})
            </button>
            {sections.map((section) => {
              const count = app.screens.filter((s) => s.section === section).length;
              return (
                <button
                  key={section}
                  type="button"
                  aria-pressed={activeSection === section}
                  onClick={() => handleSelectSection(section)}
                >
                  {section} ({count})
                </button>
              );
            })}
          </div>
        )}

        <div className="tabs" role="tablist" aria-label={`${app.name} screens`}>
          {filteredScreens.map((screen) => {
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

        {app.slug === "crave" ? <CravePromoReel /> : null}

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

        <h2>
          {app.slug === "kyro"
            ? "From open to audit"
            : "From craving to doorstep"}
        </h2>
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

        {capturedScreens.length > 1 && (
          <section className="cs-all-screens" aria-labelledby="all-screens-heading">
            <h2 id="all-screens-heading">All screens</h2>
            <div className="card cs-all-screens-box">
              <div className="cs-screens-grid">
                {capturedScreens.map((screen) => (
                  <figure key={screen.id} className="cs-screen-item">
                    <img
                      src={screen.screenshotSrc}
                      alt={`${app.name} — ${screen.name}`}
                      className="cs-screen-shot"
                      loading="lazy"
                    />
                    <figcaption>{screen.name}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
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
