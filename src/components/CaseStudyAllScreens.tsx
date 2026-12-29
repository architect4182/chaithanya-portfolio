"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IPhone18ProMaxFrame from "./IPhone18ProMaxFrame";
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
  const boundsRef = useRef<{ pinW: number; startX: number; endX: number }>({
    pinW: 0,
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
    const figures = figureRefs.current
      .slice(0, screens.length)
      .filter(Boolean) as HTMLElement[];

    if (!section || !pinEl || !track || figures.length === 0) return;

    const computeBounds = () => {
      const pinW = pinEl.clientWidth || document.documentElement.clientWidth;
      const first = figures[0];
      const last = figures[figures.length - 1];
      const startX = pinW / 2 - (first.offsetLeft + first.offsetWidth / 2);
      const endX = pinW / 2 - (last.offsetLeft + last.offsetWidth / 2);
      boundsRef.current = { pinW, startX, endX };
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
        motion: "(min-height: 580px) and (prefers-reduced-motion: no-preference)",
        reduced: "(max-height: 579px), (prefers-reduced-motion: reduce)",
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
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          pin: false,
          scrub: true,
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

        let trackFrame = 0;
        const syncTrack = () => {
          cancelAnimationFrame(trackFrame);
          trackFrame = requestAnimationFrame(() => {
            computeBounds();
            applyProgress(scrollTriggerRef.current?.progress ?? 0);
          });
        };

        const ro = new ResizeObserver(syncTrack);
        ro.observe(track);

        const onResize = () => {
          syncTrack();
          ScrollTrigger.refresh();
        };

        window.addEventListener("resize", onResize, { passive: true });
        ScrollTrigger.sort();
        ScrollTrigger.refresh();

        return () => {
          cancelAnimationFrame(trackFrame);
          ro.disconnect();
          window.removeEventListener("resize", onResize);
          scrollTriggerRef.current = null;
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, [screens.length]);

  const handleImageLoad = () => {
    const pinEl = pinRef.current;
    const track = trackRef.current;
    const figures = figureRefs.current
      .slice(0, screens.length)
      .filter(Boolean) as HTMLElement[];

    if (!pinEl || !track || figures.length === 0) return;

    const pinW = pinEl.clientWidth || document.documentElement.clientWidth;
    const first = figures[0];
    const last = figures[figures.length - 1];
    const startX = pinW / 2 - (first.offsetLeft + first.offsetWidth / 2);
    const endX = pinW / 2 - (last.offsetLeft + last.offsetWidth / 2);
    boundsRef.current = { pinW, startX, endX };

    const progress = scrollTriggerRef.current?.progress ?? 0;
    const x = startX + (endX - startX) * progress;
    gsap.set(track, { x });
  };

  const jumpToScreen = (targetIndex: number) => {
    const clampedIndex = Math.max(0, Math.min(screens.length - 1, targetIndex));
    const st = scrollTriggerRef.current;
    const pinEl = pinRef.current;
    const targetFig = figureRefs.current[clampedIndex];

    if (st && pinEl && targetFig) {
      const pinW = pinEl.clientWidth || document.documentElement.clientWidth;
      const { startX, endX } = boundsRef.current;
      const targetX = pinW / 2 - (targetFig.offsetLeft + targetFig.offsetWidth / 2);
      const span = endX - startX;
      const targetProgress =
        Math.abs(span) > 1 ? Math.min(1, Math.max(0, (targetX - startX) / span)) : 0;
      const targetScrollY = st.start + targetProgress * (st.end - st.start);
      const lenis = (
        window as Window & {
          __portfolioLenis?: { scrollTo: (target: number, opts?: { duration?: number }) => void };
        }
      ).__portfolioLenis;
      if (lenis) {
        lenis.scrollTo(targetScrollY, { duration: 0.9 });
      } else {
        window.scrollTo({ top: targetScrollY, behavior: "smooth" });
      }
      return;
    }

    setActiveIndex(clampedIndex);
    targetFig?.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
  };

  const scrollSpanSv = Math.max(180, (screens.length - 1) * 40);

  return (
    <section
      ref={sectionRef}
      className={`cs-all-screens is-${slug}${isAnimated ? " is-anim" : ""}`}
      style={{ "--cs-all-scroll": `${scrollSpanSv}svh` } as CSSProperties}
      aria-labelledby="all-screens-heading"
    >
      <div ref={pinRef} className="cs-all-pin">
        <div className="cs-all-header">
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
        </div>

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
                <IPhone18ProMaxFrame
                  src={screen.screenshotSrc!}
                  alt={`${appName} — ${screen.name}`}
                  className="iphone-18-pm-all"
                  imgClassName="cs-all-img"
                  loading="eager"
                  onLoad={handleImageLoad}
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
