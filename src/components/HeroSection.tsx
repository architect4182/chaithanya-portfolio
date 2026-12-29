"use client";

import { Fragment, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Navbar from "./Navbar";

const HERO_LINES = [
  "Turning business requirements",
  "into technology solutions.",
] as const;

const HERO_PILLARS = [
  {
    title: "Analysis and workflows",
    description: "Mapping processes into buildable flows.",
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
  const cardRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions ?? {};
        const items = stepRefs.current.filter(Boolean) as HTMLLIElement[];

        if (reduced) {
          items.forEach((el) => el.classList.remove("on"));
          if (fillRef.current) gsap.set(fillRef.current, { scaleX: 0, opacity: 0 });
          return;
        }

        const root = document.documentElement;
        const waitingForCurtain =
          root.classList.contains("launch-pending") &&
          !root.classList.contains("launch-reveal");
        const startDelay = waitingForCurtain ? 1.54 : 0.08;

        const q = gsap.utils.selector(card);
        const words = q("h1 .w");
        const intro = q(".hero-b-lead, .hero-b-actions");

        const introTl = gsap.timeline({
          delay: startDelay,
          defaults: { ease: "power4.out" },
        });

        introTl
          .from(words, {
            yPercent: 120,
            duration: 1,
            stagger: 0.08,
            clearProps: "transform",
          })
          .from(
            [...intro, ...items],
            {
              y: 30,
              autoAlpha: 0,
              duration: 0.6,
              stagger: 0.08,
              clearProps: "transform,opacity,visibility",
            },
            "-=0.6"
          );

        const fillEl = fillRef.current;
        if (fillEl && items.length > 1) {
          const loopTl = gsap.timeline({
            repeat: 1,
            delay: startDelay + 1.15,
            onComplete: () => {
              gsap.to(fillEl, { opacity: 0, duration: 0.45, ease: "power2.out" });
              items.forEach((item) => item.classList.remove("on"));
            },
          });

          items.forEach((_, idx) => {
            loopTl
              .to(fillEl, {
                scaleX: idx / (items.length - 1),
                duration: idx ? 0.9 : 0.01,
                ease: "power1.inOut",
              })
              .call(() => {
                items.forEach((item, j) => item.classList.toggle("on", j <= idx));
              })
              .to({}, { duration: 0.5 });
          });
        }
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div className="hero-wrapper">
      <section ref={cardRef} className="hero-b-card" aria-label="Introduction">
        <Navbar variant="light" />

        <div className="hero-b-center">
          <h1>
            {HERO_LINES.map((line, lineIdx) => (
              <span key={line} className="hero-b-line">
                {line.split(" ").map((word, wordIdx, arr) => (
                  <Fragment key={`${lineIdx}-${wordIdx}-${word}`}>
                    <span className="hero-word-mask">
                      <span className="w">{word}</span>
                    </span>
                    {wordIdx < arr.length - 1 ? " " : ""}
                  </Fragment>
                ))}
              </span>
            ))}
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

        <ul className="hero-b-flow">
          <span ref={fillRef} className="hero-b-flow-fill" aria-hidden="true" />
          {HERO_PILLARS.map((item, idx) => (
            <li
              key={item.title}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
            >
              <span className="hero-b-dot" aria-hidden="true" />
              <b>{item.title}</b>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
