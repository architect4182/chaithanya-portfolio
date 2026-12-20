"use client";

import React from "react";
import type { MobileAppProject } from "@/data/mobileApps";

interface MobileDeviceFrameProps {
  app: MobileAppProject;
  caption?: string;
  screenNumber?: string;
  compact?: boolean;
}

export default function MobileDeviceFrame({
  app,
  caption,
  screenNumber,
  compact = false,
}: MobileDeviceFrameProps) {
  const isKyro = app.slug === "kyro";
  const displayCaption = caption ?? `${app.name} Home Screen`;
  const showingScreenshot = Boolean(
    app.homeScreenshotSrc && (!screenNumber || screenNumber === "01"),
  );

  return (
    <div
      className={`mobile-device-shell ${compact ? "mobile-device-shell-compact" : ""}`}
      style={
        {
          "--app-accent": app.accentHex,
          "--app-accent-secondary": app.accentSecondaryHex,
          "--app-glow": app.accentGlowRgba,
        } as React.CSSProperties
      }
    >
      <div className="mobile-device-glow" aria-hidden="true" />
      <div className="mobile-device-bezel">
        {!showingScreenshot && (
          <>
            {/* Dynamic Island (placeholder/wireframe mode only) */}
            <div className="mobile-device-island" aria-hidden="true">
              <span className="mobile-device-camera" />
            </div>

            {/* Status Bar (placeholder/wireframe mode only) */}
            <div className="mobile-device-statusbar" aria-hidden="true">
              <span>9:41</span>
              <div className="mobile-device-status-dots">
                <span />
                <span />
              </div>
            </div>
          </>
        )}

        {/* Screen Canvas or Uploaded Screenshot */}
        {showingScreenshot && app.homeScreenshotSrc ? (
          <img
            src={app.homeScreenshotSrc}
            alt={`${app.name} home screen preview`}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="mobile-device-screenshot"
          />
        ) : (
          <div className="mobile-placeholder-screen">
            <div className="mobile-placeholder-grid" aria-hidden="true" />

            {/* Subtle App-Specific Wireframe Silhouette */}
            <div className="mobile-placeholder-wireframe" aria-hidden="true">
              <div className="mobile-wire-header">
                <span className="mobile-wire-pill" />
                <span className="mobile-wire-dot" />
              </div>

              {isKyro ? (
                <>
                  <div className="mobile-wire-card-hero">
                    <span className="mobile-wire-line-sm" />
                    <span className="mobile-wire-line-lg" />
                  </div>
                  <div className="mobile-wire-actions-row">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="mobile-wire-list">
                    <span />
                    <span />
                  </div>
                </>
              ) : (
                <>
                  <div className="mobile-wire-search" />
                  <div className="mobile-wire-chips">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="mobile-wire-card-food" />
                  <div className="mobile-wire-list">
                    <span />
                    <span />
                  </div>
                </>
              )}
            </div>

            {/* Center Placeholder Drop Callout */}
            <div className="mobile-placeholder-badge-wrap">
              <div className="mobile-placeholder-icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
              <span className="mobile-placeholder-tag">
                {screenNumber ? `Screen ${screenNumber}` : "Home Screen Placeholder"}
              </span>
              <p className="mobile-placeholder-title">{displayCaption}</p>
              <span className="mobile-placeholder-hint">{app.placeholderHint}</span>
            </div>

            {/* Bottom Floating Tab Dock Silhouette */}
            <div className="mobile-wire-tabbar" aria-hidden="true">
              <span className="active" />
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
