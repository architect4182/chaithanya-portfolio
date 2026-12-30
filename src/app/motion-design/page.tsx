"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import FloatingDock from "@/components/FloatingDock";
import Footer from "@/components/Footer";
import { motionSamples } from "@/data/motionSamples";

const SCENE_COLORS = [
  "#123a66",
  "#35266b",
  "#234d12",
  "#57431d",
  "#70300f",
  "#27272a",
];

const SCENE_COLORS_LIGHT = [
  "#d6e7fc",
  "#e5ddfc",
  "#d7efd0",
  "#f4e6c3",
  "#f8dcd0",
  "#e4e4e7",
];

const ARC_CENTERS: ReadonlyArray<[number, number]> = [
  [90, 90],
  [1350, 610],
  [1300, 60],
  [150, 660],
];

const ARC_TOKENS = ["a", "b", "c", "d"] as const;
const DESIGN_LETTERS = ["D", "E", "S", "I", "G", "N"] as const;

export default function MotionDesignPage() {
  const pageRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const bgSvgRef = useRef<SVGSVGElement>(null);
  const outTextRef = useRef<SVGTextElement>(null);
  const solidRef = useRef<HTMLDivElement>(null);
  const arcRefs = useRef<(SVGCircleElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const arcs = useMemo(() => {
    const items: Array<{
      key: string;
      cx: number;
      cy: number;
      r: number;
      speed: number;
      token: (typeof ARC_TOKENS)[number];
      strokeWidth: number;
      dashArray: string;
    }> = [];

    ARC_CENTERS.forEach(([x, y], g) => {
      for (let i = 0; i < 5; i++) {
        const r = 60 + i * 48;
        const c = 2 * Math.PI * r;
        items.push({
          key: `${g}-${i}`,
          cx: x,
          cy: y,
          r,
          speed: (i % 2 ? -1 : 1) * (9 + i * 3 + g * 2),
          token: ARC_TOKENS[(g + i) % 4],
          strokeWidth: i % 2 ? 3 : 22,
          dashArray: `${c * (0.2 + i * 0.1)} ${c}`,
        });
      }
    });

    return items;
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    let rafId = 0;

    const updateBackground = () => {
      rafId = 0;
      let bg = "#000";
      let bgLight = "#ffffff";
      const vh = window.innerHeight;

      cardRefs.current.forEach((cardEl) => {
        if (!cardEl) return;
        const r = cardEl.getBoundingClientRect();
        if (r.top < vh * 0.75 && r.bottom > vh * 0.2) {
          bg = cardEl.dataset.c || "#000";
          bgLight = cardEl.dataset.cl || "#ffffff";
        }
      });

      page.style.setProperty("--bg", bg);
      page.style.setProperty("--bg-light", bgLight);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateBackground);
      }
    };

    updateBackground();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const bgSvg = bgSvgRef.current;
    const outText = outTextRef.current;
    const solid = solidRef.current;
    if (!bgSvg || !outText || !solid) return;

    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spans = Array.from(solid.querySelectorAll("span"));

    const wave = (time: number) => {
      arcs.forEach((arc, idx) => {
        const el = arcRefs.current[idx];
        if (el) {
          el.setAttribute(
            "transform",
            `rotate(${time * arc.speed} ${arc.cx} ${arc.cy})`
          );
        }
      });
    };

    wave(0);

    const bgTween = gsap.from(bgSvg, { opacity: 0, duration: 1.4 });

    const tl = gsap.timeline({
      paused: true,
      repeat: -1,
      yoyo: true,
      repeatDelay: 2,
    });

    tl.fromTo(
      outText,
      { strokeDasharray: 1500, strokeDashoffset: 1500 },
      { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" },
      0.3
    ).from(
      spans,
      {
        yPercent: 120,
        rotation: 25,
        opacity: 0,
        duration: 1,
        ease: "back.out(2)",
        stagger: 0.08,
      },
      1
    );

    if (reduced) {
      bgTween.progress(1);
      tl.progress(1);
    } else {
      const playIntro = () => {
        if (!cancelled) tl.play();
      };
      if (document.fonts?.ready) {
        document.fonts.ready.then(playIntro);
      } else {
        playIntro();
      }
      gsap.ticker.add(wave);
    }

    return () => {
      cancelled = true;
      gsap.ticker.remove(wave);
      bgTween.kill();
      tl.kill();
    };
  }, [arcs]);

  return (
    <>
      <FloatingDock />

      <main className="motion-page" ref={pageRef}>
        <section
          className="motion-hero"
          ref={heroRef}
          aria-label="Motion design hero"
        >
          <svg
            ref={bgSvgRef}
            className="motion-hero-bg"
            viewBox="0 0 1440 700"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {arcs.map((arc, idx) => (
              <circle
                key={arc.key}
                ref={(el) => {
                  arcRefs.current[idx] = el;
                }}
                cx={arc.cx}
                cy={arc.cy}
                r={arc.r}
                fill="none"
                stroke={`var(--mh-${arc.token})`}
                strokeWidth={arc.strokeWidth}
                strokeDasharray={arc.dashArray}
                opacity={0.85}
              />
            ))}
          </svg>

          <div className="projects-nav-container motion-hero-nav">
            <Navbar />
          </div>

          <div className="motion-hero-stage">
            <h1 className="motion-hero-title" aria-label="Motion design">
              <svg
                className="motion-hero-out"
                viewBox="0 0 780 160"
                aria-hidden="true"
              >
                <text
                  ref={outTextRef}
                  x="5"
                  y="150"
                  textLength="770"
                  lengthAdjust="spacingAndGlyphs"
                >
                  MOTION
                </text>
              </svg>
              <div
                ref={solidRef}
                className="motion-hero-solid"
                aria-hidden="true"
              >
                {DESIGN_LETTERS.map((ch, idx) => (
                  <span key={`${ch}-${idx}`}>{ch}</span>
                ))}
              </div>
            </h1>
          </div>
        </section>

        <div className="motion-grid-wrap">
          <div className="motion-grid">
            {motionSamples.map((sample, idx) => {
              const colorIdx = idx % SCENE_COLORS.length;
              const sceneColor = sample.bgDark || SCENE_COLORS[colorIdx];
              const lightSceneColor =
                sample.bgLight || SCENE_COLORS_LIGHT[colorIdx];

              const iframeSrc =
                sample.embedUrl ||
                (sample.vimeoId
                  ? `https://player.vimeo.com/video/${sample.vimeoId}?title=0&byline=0&portrait=0&dnt=1`
                  : undefined);

              return (
                <article
                  key={sample.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="motion-sample-card"
                  data-c={sceneColor}
                  data-cl={lightSceneColor}
                >
                  <div
                    className={`motion-sample-media${
                      sample.aspect === "9:16" ? " is-portrait" : ""
                    }`}
                  >
                    {iframeSrc ? (
                      <iframe
                        src={iframeSrc}
                        title={sample.title}
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        loading="lazy"
                      />
                    ) : sample.videoSrc ? (
                      <video
                        src={sample.videoSrc}
                        poster={sample.posterSrc}
                        controls
                        playsInline
                        loop
                        muted
                        preload="metadata"
                      />
                    ) : null}
                  </div>

                  <div className="motion-sample-foot">
                    <h2>{sample.title}</h2>
                    <span>{sample.index}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
