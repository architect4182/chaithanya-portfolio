"use client";

import { useRef } from "react";

const PROFILE_LINKS = [
  { label: "GitHub", href: "https://github.com/architect4182" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/pchaithanyareddy/" },
  { label: "Behance", href: "https://www.behance.net/chaithanyapedhagali" },
  { label: "Resume", href: "/resume.pdf" },
] as const;

export default function ContactSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const email = "chaithanya.pr41@gmail.com";

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <section className="contact" id="contact" aria-label="Contact">
      <div className="card" ref={cardRef} onPointerMove={handlePointerMove}>
        <div className="top">
          <div>
            <h2>
              Let&rsquo;s build something <span>effortless.</span>
            </h2>
            <p>{email}</p>
          </div>

          <a
            className="badge"
            href={`mailto:${email}`}
            aria-label="Email Chaithanya"
          >
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <path
                id="contact-badge-ring"
                fill="none"
                d="M100 20a80 80 0 1 1-.1 0"
              />
              <text>
                <textPath href="#contact-badge-ring" textLength="495">
                  SAY HELLO &bull; EMAIL ME &bull; SAY HELLO &bull; EMAIL ME &bull;{" "}
                </textPath>
              </text>
            </svg>
            <b aria-hidden="true">&#8599;</b>
          </a>
        </div>

        <nav aria-label="Profiles">
          {PROFILE_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.label} <span aria-hidden="true">&#8599;</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
