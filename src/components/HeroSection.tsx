"use client";

import Navbar from "./Navbar";

const HERO_PILLARS = [
  {
    title: "Analysis and workflows",
    description: "Turning business requirements into buildable flows.",
  },
  {
    title: "Backend and APIs",
    description: "REST services and microservices in Spring Boot.",
  },
  {
    title: "Data and performance",
    description: "Oracle, PostgreSQL and Hibernate.",
  },
  {
    title: "Product interfaces",
    description: "Angular screens people use to get work done.",
  },
] as const;

export default function HeroSection() {
  return (
    <div className="hero-wrapper">
      <section className="hero-b-card" aria-label="Introduction">
        <Navbar variant="light" />

        <div className="hero-b-center">
          <h1>
            Turning business requirements into{" "}
            <span>technology solutions.</span>
          </h1>
          <p className="hero-b-lead">
            Technology Engineer at NTT DATA, working on a policy and claims
            portal with Java, Spring Boot and Angular.
          </p>
          <div className="hero-b-actions">
            <a className="hero-b-cta" href="#mobile-apps">
              Explore my work
            </a>
            <a
              className="hero-b-cta-secondary"
              href="https://www.linkedin.com/in/pchaithanyareddy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              View LinkedIn
            </a>
          </div>
        </div>

        <ul className="hero-b-list">
          {HERO_PILLARS.map((item) => (
            <li key={item.title}>
              <b>{item.title}</b>
              <span>{item.description}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
