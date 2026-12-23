"use client";

import Navbar from "./Navbar";

const HERO_PILLARS = [
  "Analysis & workflows",
  "Backend & APIs",
  "Data & performance",
  "Product interfaces",
];

export default function HeroSection() {
  return (
    <div className="hero-wrapper">
      <div className="hero-content-layer">
        <Navbar />

        <section className="hero-b-card" aria-label="Introduction">
          <div className="hero-b-center">
            <h1>Turning business requirements into technology solutions.</h1>
            <p className="hero-b-lead">Technology Engineer at NTT DATA</p>
            <a className="hero-b-cta" href="#projects">
              Explore my work
            </a>
          </div>

          <ul className="hero-b-list">
            {HERO_PILLARS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
