"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { AppScreenSpec } from "@/data/mobileApps";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyAllScreensProps {
  appName: string;
  screens: AppScreenSpec[];
}

interface CardTarget {
  x: number;
  y: number;
  width: number;
}

function computeTargets(
  count: number,
  stageW: number,
  stageH: number
): CardTarget[] {
  const safeW = Math.max(stageW, 320);
  const safeH = Math.max(stageH, 520);
  const centerBiasY = Math.round(safeH * 0.055);
  const isDense = count > 5;

  // Desktop & wide laptops fit up to 9 screens in one sweeping staggered row
  if (!isDense || safeW >= 1180) {
    const horizontalPad = isDense ? 88 : 120;
    const gap = isDense ? Math.min(20, Math.max(12, safeW * 0.012)) : 24;
    const maxCardW = isDense ? 136 : 228;
    const minCardW = isDense ? 96 : 124;
    const rawW = (safeW - horizontalPad - gap * (count - 1)) / count;
    const cardW = Math.max(minCardW, Math.min(maxCardW, rawW));
    const stepX = cardW + gap;
    const mid = (count - 1) / 2;
    const staggerY = isDense ? 20 : 26;

    return Array.from({ length: count }, (_, i) => ({
      x: (i - mid) * stepX,
      y: centerBiasY + (i % 2 === 1 ? staggerY : -staggerY * 0.55),
      width: cardW,
    }));
  }

  // Tablets / mid viewports with >5 screens settle into a crisp 5 + remainder staggered grid
  const topCount = Math.ceil(count / 2);
  const bottomCount = count - topCount;
  const gapX = Math.min(22, Math.max(12, safeW * 0.018));
  const rawW = (safeW - 96 - gapX * (topCount - 1)) / topCount;
  const cardW = Math.max(88, Math.min(132, rawW));
  const stepX = cardW + gapX;
  const rowOffsetY = Math.min(136, Math.max(106, safeH * 0.175));

  return Array.from({ length: count }, (_, i) => {
    const isTop = i < topCount;
    const rowLen = isTop ? topCount : bottomCount;
    const indexInRow = isTop ? i : i - topCount;
    const mid = (rowLen - 1) / 2;
    return {
      x: (indexInRow - mid) * stepX,
      y:
        centerBiasY +
        (isTop ? -rowOffsetY : rowOffsetY) +
        (indexInRow % 2 === 1 ? 12 : -6),
      width: cardW,
    };
  });
}

export default function CaseStudyAllScreens({
  appName,
  screens,
}: CaseStudyAllScreensProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const figureRefs = useRef<(HTMLElement | null)[]>([]);
  const refreshTimerRef = useRef<number | null>(null);

  const scheduleRefresh = () => {
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      refreshTimerRef.current = null;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 60);
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const figures = figureRefs.current.filter((el): el is HTMLElement =>
      Boolean(el)
    );
    if (!section || !pin || figures.length < 2) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 701px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
      () => {
        section.classList.add("is-anim");

        const count = figures.length;
        const mid = (count - 1) / 2;
        const maxHalf = Math.max(mid, 1);
        const captions = figures
          .map((fig) => fig.querySelector<HTMLElement>(".cs-all-caption"))
          .filter((el): el is HTMLElement => Boolean(el));

        const getViewportW = () =>
          Math.min(pin.clientWidth, document.documentElement.clientWidth);

        let targets = computeTargets(count, getViewportW(), pin.clientHeight);
        const applyWidths = () => {
          targets = computeTargets(count, getViewportW(), pin.clientHeight);
          figures.forEach((fig, i) => {
            fig.style.width = `${targets[i].width}px`;
          });
        };
        applyWidths();

        const onRefreshInit = () => {
          applyWidths();
        };
        ScrollTrigger.addEventListener("refreshInit", onRefreshInit);

        // Initial centered fanned deck pose
        gsap.set(figures, {
          xPercent: -50,
          yPercent: -50,
          x: (i: number) => (i - mid) * (count > 5 ? 11 : 16),
          y: (i: number) =>
            (pin.clientHeight * 0.05) + Math.abs(i - mid) * 5,
          rotation: (i: number) => (i - mid) * (count > 5 ? 3.2 : 4.5),
          scale: (i: number) => 0.94 - Math.abs(i - mid) * 0.025,
          zIndex: (i: number) => count - Math.abs(Math.round(i - mid)),
          opacity: (i: number) => (Math.abs(i - mid) < 0.6 ? 1 : 0.9),
          transformOrigin: "50% 50%",
        });

        gsap.set(captions, {
          opacity: 0,
          y: 10,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 2.1)}`,
            pin,
            pinSpacing: true,
            refreshPriority: -1,
            scrub: 0.75,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // 1. Burst outward into a lifted curved arc
        tl.to(
          figures,
          {
            x: (i: number) => targets[i].x * 0.72,
            y: (i: number) => {
              const norm = (i - mid) / maxHalf;
              return targets[i].y - Math.cos(norm * 1.15) * 48;
            },
            rotation: (i: number) => (i - mid) * -2.2,
            scale: 1.03,
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
          },
          0
        )
          // 2. Settle evenly into the staggered showcase row
          .to(
            figures,
            {
              x: (i: number) => targets[i].x,
              y: (i: number) => targets[i].y,
              rotation: 0,
              scale: 1,
              duration: 0.45,
              ease: "power3.inOut",
            },
            0.42
          )
          // 3. Reveal captions as cards land
          .to(
            captions,
            {
              opacity: 1,
              y: 0,
              duration: 0.25,
              stagger: 0.018,
              ease: "power2.out",
            },
            0.62
          )
          // Subtle quiet hold so settled screens remain readable before unpinning
          .to({}, { duration: 0.14 });

        // Ensure higher-up ScrollTrigger pins (e.g. CravePromoReel) are evaluated first
        ScrollTrigger.sort();
        ScrollTrigger.refresh();

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
          if (refreshTimerRef.current !== null) {
            window.clearTimeout(refreshTimerRef.current);
            refreshTimerRef.current = null;
          }
          section.classList.remove("is-anim");
          figures.forEach((fig) => {
            fig.style.width = "";
          });
          gsap.set([...figures, ...captions], { clearProps: "all" });
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, [screens.length]);

  if (screens.length < 2) return null;

  return (
    <section
      ref={sectionRef}
      className={`cs-all-screens${screens.length > 5 ? " is-dense" : ""}`}
      aria-labelledby="all-screens-heading"
    >
      <div ref={pinRef} className="cs-all-pin">
        <h2 id="all-screens-heading">All screens</h2>
        <div className="cs-all-row">
          {screens.map((screen, index) => (
            <figure
              key={screen.id}
              ref={(el) => {
                figureRefs.current[index] = el;
              }}
              className="cs-all-figure"
            >
              <img
                src={screen.screenshotSrc}
                alt={`${appName} — ${screen.name}`}
                className="cs-all-img"
                loading="eager"
                onLoad={scheduleRefresh}
              />
              <figcaption className="cs-all-caption">{screen.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
