"use client";

import Link from "next/link";
import ProjectVideo from "./ProjectVideo";
import { displayedProjects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section className="web" id="projects">
      <header>
        <h2>
          From pixels to <span>platforms</span>
        </h2>
        <Link href="/projects">View all projects</Link>
      </header>

      {displayedProjects.map((project, idx) => (
        <article
          key={project.title}
          className={idx % 2 === 0 ? "light" : "dark"}
        >
          <div>
            <h3>{project.title}</h3>
            <p>{project.category}</p>
            <a
              href={project.link || project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              View project
            </a>
          </div>

          <div className="web-media">
            <img src={project.image} alt={project.title} />
            {project.video && (
              <ProjectVideo
                src={project.video}
                poster={project.image}
                style={{ borderRadius: "18px" }}
              />
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
