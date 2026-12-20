"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function GlassEnvironment() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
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
    <>
      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: "0%",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, rgba(255, 255, 255, 0.3), #ff2d46, rgba(255, 255, 255, 0.85))",
          zIndex: 2000,
          pointerEvents: "none",
          willChange: "transform",
        }}
      />

      {/* Pre-baked GPU-composited Ambient Backdrop (zero heavy full-screen CSS blur repaints) */}
      <div className="ambient-canvas" aria-hidden="true">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
        <div ref={spotlightRef} className="ambient-spotlight" />
      </div>
    </>
  );
}
