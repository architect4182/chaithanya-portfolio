"use client";

import { useEffect, useRef, useState } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingDock from "@/components/FloatingDock";
import ProjectVideo from "@/components/ProjectVideo";
import { allProjects } from "@/data/projects";

const FILTERS = [
  "All",
  "RealTime",
  "Data Analytics",
  "UI/UX",
  "Motion Design",
  "Products",
  "API Keys",
] as const;

const SCENE_COLORS = [
  "#27272a",
  "#234d12",
  "#123a66",
  "#35266b",
  "#57431d",
  "#70300f",
];

const SCENE_COLORS_LIGHT = [
  "#e4e4e7",
  "#d7efd0",
  "#d6e7fc",
  "#e5ddfc",
  "#f4e6c3",
  "#f8dcd0",
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");
  const pageRef = useRef<HTMLElement>(null);
  const sceneRefs = useRef<(HTMLElement | null)[]>([]);

  const filteredProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.filterCategories.includes(filter));

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const updateScenes = () => {
      rafId = 0;
      let bg = "#000";
      let bgLight = "#ffffff";
      const vh = window.innerHeight;

      sceneRefs.current.forEach((sceneEl) => {
        if (!sceneEl) return;
        const r = sceneEl.getBoundingClientRect();
        if (r.top < vh / 2 && r.bottom > vh / 2) {
          bg = sceneEl.dataset.c || "#000";
          bgLight = sceneEl.dataset.cl || "#ffffff";
        }
        if (!calm) {
          const giant = sceneEl.firstElementChild as HTMLElement | null;
          if (giant) {
            giant.style.transform = `translateX(${(r.top - vh) * 0.35}px)`;
          }
        }
      });

      page.style.setProperty("--bg", bg);
      page.style.setProperty("--bg-light", bgLight);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScenes);
      }
    };

    updateScenes();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [filteredProjects]);

  return (
    <>
      <FloatingDock />
      <div className="projects-nav-container">
        <Navbar />
      </div>

      <main className="all" ref={pageRef}>
        <h1>
          Web <i>experiences</i>
        </h1>

        <div className="bar" role="toolbar" aria-label="Filter web projects">
          {FILTERS.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={filter === tag}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div id="list">
          {filteredProjects.map((project, idx) => {
            const globalIndex = allProjects.indexOf(project);
            const colorIdx =
              (globalIndex >= 0 ? globalIndex : idx) % SCENE_COLORS.length;
            const sceneColor = SCENE_COLORS[colorIdx];
            const lightSceneColor = SCENE_COLORS_LIGHT[colorIdx];

            return (
              <article
                key={project.title}
                ref={(el) => {
                  sceneRefs.current[idx] = el;
                }}
                className="scene"
                data-c={sceneColor}
                data-cl={lightSceneColor}
              >
                <span className="giant" aria-hidden="true">
                  {project.title} {project.title}
                </span>

                <div className="win">
                  <span className="dots" />
                  <div className="win-stage">
                    <img src={project.image} alt={`${project.title} preview`} />
                    {project.video && (
                      <ProjectVideo
                        src={project.video}
                        poster={project.image}
                        style={{ borderRadius: 0, objectPosition: "top" }}
                      />
                    )}
                  </div>
                </div>

                <div className="name">
                  <b>{project.title}</b>
                  <div className="scene-actions">
                    <a
                      className="scene-btn-primary"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View project
                    </a>
                    <a
                      className="scene-btn-secondary"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <p className="all-none">No projects in this category yet.</p>
        )}
      </main>

      <Footer />
    </>
  );
}
