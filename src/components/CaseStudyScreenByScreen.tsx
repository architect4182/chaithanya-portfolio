"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MobileDeviceFrame from "./MobileDeviceFrame";
import IPhone18ProMaxFrame from "./IPhone18ProMaxFrame";
import type { MobileAppProject } from "@/data/mobileApps";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudyScreenByScreenProps {
  app: MobileAppProject;
}

export default function CaseStudyScreenByScreen({
  app,
}: CaseStudyScreenByScreenProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isStickyMode, setIsStickyMode] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeIdxRef = useRef(0);

  const prefersReducedMotion = useReducedMotion();
  const screens = app.screens;

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card || screens.length <= 1) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop:
          "(min-width: 901px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)",
        mobile:
          "(max-width: 900px), (max-height: 679px), (prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop } = context.conditions ?? {};

        if (!desktop) {
          setIsStickyMode(false);
          scrollTriggerRef.current = null;
          card.style.setProperty(
            "--scr-progress",
            ((activeIdxRef.current + 1) / screens.length).toFixed(4)
          );
          return;
        }

        setIsStickyMode(true);

        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          pin: false,
          scrub: true,
          refreshPriority: 2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = Math.min(1, Math.max(0, self.progress));
            card.style.setProperty("--scr-progress", p.toFixed(4));
            const nextIdx = Math.min(
              screens.length - 1,
              Math.floor(p * screens.length)
            );
            if (nextIdx !== activeIdxRef.current) {
              setDirection(nextIdx >= activeIdxRef.current ? 1 : -1);
              activeIdxRef.current = nextIdx;
              setActiveIndex(nextIdx);
            }
          },
        });

        scrollTriggerRef.current = st;

        let frame = 0;
        const onResize = () => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
          });
        };

        window.addEventListener("resize", onResize, { passive: true });
        ScrollTrigger.sort();
        ScrollTrigger.refresh();

        return () => {
          cancelAnimationFrame(frame);
          window.removeEventListener("resize", onResize);
          scrollTriggerRef.current = null;
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, [screens.length]);

  useEffect(() => {
    const tabsEl = tabsRef.current;
    const btn = tabButtonRefs.current[activeIndex];
    if (!tabsEl || !btn) return;
    const targetLeft =
      btn.offsetLeft - tabsEl.clientWidth / 2 + btn.offsetWidth / 2;
    tabsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeIndex]);

  const handleSelectScreen = (index: number) => {
    const clamped = Math.max(0, Math.min(screens.length - 1, index));
    const st = scrollTriggerRef.current;

    if (st && isStickyMode) {
      const targetProgress = (clamped + 0.5) / screens.length;
      const targetScrollY = st.start + targetProgress * (st.end - st.start);
      const lenis = (
        window as Window & {
          __portfolioLenis?: {
            scrollTo: (target: number, opts?: { duration?: number }) => void;
          };
        }
      ).__portfolioLenis;

      if (lenis) {
        lenis.scrollTo(targetScrollY, { duration: 0.75 });
      } else {
        window.scrollTo({ top: targetScrollY, behavior: "smooth" });
      }
      return;
    }

    if (clamped !== activeIdxRef.current) {
      setDirection(clamped >= activeIdxRef.current ? 1 : -1);
      activeIdxRef.current = clamped;
      setActiveIndex(clamped);
    }
    if (cardRef.current) {
      cardRef.current.style.setProperty(
        "--scr-progress",
        ((clamped + 1) / screens.length).toFixed(4)
      );
    }
  };

  const activeScreen = screens[activeIndex] ?? screens[0];
  const isHomeTab = activeIndex === 0;
  const activeScreenshotSrc =
    activeScreen.screenshotSrc ?? (isHomeTab ? app.homeScreenshotSrc : undefined);
  const scrollSpanSv = Math.max(180, screens.length * 36);

  return (
    <section
      ref={sectionRef}
      className={`cs-scr-section${isStickyMode ? " is-sticky" : ""}`}
      style={{ "--cs-scr-scroll": `${scrollSpanSv}svh` } as CSSProperties}
      aria-labelledby="screen-by-screen"
    >
      <div className="cs-scr-sticky">
        <div className="cs-scr-head">
          <h2 id="screen-by-screen">Screen by screen</h2>
          <span className="cs-scr-counter" aria-live="polite">
            {activeScreen.number} / {String(screens.length).padStart(2, "0")}
          </span>
        </div>

        <div
          ref={tabsRef}
          className="tabs cs-scr-tabs"
          role="tablist"
          aria-label={`${app.name} screens`}
        >
          {screens.map((screen, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={screen.id}
                ref={(el) => {
                  tabButtonRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-pressed={isActive}
                aria-selected={isActive}
                onClick={() => handleSelectScreen(index)}
              >
                {screen.number} · {screen.name}
              </button>
            );
          })}
        </div>

        <div ref={cardRef} className="card scr cs-scr-managed">
          <div className="cs-scr-progress-track" aria-hidden="true">
            <span className="cs-scr-progress-fill" />
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${activeScreen.id}-copy`}
              className="cs-scr-copy"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: direction * 22 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, x: -direction * 18 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="mono">{activeScreen.routeFile}</p>
              <h3>{activeScreen.headline}</h3>
              <p>{activeScreen.description}</p>
              <ul>
                {activeScreen.interactions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mono">{activeScreen.components.join(", ")}</p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`${activeScreen.id}-media`}
              className="cs-scr-media"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: direction * 36, scale: 0.96 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, x: -direction * 28, scale: 0.97 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {activeScreenshotSrc ? (
                <IPhone18ProMaxFrame
                  src={activeScreenshotSrc}
                  alt={`${activeScreen.name} screen`}
                  className="iphone-18-pm-scr"
                  imgClassName="ph"
                />
              ) : (
                <div className="cs-frame-wrap">
                  <MobileDeviceFrame
                    app={app}
                    screenNumber={activeScreen.number}
                    caption={activeScreen.placeholderCaption}
                    compact
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
