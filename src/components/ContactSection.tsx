"use client";

import { useRef } from "react";

const PROFILE_LINKS = [
  { label: "GitHub", href: "https://github.com/architect4182" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/pchaithanyareddy/" },
  { label: "Behance", href: "https://www.behance.net/chaithanyapedhagali" },
  { label: "Resume", href: "/resume.pdf" },
] as const;

function ArrowUpRightSvg({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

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
            <svg
              className="badge-ring-svg"
              viewBox="0 0 200 200"
              aria-hidden="true"
            >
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
            <b aria-hidden="true">
              <ArrowUpRightSvg size={32} />
            </b>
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
              {item.label}{" "}
              <span aria-hidden="true">
                <ArrowUpRightSvg size={20} />
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
