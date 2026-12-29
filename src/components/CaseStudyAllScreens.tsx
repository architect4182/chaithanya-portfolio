"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { AppScreenSpec, MobileAppProject } from "@/data/mobileApps";

gsap.registerPlugin(ScrollTrigger);

interface StageTab {
  label: string;
  index: number;
}

interface CaseStudyAllScreensProps {
  appName: string;
  slug: MobileAppProject["slug"];
  screens: AppScreenSpec[];
}

const STAGE_TABS: Record<MobileAppProject["slug"], StageTab[]> = {
  crave: [
    { label: "Discover", index: 0 },
    { label: "Order", index: 3 },
    { label: "Follow", index: 6 },
  ],
  kyro: [
    { label: "Wallet", index: 0 },
    { label: "Cards", index: 1 },
    { label: "Ledger", index: 3 },
  ],
};

export default function CaseStudyAllScreens({
  appName,
  slug,
  screens,
}: CaseStudyAllScreensProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const figureRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const boundsRef = useRef<{ startX: number; endX: number }>({
    startX: 0,
    endX: 0,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimated, setIsAnimated] = useState(true);

  const stages = useMemo(() => {
    const configured = STAGE_TABS[slug] ?? [{ label: "All", index: 0 }];
    return configured.filter((tab) => tab.index < screens.length);
  }, [slug, screens.length]);

  const activeStageIndex = useMemo(() => {
    let matched = 0;
    for (const tab of stages) {
      if (tab.index <= activeIndex) {
        matched = tab.index;
      }
    }
    return matched;
  }, [stages, activeIndex]);

  useEffect(() => {
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    const track = trackRef.current;
    const figures = figureRefs.current.slice(0, screens.length).filter(Boolean) as HTMLElement[];

    if (!section || !pinEl || !track || figures.length === 0) return;

    const computeBounds = () => {
      const pinW = pinEl.clientWidth;
      const first = figures[0];
      const last = figures[figures.length - 1];
      const startX = pinW / 2 - (first.offsetLeft + first.offsetWidth / 2);
      const endX = pinW / 2 - (last.offsetLeft + last.offsetWidth / 2);
      boundsRef.current = { startX, endX };
      return { pinW, startX, endX };
    };

    const applyProgress = (progress: number) => {
      const clamped = Math.min(1, Math.max(0, progress));
      const { pinW, startX, endX } = boundsRef.current;
      const x = startX + (endX - startX) * clamped;
      gsap.set(track, { x });

      const viewportMid = pinW / 2;
      let nearest = 0;
      let minDist = Infinity;

      figures.forEach((fig, idx) => {
        const figCenter = fig.offsetLeft + fig.offsetWidth / 2 + x;
        const dist = Math.abs(figCenter - viewportMid);
        if (dist < minDist) {
          minDist = dist;
          nearest = idx;
        }
      });

      setActiveIndex((prev) => (prev === nearest ? prev : nearest));
    };

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions ?? {};

        if (reduced) {
          setIsAnimated(false);
          scrollTriggerRef.current = null;
          gsap.set(track, { clearProps: "transform" });
          return;
        }

        setIsAnimated(true);
        computeBounds();
        applyProgress(0);

        const st = ScrollTrigger.create({
          trigger: pinEl,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight * 1.8, (screens.length - 1) * window.innerHeight * 0.36)}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          refreshPriority: -1,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            computeBounds();
          },
          onRefresh: (self) => {
            computeBounds();
            applyProgress(self.progress);
          },
          onUpdate: (self) => {
            applyProgress(self.progress);
          },
        });

        scrollTriggerRef.current = st;

        let refreshFrame = 0;
        const onResize = () => {
          cancelAnimationFrame(refreshFrame);
          refreshFrame = requestAnimationFrame(() => {
            computeBounds();
            ScrollTrigger.refresh();
          });
        };

        window.addEventListener("resize", onResize, { passive: true });
        ScrollTrigger.sort();
        ScrollTrigger.refresh();

        return () => {
          cancelAnimationFrame(refreshFrame);
          window.removeEventListener("resize", onResize);
          scrollTriggerRef.current = null;
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, [screens.length]);

  const scheduleRefresh = () => {
    const pinEl = pinRef.current;
    const figures = figureRefs.current.slice(0, screens.length).filter(Boolean) as HTMLElement[];
    if (pinEl && figures.length > 0) {
      const pinW = pinEl.clientWidth;
      const first = figures[0];
      const last = figures[figures.length - 1];
      boundsRef.current = {
        startX: pinW / 2 - (first.offsetLeft + first.offsetWidth / 2),
        endX: pinW / 2 - (last.offsetLeft + last.offsetWidth / 2),
      };
    }
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  const jumpToScreen = (targetIndex: number) => {
    const clampedIndex = Math.max(0, Math.min(screens.length - 1, targetIndex));
    const st = scrollTriggerRef.current;
    const pinEl = pinRef.current;
    const targetFig = figureRefs.current[clampedIndex];

    if (st && pinEl && targetFig) {
      const pinW = pinEl.clientWidth;
      const { startX, endX } = boundsRef.current;
      const targetX = pinW / 2 - (targetFig.offsetLeft + targetFig.offsetWidth / 2);
      const span = endX - startX;
      const targetProgress = Math.abs(span) > 1 ? Math.min(1, Math.max(0, (targetX - startX) / span)) : 0;
      const targetScrollY = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
      return;
    }

    setActiveIndex(clampedIndex);
    targetFig?.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
  };

  return (
    <section
      ref={sectionRef}
      className={`cs-all-screens is-${slug}${isAnimated ? " is-anim" : ""}`}
      aria-labelledby="all-screens-heading"
    >
      <div ref={pinRef} className="cs-all-pin">
        <header className="cs-all-header">
          <h2 id="all-screens-heading">All screens</h2>
          {stages.length > 1 && (
            <nav className="cs-all-nav" aria-label="Journey stages">
              {stages.map((tab) => (
                <button
                  key={tab.label}
                  type="button"
                  aria-current={activeStageIndex === tab.index ? "true" : undefined}
                  onClick={() => jumpToScreen(tab.index)}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          )}
        </header>

        <div ref={trackRef} className="cs-all-track">
          {screens.map((screen, index) => {
            const isActive = index === activeIndex;
            return (
              <figure
                key={screen.id}
                ref={(el) => {
                  figureRefs.current[index] = el;
                }}
                className={`cs-all-figure${isActive ? " is-on" : ""}`}
                onClick={() => jumpToScreen(index)}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
