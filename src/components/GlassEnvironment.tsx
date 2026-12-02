"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function GlassEnvironment() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId: number | null = null;
    let latestX = 50;
    let latestY = 20;

    const handlePointerMove = (e: MouseEvent) => {
      latestX = (e.clientX / window.innerWidth) * 100;
      latestY = (e.clientY / window.innerHeight) * 100;

      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.setProperty("--mx", `${latestX}%`);
          spotlightRef.current.style.setProperty("--my", `${latestY}%`);
        }
        frameId = null;
      });
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handlePointerMove);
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
        }}
      />

      {/* Fixed Liquid Ambient Depth Backdrop */}
      <div className="ambient-canvas" aria-hidden="true">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
        <div ref={spotlightRef} className="ambient-spotlight" />
      </div>
    </>
  );
}
