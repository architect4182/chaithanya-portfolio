"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingDock from "@/components/FloatingDock";
import ProjectVideo from "@/components/ProjectVideo";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { allProjects } from "@/data/projects";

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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5rem", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <span style={{ color: "var(--accent-primary)", fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>
              Archive
            </span>
            <h1
              style={{
                fontSize: "clamp(2.8rem, 6vw, 4.8rem)",
                fontWeight: 700,
                marginTop: "0.4rem",
                marginBottom: "1rem",
                letterSpacing: "-0.03em",
                background: "linear-gradient(180deg, #ffffff 40%, #ffa8b8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Projects
            </h1>
            <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", maxWidth: "480px", lineHeight: "1.6" }}>
              Building products that combine engineering, design and analytics.
            </p>
          </div>
        </div>

        <div style={{ height: "1px", background: "rgba(255, 255, 255, 0.08)", marginBottom: "2rem", width: "100%" }} />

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
                  <div className="project-links desktop-links-only">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="glass-action-btn glass-action-primary">
                      Live Demo ↗
                    </a>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="glass-action-btn">
                      GitHub
                    </a>
                  </div>
                </div>

                <div className="project-footer">
                  <div className="project-info">
                    <h3 style={{ color: "var(--text-white)", fontSize: "clamp(1.1rem, 2.2vw, 1.35rem)", fontWeight: 700, marginTop: 0, marginBottom: 0, letterSpacing: "-0.02em" }}>
                      {project.title}
                    </h3>
                  </div>

                  <div className="project-links-mobile">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="glass-action-btn glass-action-primary">
                      Live Demo ↗
                    </a>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="glass-action-btn">
                      GitHub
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
