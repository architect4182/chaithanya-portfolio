"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ColorToken } from "@/data/mobileApps";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyColorSectionProps {
  colors: ColorToken[];
  copiedHex: string | null;
  onCopyHex: (hex: string) => void;
}

function getContrastInk(hex: string): "#111111" | "#ffffff" {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#ffffff";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return lum > 155 ? "#111111" : "#ffffff";
}

export default function CaseStudyColorSection({
  colors,
  copiedHex,
  onCopyHex,
}: CaseStudyColorSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const getShift = () => {
        const overflow = track.scrollWidth - viewport.clientWidth;
        return overflow > 8 ? -overflow : 0;
      };

      const cards = gsap.utils.toArray<HTMLElement>(".cs-color-card", track);

      const revealTween = gsap.from(cards, {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 88%",
          once: true,
        },
      });

      const scrollTween = gsap.fromTo(
        track,
        { x: 0 },
        {
          x: getShift,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "bottom 18%",
            scrub: 0.75,
            invalidateOnRefresh: true,
            refreshPriority: -1,
          },
        }
      );

      let frame = 0;
      const onResize = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      };

      window.addEventListener("resize", onResize, { passive: true });
      ScrollTrigger.sort();

      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", onResize);
        revealTween.kill();
        scrollTween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [colors.length]);

  return (
    <section
      ref={sectionRef}
      className="cs-color-section"
      aria-labelledby="cs-colour-heading"
    >
      <div className="cs-color-head">
        <h2 id="cs-colour-heading">Colour</h2>
        <p className="m" aria-live="polite">
          {copiedHex ? `Copied ${copiedHex}` : "Click a colour to copy its hex."}
        </p>
      </div>

      <div ref={viewportRef} className="cs-color-viewport">
        <div ref={trackRef} className="cs-color-track">
          {colors.map((color) => {
            const ink = getContrastInk(color.hex);
            const isCopied = copiedHex === color.hex;
            return (
              <button
                key={color.hex}
                type="button"
                className={`sw cs-color-card${isCopied ? " is-copied" : ""}`}
                onClick={() => onCopyHex(color.hex)}
                style={{
                  background: color.hex,
                  color: ink,
                }}
              >
                <div className="cs-color-card-top">
                  <strong>{color.name}</strong>
                  <span className="cs-color-badge">
                    {isCopied ? "Copied" : "Copy"}
                  </span>
                </div>
                <div className="cs-color-meta">
                  <span className="cs-color-hex">{color.hex}</span>
                  <span className="cs-color-usage">{color.usage}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
