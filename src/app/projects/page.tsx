"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingDock from "@/components/FloatingDock";
import ProjectVideo from "@/components/ProjectVideo";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { allProjects } from "@/data/projects";

const ArrowUpRightIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.filterCategories.includes(filter));

  const filters = ["All", "RealTime", "Data Analytics", "UI/UX", "Motion Design", "Products", "API Keys"];

  return (
    <>
      <FloatingDock />
      <div className="projects-nav-container">
        <Navbar />
      </div>

      <motion.section
        initial={{ y: 36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="section-container"
        style={{ minHeight: "60vh", paddingTop: "1.5rem" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <span style={{ color: "var(--accent-primary)", fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>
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
                WebkitTextFillColor: "transparent",
              }}
            >
              Projects
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: "clamp(0.98rem, 2.2vw, 1.1rem)", maxWidth: "480px", lineHeight: "1.6" }}>
              Building products that combine engineering, design and analytics.
            </p>
          </div>
        </div>

        <div style={{ height: "1px", background: "rgba(255, 255, 255, 0.08)", marginBottom: "1.75rem", width: "100%" }} />

        <div className="filter-nav glass-filter-bar">
          {filters.map((f) => {
            const isActive = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`filter-btn ${isActive ? "active" : ""}`}
                style={{ position: "relative" }}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-glass"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="filter-pill-indicator"
                  />
                )}
                <span style={{ position: "relative", zIndex: 2 }}>{f}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="projects-grid-3"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                className="project-wrapper"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  transform: "translateZ(0)",
                }}
              >
                <div
                  className="project-card"
                  style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    transform: "translateZ(0)",
                    contain: "paint",
                  }}
                >
                  <div
                    className="project-media-bg"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      backgroundImage: `url(${project.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      zIndex: 0,
                    }}
                  />

                  {project.video && (
                    <ProjectVideo src={project.video} poster={project.image} />
                  )}

                  <div className="project-links">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="glass-action-btn glass-action-primary">
                      <span>Live Demo</span>
                      <ArrowUpRightIcon />
                    </a>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="glass-action-btn">
                      <GitHubIcon />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                <div className="project-title-row">
                  <div className="project-info">
                    <h3 style={{ color: "var(--text-white)", fontSize: "clamp(1.08rem, 2.2vw, 1.35rem)", fontWeight: 700, marginTop: 0, marginBottom: 0, letterSpacing: "-0.02em" }}>
                      {project.title}
                    </h3>
                  </div>

                  <div className="project-touch-actions">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-icon-circle"
                      aria-label={`${project.title} GitHub`}
                      title="GitHub"
                    >
                      <GitHubIcon />
                    </a>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-icon-circle glass-icon-circle-live"
                      aria-label={`${project.title} Live Demo`}
                      title="Live Demo"
                    >
                      <ArrowUpRightIcon />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.section>
      <Footer />
    </>
  );
}
