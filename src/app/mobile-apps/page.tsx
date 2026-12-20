"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingDock from "@/components/FloatingDock";
import MobileAppCard from "@/components/MobileAppCard";
import { motion } from "framer-motion";
import { mobileApps } from "@/data/mobileApps";

export default function MobileAppsPage() {
  return (
    <>
      <FloatingDock />
      <div className="projects-nav-container">
        <Navbar />
      </div>

      <motion.section
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="section-container"
        style={{ minHeight: "65vh", paddingTop: "1.5rem" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "2.25rem",
            flexWrap: "wrap",
            gap: "2rem",
          }}
        >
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
              Archive
            </span>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.8rem)",
                fontWeight: 700,
                marginTop: "0.4rem",
                marginBottom: "0.85rem",
                letterSpacing: "-0.03em",
                background: "linear-gradient(180deg, #ffffff 40%, #ffa8b8 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Mobile Apps
            </h1>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "clamp(0.98rem, 2.2vw, 1.1rem)",
                maxWidth: "540px",
                lineHeight: "1.6",
              }}
            >
              From Pocket to Platform — Cross-platform iOS, Android, and Web applications built with
              Expo, React Native, and modern mobile design systems.
            </p>
          </div>
        </div>

        <div className="mobile-bento-grid">
          {mobileApps.map((app, index) => (
            <MobileAppCard key={app.slug} app={app} index={index} />
          ))}
        </div>
      </motion.section>
      <Footer />
    </>
  );
}
