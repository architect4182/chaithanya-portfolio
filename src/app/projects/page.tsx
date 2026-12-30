"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingDock from "@/components/FloatingDock";
import ProjectVideo from "@/components/ProjectVideo";
import { allProjects } from "@/data/projects";

const FILTERS = [
  "All",
  "RealTime",
  "Data Analytics",
  "UI/UX",
  "Motion Design",
  "Products",
  "API Keys",
] as const;

const SCENE_COLORS = [
  "#27272a",
  "#234d12",
  "#123a66",
  "#35266b",
  "#57431d",
  "#70300f",
];

const SCENE_COLORS_LIGHT = [
  "#e4e4e7",
  "#d7efd0",
  "#d6e7fc",
  "#e5ddfc",
  "#f4e6c3",
  "#f8dcd0",
];

const EXPERIENCES_LETTERS = [
  "E",
  "X",
  "P",
  "E",
  "R",
  "I",
  "E",
  "N",
  "C",
  "E",
  "S",
] as const;

const BROWSER_WINDOWS: ReadonlyArray<{
  x: number;
  y: number;
  w: number;
  token: "a" | "b" | "c" | "d";
}> = [
  { x: 30, y: 70, w: 300, token: "a" },
  { x: 1110, y: 30, w: 260, token: "b" },
  { x: 1180, y: 500, w: 290, token: "c" },
  { x: 120, y: 520, w: 240, token: "d" },
  { x: 640, y: -60, w: 220, token: "c" },
];

