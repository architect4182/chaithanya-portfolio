"use client";

import React, { useState } from "react";
import Link from "next/link";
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
  const [activeScreenId, setActiveScreenId] = useState(app.screens[0].id);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeScreen =
    app.screens.find((s) => s.id === activeScreenId) ?? app.screens[0];
  const isHomeTab = activeScreen.id === app.screens[0].id;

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

        <h2>Screen by screen</h2>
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
                onClick={() => setActiveScreenId(screen.id)}
              >
                {screen.name}
              </button>
            );
          })}
        </div>

        <div className="card scr">
          <div>
            <p className="mono">{activeScreen.routeFile}</p>
            <h3>{activeScreen.headline}</h3>
            <p>{activeScreen.description}</p>
            <ul>
              {activeScreen.interactions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mono">{activeScreen.components.join(", ")}</p>
          </div>
          {isHomeTab && app.homeScreenshotSrc ? (
            <img
              className="ph"
              src={app.homeScreenshotSrc}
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
