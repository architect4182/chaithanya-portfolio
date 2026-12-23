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

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");
  const pageRef = useRef<HTMLElement>(null);
  const sceneRefs = useRef<(HTMLAnchorElement | null)[]>([]);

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
      const vh = window.innerHeight;

      sceneRefs.current.forEach((sceneEl) => {
        if (!sceneEl) return;
        const r = sceneEl.getBoundingClientRect();
        if (r.top < vh / 2 && r.bottom > vh / 2) {
          bg = sceneEl.dataset.c || "#000";
        }
        if (!calm) {
          const giant = sceneEl.firstElementChild as HTMLElement | null;
          if (giant) {
            giant.style.transform = `translateX(${(r.top - vh) * 0.35}px)`;
          }
        }
      });

      page.style.setProperty("--bg", bg);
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

  const handleScenePointerMove = (
    e: React.PointerEvent<HTMLAnchorElement>
  ) => {
    if (
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const win = e.currentTarget.querySelector(".win") as HTMLElement | null;
    if (!win) return;
    const rx = (0.5 - e.clientY / window.innerHeight) * 10;
    const ry = (e.clientX / window.innerWidth - 0.5) * 14;
    win.style.transform = `rotateY(${ry}deg) rotateX(${rx}deg)`;
  };

  const handleScenePointerLeave = (
    e: React.PointerEvent<HTMLAnchorElement>
  ) => {
    const win = e.currentTarget.querySelector(".win") as HTMLElement | null;
    if (win) win.style.transform = "";
  };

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
            const sceneColor =
              SCENE_COLORS[(globalIndex >= 0 ? globalIndex : idx) % SCENE_COLORS.length];

            return (
              <a
                key={project.title}
                ref={(el) => {
                  sceneRefs.current[idx] = el;
                }}
                className="scene"
                href={project.link || project.github}
                target="_blank"
                rel="noopener noreferrer"
                data-c={sceneColor}
                onPointerMove={handleScenePointerMove}
                onPointerLeave={handleScenePointerLeave}
              >
                <span className="giant" aria-hidden="true">
                  {project.title} {project.title}
                </span>

                <span className="win">
                  <span className="dots" />
                  <span className="win-stage">
                    <img src={project.image} alt={`${project.title} preview`} />
                    {project.video && (
                      <ProjectVideo
                        src={project.video}
                        poster={project.image}
                        style={{ borderRadius: 0, objectPosition: "top" }}
                      />
                    )}
                  </span>
                </span>

                <span className="name">
                  <b>{project.title}</b>
                  <span>{project.filterCategories[0] || project.category}</span>
                  <em>View project</em>
                </span>
              </a>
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
