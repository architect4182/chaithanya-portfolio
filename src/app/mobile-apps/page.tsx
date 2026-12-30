"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingDock from "@/components/FloatingDock";
import IPhone18ProMaxFrame from "@/components/IPhone18ProMaxFrame";
import { mobileApps } from "@/data/mobileApps";

interface AppPageMeta {
  subtitle: string;
  tech: string;
  stats: { value: string; label: string }[];
}

const APP_PAGE_META: Record<"kyro" | "crave", AppPageMeta> = {
  kyro: {
    subtitle: "Cards and payments wallet",
    tech: "Expo, NativeWind, Zustand",
    stats: [
      { value: "5", label: "core screens" },
      { value: "3", label: "card networks" },
      { value: "3", label: "platforms" },
    ],
  },
  crave: {
    subtitle: "Food delivery with live tracking",
    tech: "Expo Router, React Native Reanimated",
    stats: [
      { value: "10+", label: "app routes" },
      { value: "4", label: "tracking stages" },
      { value: "5", label: "menu filters" },
    ],
  },
};

const APPS_LETTERS = ["A", "P", "P", "S"] as const;
const CHART_TOKENS = ["a", "b", "c", "d"] as const;
const PHONES_SPEC: ReadonlyArray<{
  x: number;
  y: number;
  a: number;
  token: "a" | "b";
}> = [
  { x: 70, y: 130, a: -12, token: "a" },
  { x: 1140, y: 100, a: 12, token: "b" },
];

