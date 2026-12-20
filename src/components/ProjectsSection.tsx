"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ProjectVideo from "./ProjectVideo";
import { displayedProjects } from "@/data/projects";

const ArrowUpRightIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.75rem", gap: "1rem", flexWrap: "wrap" }}>
        <div>
          <span style={{ color: "var(--accent-primary)", fontWeight: 600, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>
            Featured Work
          </span>
          <h2 className="section-title" style={{ marginBottom: 0, marginTop: "0.5rem" }}>
            From Pixels to Platforms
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
                  <h3 style={{ color: "var(--text-white)", fontSize: "clamp(1.1rem, 2.2vw, 1.4rem)", fontWeight: 700, marginTop: 0, marginBottom: 0, letterSpacing: "-0.02em" }}>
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
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
