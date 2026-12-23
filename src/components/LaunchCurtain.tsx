"use client";

import { useEffect, useState } from "react";

export default function LaunchCurtain() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      const doneTimer = window.setTimeout(() => setDone(true), 650);
      return () => window.clearTimeout(doneTimer);
    }

    root.classList.add("launch-pending");

    const revealTimer = window.setTimeout(() => {
      root.classList.add("launch-reveal");
    }, 1520);

    const cleanupTimer = window.setTimeout(() => {
      root.classList.remove("launch-pending", "launch-reveal");
      setDone(true);
    }, 2450);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(cleanupTimer);
      root.classList.remove("launch-pending", "launch-reveal");
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="launch"
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.animationName === "launch-out") {
          setDone(true);
        }
      }}
    >
      <svg viewBox="0 0 800 600" preserveAspectRatio="none" fill="#fff">
        <path d="M0 0H800V560Q700 600 600 560T400 560T200 560T0 560Z" />
      </svg>
      <b>PORTFOLIO</b>
    </div>
  );
}
