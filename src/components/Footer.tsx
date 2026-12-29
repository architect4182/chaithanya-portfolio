"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function Footer() {
  const spotRef = useRef<HTMLElement>(null);
  const litRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spot = spotRef.current;
    const lit = litRef.current;
    if (!spot || !lit) return;

    const setCoords = (x: string, y: string) => {
      spot.style.setProperty("--x", x);
      spot.style.setProperty("--y", y);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const r = lit.getBoundingClientRect();
      setCoords(`${e.clientX - r.left}px`, `${e.clientY - r.top}px`);
    };

    spot.addEventListener("pointermove", handlePointerMove, { passive: true });

    let rafId = 0;
    let observer: IntersectionObserver | null = null;
    let isVisible = false;

    const isTouchNoHover = window.matchMedia(
      "(hover: none) and (prefers-reduced-motion: no-preference)"
    ).matches;
    const isPerfLite = document.documentElement.classList.contains("perf-lite");

    if (isTouchNoHover && !isPerfLite) {
      const sweep = (t: number) => {
        if (!isVisible) {
          rafId = 0;
          return;
        }
        setCoords(`${50 + 45 * Math.sin(t / 1400)}%`, "50%");
        rafId = window.requestAnimationFrame(sweep);
      };

      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !rafId) {
            rafId = window.requestAnimationFrame(sweep);
          } else if (!isVisible && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(spot);
    }

    return () => {
      spot.removeEventListener("pointermove", handlePointerMove);
      if (observer) observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <footer ref={spotRef} className="site-footer spot">
      <div className="bar">
        <span>Full stack Java developer, Bengaluru</span>
        <nav aria-label="Footer navigation">
          <Link href="/projects">Projects</Link>
          <Link href="/#contact">Contact</Link>
          <a
            href="https://www.linkedin.com/in/pchaithanyareddy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </div>

      <div className="stack">
        <div className="dim">Chaithanya</div>
        <div ref={litRef} className="lit" aria-hidden="true">
          Chaithanya
        </div>
      </div>

      <div className="bar spot-bottom-bar">
        &copy; {new Date().getFullYear()} Chaithanya Reddy Pedhagali. All rights
        reserved.
      </div>
    </footer>
  );
}
