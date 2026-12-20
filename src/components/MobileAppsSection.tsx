"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import MobileAppCard from "./MobileAppCard";
import { mobileApps } from "@/data/mobileApps";

const ArrowRightIcon = () => (
  <svg
    width="15"
    height="15"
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

export default function MobileAppsSection() {
  return (
    <motion.section
      id="mobile-apps"
      initial={{ y: 32, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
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

        <Link
          href="/mobile-apps"
          className="glass-pill"
          style={{
            textDecoration: "none",
            color: "var(--text-white)",
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            fontSize: "0.92rem",
            padding: "0.5rem 1.15rem",
            whiteSpace: "nowrap",
          }}
        >
          View All
          <span style={{ color: "var(--accent-primary)", display: "inline-flex" }}>
            <ArrowRightIcon />
          </span>
        </Link>
      </div>

      <div className="mobile-bento-grid">
        {mobileApps.map((app, idx) => (
          <MobileAppCard key={app.slug} app={app} index={idx} />
        ))}
      </div>
    </motion.section>
  );
}