const CURSOR_TOKENS = ["a", "b", "d"] as const;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("All");
  const pageRef = useRef<HTMLElement>(null);
  const bgSvgRef = useRef<SVGSVGElement>(null);
  const outTextRef = useRef<SVGTextElement>(null);
  const solidRef = useRef<HTMLDivElement>(null);
  const winRefs = useRef<(SVGGElement | null)[]>([]);
  const cursorRefs = useRef<(SVGPathElement | null)[]>([]);
  const sceneRefs = useRef<(HTMLElement | null)[]>([]);

  const gridLines = useMemo(() => {
    const vLines: number[] = [];
    for (let x = 0; x <= 1440; x += 80) vLines.push(x);
    const hLines: number[] = [];
    for (let y = 0; y <= 700; y += 80) hLines.push(y);
    return { vLines, hLines };
  }, []);

  const filteredProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((p) => p.filterCategories.includes(filter));

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const updateScenes = () => {
      rafId = 0;
      let bg = "#000";
      let bgLight = "#ffffff";
      const vh = window.innerHeight;

      sceneRefs.current.forEach((sceneEl) => {
        if (!sceneEl) return;
        const r = sceneEl.getBoundingClientRect();
        if (r.top < vh / 2 && r.bottom > vh / 2) {
          bg = sceneEl.dataset.c || "#000";
          bgLight = sceneEl.dataset.cl || "#ffffff";
        }
        if (!calm) {
          const giant = sceneEl.firstElementChild as HTMLElement | null;
          if (giant) {
            giant.style.transform = `translateX(${(r.top - vh) * 0.35}px)`;
          }
        }
      });

      page.style.setProperty("--bg", bg);
      page.style.setProperty("--bg-light", bgLight);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScenes);
      }
    };

    updateScenes();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [filteredProjects]);

  useEffect(() => {
    const bgSvg = bgSvgRef.current;
    const outText = outTextRef.current;
    const solid = solidRef.current;
    if (!bgSvg || !outText || !solid) return;

    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spans = Array.from(solid.querySelectorAll("span"));

    const wave = (time: number) => {
      winRefs.current.forEach((winEl, i) => {
        if (!winEl) return;
        const dx = Math.sin(time * 0.5 + i * 2) * 26;
        const dy = Math.cos(time * 0.7 + i) * 22;
        winEl.setAttribute("transform", `translate(${dx} ${dy})`);
      });

      cursorRefs.current.forEach((cursorEl, i) => {
        if (!cursorEl) return;
        const cx = 720 + Math.sin(time * (0.35 + i * 0.11) + i * 2) * 560;
        const cy = 350 + Math.sin(time * (0.6 - i * 0.09) + i * 4) * 280;
        cursorEl.setAttribute("transform", `translate(${cx} ${cy})`);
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
        stagger: 0.06,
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
  }, []);

  return (
    <>
      <FloatingDock />

      <main className="all" ref={pageRef}>
        <section className="all-hero" aria-label="Web experiences hero">
          <svg
            ref={bgSvgRef}
            className="all-hero-bg"
            viewBox="0 0 1440 700"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {gridLines.vLines.map((x) => (
              <line
                key={`vx-${x}`}
                x1={x}
                y1={0}
                x2={x}
                y2={700}
                stroke="var(--mh-fg)"
                opacity={0.07}
              />
            ))}
            {gridLines.hLines.map((y) => (
              <line
                key={`hy-${y}`}
                x1={0}
                y1={y}
                x2={1440}
                y2={y}
                stroke="var(--mh-fg)"
                opacity={0.07}
              />
            ))}

            {BROWSER_WINDOWS.map((win, idx) => {
              const h = win.w * 0.64;
              return (
                <g
                  key={idx}
                  ref={(el) => {
                    winRefs.current[idx] = el;
                  }}
                  opacity={0.75}
                >
                  <rect
                    x={win.x}
                    y={win.y}
                    width={win.w}
                    height={h}
                    rx={14}
                    fill="var(--mh-bg)"
                    stroke={`var(--mh-${win.token})`}
                    strokeWidth={2}
                  />
                  {[0, 1, 2].map((dot) => (
                    <circle
                      key={dot}
                      cx={win.x + 18 + dot * 16}
                      cy={win.y + 18}
                      r={4.5}
                      fill={`var(--mh-${win.token})`}
                    />
                  ))}
                  <rect
                    x={win.x + 16}
                    y={win.y + 38}
                    width={win.w - 32}
                    height={h * 0.34}
                    rx={6}
                    fill={`var(--mh-${win.token})`}
                    opacity={0.55}
                  />
                  {[0.6, 0.45].map((ratio, lineIdx) => (
                    <rect
                      key={lineIdx}
                      x={win.x + 16}
                      y={win.y + 48 + h * 0.34 + lineIdx * 16}
                      width={(win.w - 32) * ratio}
                      height={7}
                      rx={3}
                      fill="var(--mh-fg)"
                      opacity={0.35}
                    />
                  ))}
                  <rect
                    x={win.x + 16}
                    y={win.y + h - 30}
                    width={70}
                    height={18}
                    rx={9}
                    fill={`var(--mh-${win.token})`}
                  />
                </g>
              );
            })}

            {CURSOR_TOKENS.map((token, idx) => (
              <path
                key={`cursor-${token}`}
                ref={(el) => {
                  cursorRefs.current[idx] = el;
                }}
                d="M0 0L0 26L7 20L12 31L18 28L13 18L22 17Z"
                fill={`var(--mh-${token})`}
                stroke="var(--mh-fg)"
                strokeWidth={1.5}
              />
            ))}
          </svg>

          <div className="projects-nav-container">
            <Navbar />
          </div>

          <div className="all-hero-stage">
            <h1 className="all-hero-title" aria-label="Web experiences">
              <svg
                className="all-hero-out"
                viewBox="0 0 440 160"
                aria-hidden="true"
              >
                <text
                  ref={outTextRef}
                  x="5"
                  y="150"
                  textLength="430"
                  lengthAdjust="spacingAndGlyphs"
                >
                  WEB
                </text>
              </svg>
              <div
                ref={solidRef}
                className="all-hero-solid"
                aria-hidden="true"
              >
                {EXPERIENCES_LETTERS.map((ch, idx) => (
                  <span key={`${ch}-${idx}`}>{ch}</span>
                ))}
              </div>
            </h1>
          </div>
        </section>

        <div className="all-list-wrap">
          <div className="bar" role="toolbar" aria-label="Filter web projects">
            {FILTERS.map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={filter === tag}
                onClick={() => setFilter(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <div id="list">
            {filteredProjects.map((project, idx) => {
              const globalIndex = allProjects.indexOf(project);
              const colorIdx =
                (globalIndex >= 0 ? globalIndex : idx) % SCENE_COLORS.length;
              const sceneColor = SCENE_COLORS[colorIdx];
              const lightSceneColor = SCENE_COLORS_LIGHT[colorIdx];

              return (
                <article
                  key={project.title}
                  ref={(el) => {
                    sceneRefs.current[idx] = el;
                  }}
                  className="scene"
                  data-c={sceneColor}
                  data-cl={lightSceneColor}
                >
                  <span className="giant" aria-hidden="true">
                    {project.title} {project.title}
                  </span>

                  <div className="win">
                    <span className="dots" />
                    <div className="win-stage">
                      <img src={project.image} alt={`${project.title} preview`} />
                      {project.video && (
                        <ProjectVideo
                          src={project.video}
                          poster={project.image}
                          style={{ borderRadius: 0, objectPosition: "top" }}
                        />
                      )}
                    </div>
                  </div>

                  <div className="name">
                    <b>{project.title}</b>
                    <div className="scene-actions">
                      <a
                        className="scene-btn-primary"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View project
                      </a>
                      <a
                        className="scene-btn-secondary"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredProjects.length === 0 && (
            <p className="all-none">No projects in this category yet.</p>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
