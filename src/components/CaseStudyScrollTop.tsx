"use client";

import { useEffect, useState } from "react";
import type Lenis from "lenis";

export default function CaseStudyScrollTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(window.scrollY > 360);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  const handleScrollTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = (window as Window & { __portfolioLenis?: Lenis })
      .__portfolioLenis;

    if (lenis && !reduced) {
      lenis.scrollTo(0, { duration: 1.05 });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      className={`cs-scroll-top${isVisible ? " is-visible" : ""}`}
      onClick={handleScrollTop}
      aria-label="Scroll to top"
      title="Back to top"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 19V5M5 12l7-7 7 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
