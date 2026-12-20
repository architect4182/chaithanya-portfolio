"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import MobileDeviceFrame from "./MobileDeviceFrame";
import { mobileApps } from "@/data/mobileApps";

const ArrowRightIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

export default function MobileAppsSection() {
  return (
    <motion.section
      id="mobile-apps"
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="section-container"
      style={{ transform: "translateZ(0)" }}
    >
      <div className="mobile-section-header">
        <div>
          <span
            style={{
              color: "var(--accent-primary)",
              fontWeight: 600,
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Featured Work
          </span>
          <h2 className="section-title" style={{ marginBottom: "0.65rem", marginTop: "0.5rem" }}>
            From Pocket to Platform
          </h2>
          <p className="mobile-section-subtitle">
            Cross-platform iOS, Android, and Web experiences crafted with Expo, React Native,
            Reanimated, and modular design systems—tap into each app for its complete UI/UX breakdown.
          </p>
        </div>
      </div>

      <div className="mobile-bento-grid">
        {mobileApps.map((app, idx) => (
          <motion.article
            key={app.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mobile-showcase-card"
            style={
              {
                "--app-accent": app.accentHex,
                "--app-glow": app.accentGlowRgba,
              } as React.CSSProperties
            }
          >
            <div className="mobile-showcase-content">
              <div className="mobile-showcase-top-row">
                <span className="mobile-showcase-index">{app.index}</span>
                <div className="mobile-platform-pills">
                  {app.platforms.map((platform) => (
                    <span key={platform} className="mobile-mini-pill">
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mobile-brand-lockup">
                <img
                  src={app.logoSrc}
                  alt={`${app.name} app icon`}
                  width={52}
                  height={52}
                  loading="eager"
                  decoding="async"
                  className="mobile-app-logo"
                />
                <div className="mobile-showcase-heading">
                  <h3 className="mobile-showcase-title">{app.name}</h3>
                  <p className="mobile-showcase-tagline">{app.tagline}</p>
                </div>
              </div>

              <p className="mobile-showcase-desc">{app.summary}</p>

              {app.reviews[0] && (
                <blockquote className="mobile-review-snippet">
                  <p>&ldquo;{app.reviews[0].quote}&rdquo;</p>
                  <footer>
                    <span className="mobile-review-author">{app.reviews[0].author}</span>
                    <span className="mobile-review-role"> · {app.reviews[0].role}</span>
                  </footer>
                </blockquote>
              )}

              {/* Compact Spec Metrics */}
              <div className="mobile-metrics-strip">
                {app.highlights.slice(0, 3).map((item) => (
                  <div key={item.label} className="mobile-metric-cell">
                    <span className="mobile-metric-value">{item.value}</span>
                    <span className="mobile-metric-label">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Swatch Tokens Preview */}
              <div className="mobile-swatch-bar">
                <span className="mobile-swatch-label">Palette</span>
                <div className="mobile-swatch-dots">
                  {app.colors.slice(0, 5).map((color) => (
                    <span
                      key={color.hex}
                      className="mobile-swatch-dot"
                      style={{ backgroundColor: color.hex }}
                      title={`${color.name} (${color.hex})`}
                    />
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mobile-card-actions">
                <Link href={`/mobile-apps/${app.slug}`} className="mobile-case-study-btn">
                  <span>Full UI/UX Details</span>
                  <ArrowRightIcon />
                </Link>

                <div className="mobile-secondary-actions">
                  <a
                    href={app.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-ghost-pill"
                    aria-label={`${app.name} Live Web Preview`}
                  >
                    <span>Live App</span>
                    <ArrowUpRightIcon />
                  </a>
                  <a
                    href={app.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-ghost-pill"
                    aria-label={`${app.name} GitHub Repository`}
                  >
                    <GitHubIcon />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            <Link
              href={`/mobile-apps/${app.slug}`}
              className="mobile-showcase-device-link"
              aria-label={`Inspect ${app.name} UI/UX details`}
            >
              <MobileDeviceFrame app={app} compact />
            </Link>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}