export default function MobileAppsPage() {
  const bgSvgRef = useRef<SVGSVGElement>(null);
  const outTextRef = useRef<SVGTextElement>(null);
  const solidRef = useRef<HTMLDivElement>(null);
  const uiGroupRefs = useRef<(SVGGElement | null)[]>([]);
  const knobRef = useRef<SVGCircleElement>(null);
  const barRefs = useRef<(SVGRectElement | null)[]>([]);
  const phoneRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const bgSvg = bgSvgRef.current;
    const outText = outTextRef.current;
    const solid = solidRef.current;
    if (!bgSvg || !outText || !solid) return;

    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spans = Array.from(solid.querySelectorAll("span"));

    const wave = (time: number) => {
      uiGroupRefs.current.forEach((groupEl, i) => {
        if (groupEl) {
          groupEl.setAttribute(
            "transform",
            `translate(0 ${Math.sin(time * 1.1 + i * 1.8) * 12})`
          );
        }
      });

      if (knobRef.current) {
        knobRef.current.setAttribute("cx", time % 3 < 1.5 ? "858" : "902");
      }

      barRefs.current.forEach((barEl, i) => {
        if (!barEl) return;
        const v = 25 + 45 * Math.abs(Math.sin(time * 0.9 + i * 0.8));
        barEl.setAttribute("y", String(530 + 90 - v));
        barEl.setAttribute("height", String(v));
      });

      PHONES_SPEC.forEach((phone, i) => {
        const phoneEl = phoneRefs.current[i];
        if (!phoneEl) return;
        const dy = Math.sin(time * 0.8 + i * 3) * 22;
        const rot = phone.a + Math.sin(time * 0.5 + i * 2) * 3;
        phoneEl.setAttribute(
          "transform",
          `translate(0 ${dy}) rotate(${rot} ${phone.x + 115} ${phone.y + 235})`
        );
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

      <main className="apps">
        <section className="apps-hero" aria-label="Mobile apps hero">
          <svg
            ref={bgSvgRef}
            className="apps-hero-bg"
            viewBox="0 0 1440 700"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {/* Floating UI cards above and below title */}
            <g
              ref={(el) => {
                uiGroupRefs.current[0] = el;
              }}
            >
              <rect
                x={390}
                y={70}
                width={230}
                height={76}
                rx={20}
                fill="var(--mh-bg)"
                stroke="var(--mh-b)"
                strokeWidth={2.5}
              />
              <rect x={406} y={86} width={44} height={44} rx={12} fill="var(--mh-b)" />
              <rect
                x={464}
                y={94}
                width={130}
                height={9}
                rx={4}
                fill="var(--mh-fg)"
                opacity={0.7}
              />
              <rect
                x={464}
                y={114}
                width={94}
                height={7}
                rx={3}
                fill="var(--mh-fg)"
                opacity={0.3}
              />
            </g>

            <g
              ref={(el) => {
                uiGroupRefs.current[1] = el;
              }}
            >
              <rect
                x={820}
                y={90}
                width={120}
                height={62}
                rx={20}
                fill="var(--mh-bg)"
                stroke="var(--mh-c)"
                strokeWidth={2.5}
              />
              <rect x={842} y={105} width={76} height={32} rx={16} fill="var(--mh-c)" />
              <circle ref={knobRef} cx={858} cy={121} r={12} fill="var(--mh-bg)" />
            </g>

            <g
              ref={(el) => {
                uiGroupRefs.current[2] = el;
              }}
            >
              <rect
                x={420}
                y={530}
                width={190}
                height={110}
                rx={20}
                fill="var(--mh-bg)"
                stroke="var(--mh-d)"
                strokeWidth={2.5}
              />
              {[0, 1, 2, 3, 4].map((i) => (
                <rect
                  key={i}
                  ref={(el) => {
                    barRefs.current[i] = el;
                  }}
                  x={420 + 22 + i * 32}
                  y={550}
                  width={18}
                  height={70}
                  rx={5}
                  fill={`var(--mh-${CHART_TOKENS[i % 4]})`}
                />
              ))}
            </g>

            <g
              ref={(el) => {
                uiGroupRefs.current[3] = el;
              }}
            >
              <rect
                x={830}
                y={540}
                width={96}
                height={88}
                rx={20}
                fill="var(--mh-bg)"
                stroke="var(--mh-a)"
                strokeWidth={2.5}
              />
              <path
                fill="var(--mh-a)"
                d="M878 608C840 582 852 554 878 572C904 554 916 582 878 608Z"
              />
            </g>

            {/* Two stylized phones framing the title */}
            {PHONES_SPEC.map((phone, idx) => (
              <g
                key={idx}
                ref={(el) => {
                  phoneRefs.current[idx] = el;
                }}
                opacity={0.9}
              >
                <rect
                  x={phone.x}
                  y={phone.y}
                  width={230}
                  height={470}
                  rx={40}
                  fill="var(--mh-bg)"
                  stroke={`var(--mh-${phone.token})`}
                  strokeWidth={5}
                />
                <rect
                  x={phone.x + 78}
                  y={phone.y + 22}
                  width={74}
                  height={20}
                  rx={10}
                  fill="var(--mh-fg)"
                />
                <rect
                  x={phone.x + 22}
                  y={phone.y + 64}
                  width={186}
                  height={120}
                  rx={20}
                  fill={`var(--mh-${phone.token})`}
                  opacity={0.7}
                />
                {[0, 1, 2, 3].map((row) => (
                  <g key={row}>
                    <rect
                      x={phone.x + 22}
                      y={phone.y + 208 + row * 58}
                      width={42}
                      height={42}
                      rx={12}
                      fill={`var(--mh-${CHART_TOKENS[row]})`}
                      opacity={0.65}
                    />
                    <rect
                      x={phone.x + 78}
                      y={phone.y + 216 + row * 58}
                      width={110}
                      height={9}
                      rx={4}
                      fill="var(--mh-fg)"
                      opacity={0.45}
                    />
                    <rect
                      x={phone.x + 78}
                      y={phone.y + 233 + row * 58}
                      width={72}
                      height={7}
                      rx={3}
                      fill="var(--mh-fg)"
                      opacity={0.2}
                    />
                  </g>
                ))}
              </g>
            ))}
          </svg>

          <div className="projects-nav-container">
            <Navbar />
          </div>

          <div className="apps-hero-stage">
            <h1 className="apps-hero-title" aria-label="Mobile apps">
              <svg
                className="apps-hero-out"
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
                  MOBILE
                </text>
              </svg>
              <div
                ref={solidRef}
                className="apps-hero-solid"
                aria-hidden="true"
              >
                {APPS_LETTERS.map((ch, idx) => (
                  <span key={`${ch}-${idx}`}>{ch}</span>
                ))}
              </div>
            </h1>
          </div>
        </section>

        <div className="apps-list-wrap">
          {mobileApps.map((app) => {
            const meta = APP_PAGE_META[app.slug];
            return (
              <article key={app.slug} className={app.slug}>
                <div className="stage">
                  {app.homeScreenshotSrc && (
                    <IPhone18ProMaxFrame
                      src={app.homeScreenshotSrc}
                      alt={`${app.name} home screen`}
                      className="iphone-18-pm-apps"
                    />
                  )}
                </div>

                <div className="info">
                  <h2>{app.name}</h2>
                  <p>{meta.subtitle}</p>
                  <p className="tech">{meta.tech}</p>

                  <div className="stats">
                    {meta.stats.map((st) => (
                      <div key={st.label}>
                        <b>{st.value}</b>
                        {st.label}
                      </div>
                    ))}
                  </div>

                  <div className="links">
                    <Link className="main" href={`/mobile-apps/${app.slug}`}>
                      View case study
                    </Link>
                    <a
                      href={app.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live app
                    </a>
                    <a
                      href={app.repoUrl}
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
      </main>

      <Footer />
    </>
  );
}
