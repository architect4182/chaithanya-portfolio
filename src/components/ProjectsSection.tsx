"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ProjectVideo from "./ProjectVideo";
import { displayedProjects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <motion.section
      id="projects"
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="section-container"
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", gap: "1rem", flexWrap: "wrap" }}>
        <div>
          <span style={{ color: "var(--accent-primary)", fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>
            Featured Work
          </span>
          <h2 className="section-title" style={{ marginBottom: 0, marginTop: "0.5rem" }}>
            Selected Projects
          </h2>
        </div>
        <Link
          href="/projects"
          className="glass-pill"
          style={{
            textDecoration: "none",
            color: "var(--text-white)",
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.95rem",
            padding: "0.55rem 1.25rem",
            whiteSpace: "nowrap",
          }}
        >
          View All <span style={{ color: "var(--accent-primary)" }}>→</span>
        </Link>
      </div>

      <div className="projects-grid">
        <AnimatePresence>
          {displayedProjects.map((project) => (
            <motion.div
              key={project.title}
              className="project-wrapper"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: "flex",
                flexDirection: "column",
                transform: "translateZ(0)",
              }}
            >
              <div
                className="project-card"
                style={{
                  textDecoration: "none",
                  position: "relative",
                  zIndex: 1,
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
                  <h3 style={{ color: "var(--text-white)", fontSize: "clamp(1.15rem, 2.2vw, 1.4rem)", fontWeight: 700, marginTop: 0, marginBottom: 0, letterSpacing: "-0.02em" }}>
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
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
