"use client";

import { useEffect, useState } from "react";

export default function LaunchCurtain() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setDone(true), reduced ? 700 : 2400);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div
      id="launch"
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.animationName === "launch-out") setDone(true);
      }}
    >
      <svg viewBox="0 0 800 600" preserveAspectRatio="none" fill="#fff">
        <path d="M0 0H800V560Q700 600 600 560T400 560T200 560T0 560Z" />
      </svg>
      <b>PORTFOLIO</b>
    </div>
  );
}
