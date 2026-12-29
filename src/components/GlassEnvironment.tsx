"use client";

import { useEffect, useRef } from "react";

export default function GlassEnvironment() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.documentElement.classList.contains("perf-lite")) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    let frameId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      latestX = e.clientX - 280;
      latestY = e.clientY - 280;

      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.transform = `translate3d(${latestX}px, ${latestY}px, 0)`;
          spotlightRef.current.style.opacity = "1";
        }
        frameId = null;
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="ambient-canvas" aria-hidden="true">
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
      <div ref={spotlightRef} className="ambient-spotlight" />
    </div>
  );
}
