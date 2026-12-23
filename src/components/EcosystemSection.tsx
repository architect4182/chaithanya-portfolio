"use client";

import { useRef } from "react";
import { AiFillOpenAI } from "react-icons/ai";

const FigmaIcon = () => (
  <svg viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
    <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
    <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
    <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
    <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
  </svg>
);

const GrokIcon = () => (
  <svg viewBox="0 0 34 33" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M13.2371 21.0407L24.3186 12.8506C24.8619 12.4491 25.6384 12.6057 25.8973 13.2294C27.2597 16.5185 26.651 20.4712 23.9403 23.1851C21.2297 25.8989 17.4581 26.4941 14.0108 25.1386L10.2449 26.8843C15.6463 30.5806 22.2053 29.6665 26.304 25.5601C29.5551 22.3051 30.562 17.8683 29.6205 13.8673L29.629 13.8758C28.2637 7.99809 29.9647 5.64871 33.449 0.844576C33.5314 0.730667 33.6139 0.616757 33.6964 0.5L29.1113 5.09055V5.07631L13.2343 21.0436"
      fill="currentColor"
    />
    <path
      d="M10.9503 23.0313C7.07343 19.3235 7.74185 13.5853 11.0498 10.2763C13.4959 7.82722 17.5036 6.82767 21.0021 8.2971L24.7595 6.55998C24.0826 6.07017 23.215 5.54334 22.2195 5.17313C17.7198 3.31926 12.3326 4.24192 8.67479 7.90126C5.15635 11.4239 4.0499 16.8403 5.94992 21.4622C7.36924 24.9165 5.04257 27.3598 2.69884 29.826C1.86829 30.7002 1.0349 31.5745 0.36364 32.5L10.9474 23.0341"
      fill="currentColor"
    />
  </svg>
);

interface EcoTool {
  name: string;
  color: string;
  bg?: string;
  slug?: string;
  slugColor?: string;
  domain?: string;
  icon?: React.ReactNode;
}

const TOOLS: EcoTool[] = [
  {
    name: "ChatGPT",
    color: "235 240 248",
    bg: "linear-gradient(160deg, rgba(255, 255, 255, 0.96), rgba(195, 205, 218, 0.82))",
    icon: <AiFillOpenAI color="#000000" />,
  },
  { name: "Claude", color: "225 120 80", slug: "claude", slugColor: "white" },
  { name: "Google Gemini", color: "80 140 255", domain: "gemini.google.com" },
  { name: "Copilot", color: "120 135 175", slug: "githubcopilot", slugColor: "white" },
  { name: "Grok", color: "130 130 130", icon: <GrokIcon /> },
  { name: "Codex", color: "30 160 110", icon: <AiFillOpenAI color="#FFFFFF" /> },
  { name: "Antigravity", color: "90 105 245", domain: "antigravity.google" },
  { name: "Stitch", color: "70 165 255", domain: "stitch.withgoogle.com" },
  { name: "Figma", color: "165 85 245", icon: <FigmaIcon /> },
  { name: "Framer", color: "0 140 245", slug: "framer", slugColor: "white" },
];

export default function EcosystemSection() {
  const dockRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || window.innerWidth <= 640) return;
    const dock = dockRef.current;
    if (!dock) return;
    const base = dock.clientHeight - 24;
    if (base <= 0) return;

    let near: HTMLButtonElement | null = null;
    let best = Infinity;

    btnRefs.current.forEach((b) => {
      if (!b) return;
      const r = b.getBoundingClientRect();
      const d = Math.abs(e.clientX - r.left - r.width / 2);
      const size = base * (1 + 0.6 * Math.max(0, 1 - d / (base * 2.5)));
      b.style.width = `${size}px`;
      b.style.height = `${size}px`;
      if (d < best) {
        best = d;
        near = b;
      }
    });

    btnRefs.current.forEach((b) => {
      if (b) b.classList.toggle("on", b === near);
    });
  };

  const handleReset = () => {
    btnRefs.current.forEach((b) => {
      if (!b) return;
      b.style.width = "";
      b.style.height = "";
      b.classList.remove("on");
    });
  };

  return (
    <section className="eco" aria-label="AI and design ecosystem">
      <h2>AI and design ecosystem</h2>
      <nav
        ref={dockRef}
        className="eco-dock"
        aria-label="Tools I use"
        onPointerMove={handlePointerMove}
        onPointerLeave={handleReset}
      >
        {TOOLS.map((tool, index) => (
          <button
            key={tool.name}
            ref={(el) => {
              btnRefs.current[index] = el;
            }}
            type="button"
            className="eco-btn"
            aria-label={tool.name}
            style={
              {
                "--c": tool.color,
                "--i": index,
                ...(tool.bg ? { background: tool.bg } : {}),
              } as React.CSSProperties
            }
            onClick={(e) => e.currentTarget.classList.add("hop")}
            onAnimationEnd={(e) => {
              e.currentTarget.classList.remove("hop");
              e.currentTarget.classList.add("in");
            }}
          >
            {tool.slug ? (
              <img
                src={`https://cdn.simpleicons.org/${tool.slug}${tool.slugColor ? `/${tool.slugColor}` : ""}`}
                alt=""
                loading="lazy"
              />
            ) : tool.domain ? (
              <img
                src={`https://api.companyenrich.com/logo/${tool.domain}`}
                alt=""
                loading="lazy"
              />
            ) : (
              tool.icon
            )}
            <span className="eco-label">{tool.name}</span>
          </button>
        ))}
      </nav>
    </section>
  );
}
