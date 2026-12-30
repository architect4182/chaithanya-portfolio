"use client";

import { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TITLE_CHARS = Array.from("Motion Design");

const BAR_COLORS = [
  "#c41230",
  "#3a0d08",
  "#e8324a",
  "#d9d94a",
  "#120a02",
  "#ff0033",
  "#f26a5a",
  "#e8b45a",
  "#3f7f9a",
  "#b0207a",
  "#ff1a00",
  "#ff9a00",
  "#1d3f9a",
  "#7a86a8",
  "#a8603a",
  "#6a0f14",
] as const;

const SILK_STOPS = [
  "#ff5a6e",
  "#c04cff",
  "#4c7dff",
  "#22c7b8",
  "#ffb23e",
] as const;

function computeSilkPath(t: number, sheet: number, j: number): string {
  const u = j / 35;
  let d = "";
  for (let x = -40; x <= 1360; x += 35) {
    const k = x / 1320;
    const spread = 40 + 230 * Math.abs(Math.sin(k * 3.4 + t * 0.35 + sheet * 2));
    const y =
      (sheet ? 690 : 190) +
      Math.sin(k * 5 + t * 0.6 + sheet * 3) * 110 +
      Math.sin(k * 9 - t * 0.45 + u * 1.6) * 35 +
      (u - 0.5) * spread;
    d += (d ? "L" : "M") + x + " " + y.toFixed(1);
  }
  return d;
}

export default function MotionDesignSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const beamCoreRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const linePathRef = useRef<SVGPathElement>(null);

  const silkMeta = useMemo(() => {
    const rows: Array<{
      key: string;
      sheet: number;
      j: number;
      opacity: number;
      initialD: string;
    }> = [];
    for (let s = 0; s < 2; s++) {
      for (let j = 0; j < 36; j++) {
        rows.push({
          key: `${s}-${j}`,
          sheet: s,
          j,
          opacity: 0.2 + 0.6 * Math.sin((Math.PI * j) / 35),
          initialD: computeSilkPath(0, s, j),
        });
      }
    }
    return rows;
  }, []);

  const bars = useMemo(
    () =>
      Array.from({ length: 64 }, (_, i) => ({
        key: i,
        color: BAR_COLORS[(i * 7 + (i >> 3)) % BAR_COLORS.length],
      })),
    []
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let isInView = false;
    let observer: IntersectionObserver | null = null;
    const mm = gsap.matchMedia();

    const wave = (time: number) => {
      if (!isInView) return;
      silkMeta.forEach((meta, idx) => {
        const el = pathRefs.current[idx];
        if (el) {
          el.setAttribute("d", computeSilkPath(time, meta.sheet, meta.j));
        }
      });
    };

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      observer = new IntersectionObserver(
        (entries) => {
          isInView = Boolean(entries[0]?.isIntersecting);
        },
        { rootMargin: "160px 0px" }
      );
      observer.observe(section);
      gsap.ticker.add(wave);

      const chars = h2Ref.current
        ? Array.from(h2Ref.current.querySelectorAll("span"))
        : [];
      const barItems = barsRef.current
        ? Array.from(barsRef.current.querySelectorAll("i"))
        : [];
      const cards = gsap.utils.toArray<HTMLElement>(".motion-work-card", section);

      const enterTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });

      if (chars.length) {
        enterTl.from(
          chars,
          {
            yPercent: 120,
            rotation: 25,
            duration: 0.9,
            ease: "back.out(2)",
            stagger: 0.06,
          },
          0
        );
      }

      if (linePathRef.current) {
        enterTl.fromTo(
          linePathRef.current,
          { strokeDashoffset: 1, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 1.6,
            ease: "power2.inOut",
          },
          0.5
        );
      }

      if (linkRef.current) {
        enterTl.from(
          linkRef.current,
          {
            x: 40,
            opacity: 0,
            duration: 0.8,
          },
          0.5
        );
      }

      if (barItems.length) {
        enterTl.from(
          barItems,
          {
            scaleY: 0,
            duration: 1,
            ease: "expo.out",
            stagger: { each: 0.012, from: "center" },
          },
          0.1
        );

        gsap.to(barItems, {
          flexGrow: "random(0.3, 3)",
          duration: "random(1, 2.4)",
          ease: "sine.inOut",
          repeat: -1,
          repeatRefresh: true,
          stagger: { each: 0.03, from: "random" },
        });
      }

      if (beamCoreRef.current) {
        gsap.fromTo(
          beamCoreRef.current,
          { x: "-600%" },
          {
            x: "600%",
            duration: 2.6,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          }
        );
        gsap.to(beamCoreRef.current, {
          scaleX: 2.5,
          opacity: 0.6,
          duration: 0.9,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      }

      const hoverCleanups: Array<() => void> = [];

      cards.forEach((card) => {
        const media = card.querySelector<HTMLElement>(".motion-card-media");
        gsap.from(card, {
          clipPath: "inset(50% 0% 50% 0%)",
          duration: 1.3,
          ease: "expo.inOut",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });

        if (media) {
          gsap.set(media, { scale: 1.02 });
          const onEnter = () => gsap.to(media, { scale: 1.08, duration: 0.6 });
          const onLeave = () => gsap.to(media, { scale: 1.02, duration: 0.6 });
          card.addEventListener("pointerenter", onEnter);
          card.addEventListener("pointerleave", onLeave);
          hoverCleanups.push(() => {
            card.removeEventListener("pointerenter", onEnter);
            card.removeEventListener("pointerleave", onLeave);
          });
        }
      });

      return () => {
        hoverCleanups.forEach((fn) => fn());
      };
    });

    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      gsap.ticker.remove(wave);
      observer?.disconnect();
      mm.revert();
    };
  }, [silkMeta]);

  return (
    <section
      ref={sectionRef}
      className="motion-sec"
      id="motion-design"
      aria-label="Motion Design"
    >
      <svg
        className="motion-silk-bg"
        viewBox="0 0 1320 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="silk"
            gradientUnits="userSpaceOnUse"
            x1={0}
            y1={0}
            x2={1320}
            y2={900}
          >
            {SILK_STOPS.map((color, i) => (
              <stop key={color} offset={i / 4} stopColor={color} />
            ))}
          </linearGradient>
        </defs>
        {silkMeta.map((meta, idx) => (
          <path
            key={meta.key}
            ref={(el) => {
              pathRefs.current[idx] = el;
            }}
            d={meta.initialD}
            fill="none"
            stroke="url(#silk)"
            strokeWidth={1.3}
            opacity={meta.opacity}
          />
        ))}
      </svg>

      <div className="motion-work-grid">
        <div className="motion-work-col">
          <div className="motion-work-top">
            <Link
              href="/motion-design"
              className="motion-work-beam"
              aria-label="View motion design samples"
            >
              <i ref={beamCoreRef} aria-hidden="true" />
            </Link>

            <div className="motion-work-title">
              <Link ref={linkRef} href="/motion-design">
                View motion design samples →
              </Link>
              <h2 ref={h2Ref} aria-label="Motion Design">
                {TITLE_CHARS.map((ch, idx) => (
                  <span key={`${ch}-${idx}`} aria-hidden="true">
                    {ch}
                  </span>
                ))}
              </h2>
              <svg
                className="motion-work-line"
                viewBox="0 0 400 40"
                aria-hidden="true"
              >
                <path
                  ref={linePathRef}
                  pathLength={1}
                  d="M4 26C70 8 130 8 190 20S300 36 350 18C380 6 362 -2 352 10C340 28 372 34 396 22"
                />
              </svg>
            </div>
          </div>

          <Link
            href="/motion-design"
            className="motion-work-bars-link"
            aria-label="Colour in motion showcase"
          >
            <div ref={barsRef} className="motion-work-bars" role="img" aria-label="Colour in motion">
              {bars.map((bar) => (
                <i key={bar.key} style={{ background: bar.color }} />
              ))}
            </div>
          </Link>

          <Link
            href="/motion-design"
            className="motion-work-card motion-work-phones"
            style={{ aspectRatio: "681 / 257" }}
            aria-label="Apple Universe motion showcase"
          >
            <video
              className="motion-card-media"
              src="https://res.cloudinary.com/difofj393/video/upload/apple-universe_qs2fza.mp4"
              poster="/projects/apple-universe.png"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              suppressHydrationWarning
            />
          </Link>
        </div>

        <div className="motion-work-col">
          <Link
            href="/motion-design"
            className="motion-work-card motion-work-food"
            style={{ aspectRatio: "533 / 399" }}
            aria-label="Crave food delivery motion study"
          >
            <img
              className="motion-card-media"
              src="https://res.cloudinary.com/difofj393/image/upload/v1797752509/crave-iphone16pro-home_xldpo4.png"
              alt="Food delivery app"
            />
          </Link>

          <Link
            href="/motion-design"
            className="motion-work-card motion-work-fashion"
            style={{ aspectRatio: "533 / 483" }}
            aria-label="Figr interactive motion showcase"
          >
            <video
              className="motion-card-media"
              src="https://res.cloudinary.com/difofj393/video/upload/figr_ukkxjp.mp4"
              poster="/projects/figr.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              suppressHydrationWarning
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
