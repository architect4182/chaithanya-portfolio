"use client";

import { useState } from "react";

interface CapabilityItem {
  title: string;
  description: string;
  tags: string[];
}

const CAPABILITIES: CapabilityItem[] = [
  {
    title: "Full stack",
    description: "End-to-end applications, from database to screen.",
    tags: ["Java", "Spring Boot", "React", "Next.js", "TypeScript"],
  },
  {
    title: "APIs & microservices",
    description: "Secure, scalable services.",
    tags: ["REST", "SOAP", "Spring Security", "JWT", "RBAC"],
  },
  {
    title: "Data analytics",
    description: "Dashboards and pipelines that explain the business.",
    tags: ["Power BI", "SQL", "Python"],
  },
  {
    title: "Database tuning",
    description: "Faster data retrieval through query and index work.",
    tags: ["Oracle", "SQL Server", "Indexing"],
  },
  {
    title: "App development",
    description: "Modular, fast-loading applications.",
    tags: ["Angular", "React", "Lazy loading"],
  },
  {
    title: "UI/UX design",
    description: "Prototypes, accessible design systems and motion.",
    tags: ["Figma", "Framer"],
  },
];

const TECH_MARQUEE =
  Array.from(new Set(CAPABILITIES.flatMap((c) => c.tags))).join(" / ") + " /";

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="do" id="services" aria-label="What I do">
      <h2>
        What <span>I do</span>
      </h2>

      <div className="panels">
        {CAPABILITIES.map((item, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <button
              key={item.title}
              type="button"
              aria-expanded={isOpen}
              onClick={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onPointerEnter={() => setActiveIndex(idx)}
            >
              <span className="side">{item.title}</span>
              <span className="body">
                <b>{item.title}</b>
                <span>{item.description}</span>
                {item.tags.map((tag) => (
                  <i key={tag}>{tag}</i>
                ))}
              </span>
            </button>
          );
        })}
      </div>

      <div className="strip" aria-hidden="true">
        <p>{TECH_MARQUEE}</p>
        <p>{TECH_MARQUEE}</p>
      </div>
    </section>
  );
}
