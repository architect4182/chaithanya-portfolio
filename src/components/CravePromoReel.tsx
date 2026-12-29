"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ReelSceneMeta {
  index: number;
  label: string;
  title: string;
  detail: string;
}

const REEL_SCENES: ReelSceneMeta[] = [
  {
    index: 0,
    label: "Crave Launch",
    title: "01 · Brand Reveal",
    detail: "WebGL sunburst, bouncing Bricolage display type, and rolling dish tape.",
  },
  {
    index: 1,
    label: "Featured Dishes",
    title: "02 · Chef Picks",
    detail: "Clip-path wipes across 4 Brooklyn dishes with butter captions.",
  },
  {
    index: 2,
    label: "CRAVE30 Offer",
    title: "03 · Launch Offer",
    detail: "Impact 30% counter, stamped CRAVE30 coupon, and pulsing CTA.",
  },
  {
    index: 3,
    label: "Live Tracking",
    title: "04 · Courier Live",
    detail: "Stepped receipt print and SVG route animation from 14 min to arrival.",
  },
];

const FEATURED_DISHES = [
  {
    name: "Classic Margherita DOP",
    price: "$16.00 · 4.9 ★",
    src: "/mobile/crave/margherita.jpg",
    alt: "Classic Margherita DOP pizza",
  },
  {
    name: "Harvest Bowl",
    price: "$15.00 · 4.8 ★",
    src: "/mobile/crave/harvest-bowl.jpg",
    alt: "Harvest Bowl with roasted sweet potatoes and avocado",
  },
  {
    name: "Smash Burger",
    price: "$16.00 · 4.7 ★",
    src: "/mobile/crave/smash-burger.jpg",
    alt: "Double Smash Burger on brioche bun",
  },
  {
    name: "Butter Chicken",
    price: "$19.50 · 4.9 ★",
    src: "/mobile/crave/butter-chicken.jpg",
    alt: "Creamy Butter Chicken with garlic naan",
  },
] as const;

const PALETTE: readonly [number, number, number][] = [
  [33, 140, 90],
  [42, 15, 36],
  [255, 212, 71],
  [42, 15, 36],
];

const SCENE_DURATIONS = [3.5, 6, 4, 4.5] as const;

export default function CravePromoReel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const artboardRef = useRef<HTMLDivElement>(null);
  const glCanvasRef = useRef<HTMLCanvasElement>(null);

  const sceneRefs = useRef<(HTMLElement | null)[]>([]);
  const barFillRefs = useRef<(HTMLElement | null)[]>([]);
  const numRef = useRef<HTMLSpanElement>(null);
  const etaRef = useRef<HTMLSpanElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const bikeRef = useRef<SVGCircleElement>(null);

  const curRef = useRef(0);
  const pausedRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const scrollBucketRef = useRef(0);

  const showScene = useCallback((index: number) => {
    const prevIdx = curRef.current;
    const next = ((index % REEL_SCENES.length) + REEL_SCENES.length) % REEL_SCENES.length;
    curRef.current = next;
    scrollBucketRef.current = next;
    setCurrent(next);

    tlRef.current?.kill();

    const scenes = sceneRefs.current.filter(Boolean) as HTMLElement[];
    const bars = barFillRefs.current.filter(Boolean) as HTMLElement[];
    const activeScene = sceneRefs.current[next];
    const prevScene = prevIdx !== next ? sceneRefs.current[prevIdx] : null;
    if (!activeScene) return;

    gsap.killTweensOf(scenes);
    scenes.forEach((s) => {
      if (s !== activeScene && s !== prevScene) {
        gsap.set(s, { autoAlpha: 0, zIndex: 0, clearProps: "scale,y" });
      }
    });

    if (prevScene) {
      gsap.set(prevScene, { zIndex: 1 });
      gsap.to(prevScene, {
        autoAlpha: 0,
        scale: 0.96,
        duration: 0.34,
        ease: "power2.out",
        overwrite: true,
      });
    }

    gsap.set(bars, { scaleX: (i) => (i < next ? 1 : 0) });

    const art = artboardRef.current;
    if (art && document.documentElement.classList.contains("perf-lite")) {
      const rgb = PALETTE[next];
      art.style.background = `radial-gradient(circle at 50% 45%, rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 1), rgb(${Math.max(0, rgb[0] - 18)}, ${Math.max(0, rgb[1] - 18)}, ${Math.max(0, rgb[2] - 18)}))`;
    }

    const q = gsap.utils.selector(activeScene);
    const animTargets = q(
      ".l, .crave-r-logo, .crave-r-sub, .crave-r-fast, .crave-r-tape, .crave-r-tape div, .crave-r-ask, .crave-r-kit, .crave-r-dish, .crave-r-dish img, .crave-r-dish figcaption, .crave-r-big, .crave-r-s2 p, .crave-r-s2 h4, .crave-r-coupon, .crave-r-cta, .crave-r-s3 h4, .crave-r-tk, .crave-r-end"
    );
    gsap.killTweensOf(animTargets);
    gsap.set(animTargets, { clearProps: "transform,opacity,clipPath" });

    const tl = gsap.timeline({
      onComplete: () => {
        if (!pausedRef.current) {
          showScene(curRef.current + 1);
        }
      },
      defaults: { ease: "expo.out", duration: 0.8 },
    });

    tlRef.current = tl;
    tl.fromTo(
      activeScene,
      {
        autoAlpha: prevScene ? 0 : 1,
        scale: prevScene ? 1.03 : 1,
        y: prevScene ? 10 : 0,
        zIndex: 2,
      },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: prevScene ? 0.42 : 0.01,
        ease: "power3.out",
      },
      0
    ).to(
      bars[next],
      { scaleX: 1, duration: SCENE_DURATIONS[next], ease: "none" },
      0
    );

    if (next === 0) {
      tl.from(
        q(".l"),
        {
          yPercent: -120,
          rotation: () => gsap.utils.random(-24, 24),
          stagger: 0.06,
          ease: "bounce.out",
          duration: 0.85,
        },
        0
      )
        .from(q(".crave-r-logo"), { scale: 0, rotation: -180, duration: 0.7 }, 0.2)
        .from(q(".crave-r-sub, .crave-r-fast"), { y: 32, opacity: 0, stagger: 0.14 }, 0.35)
        .from(q(".crave-r-tape"), { x: -480, duration: 0.65 }, 0.3)
        .fromTo(q(".crave-r-tape div"), { x: 0 }, { x: -220, duration: 3, ease: "none" }, 0.3);
    } else if (next === 1) {
      tl.from(q(".crave-r-ask"), { y: -30, opacity: 0 }, 0.1).from(
        q(".crave-r-kit"),
        { scale: 0, ease: "back.out(3)" },
        0.6
      );
      q(".crave-r-dish").forEach((dishEl, n) => {
        const t = n * 1.5;
        gsap.set(dishEl, { clearProps: "clipPath" });
        if (n > 0) {
          tl.fromTo(
            dishEl,
            { clipPath: "inset(100% 0 0 0)" },
            { clipPath: "inset(0% 0 0 0)", duration: 0.45, ease: "power4.inOut" },
            t - 0.2
          );
        } else {
          tl.set(dishEl, { clipPath: "inset(0% 0 0 0)" }, 0);
        }
        const img = dishEl.querySelector("img");
        const cap = dishEl.querySelector("figcaption");
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.35 },
            { scale: 1.05, duration: 1.7, ease: "power2.out" },
            Math.max(0, t - 0.2)
          );
        }
        if (cap) {
          tl.fromTo(cap, { xPercent: -100 }, { xPercent: 0, duration: 0.5 }, t + 0.15);
        }
      });
    } else if (next === 2) {
      const counter = { v: 0 };
      const ctaEl = q(".crave-r-cta")[0];
      tl.from(q(".crave-r-big"), { scale: 3, opacity: 0, duration: 0.6, ease: "power4.in" }, 0)
        .to(
          counter,
          {
            v: 30,
            duration: 1,
            onUpdate: () => {
              if (numRef.current) numRef.current.textContent = String(Math.round(counter.v));
            },
          },
          0
        )
        .to(activeScene, { x: 7, duration: 0.05, repeat: 5, yoyo: true }, 0.6)
        .from(q("p, h4"), { y: 30, opacity: 0, stagger: 0.15 }, 0.7)
        .from(
          q(".crave-r-coupon"),
          { rotation: -25, y: 200, opacity: 0, ease: "back.out(1.7)" },
          1
        )
        .from(q(".crave-r-cta"), { y: 120 }, 1.4);

      if (ctaEl) {
        tl.to(ctaEl, { scale: 1.05, duration: 0.35, repeat: 5, yoyo: true, ease: "sine.inOut" }, 2);
      }
    } else if (next === 3) {
      const route = routeRef.current;
      const bike = bikeRef.current;
      const len = route ? route.getTotalLength() : 0;
      const tracker = { v: 0 };
      const move = () => {
        if (!route || !bike || !len) return;
        const p = route.getPointAtLength(tracker.v * len);
        bike.setAttribute("cx", String(p.x));
        bike.setAttribute("cy", String(p.y));
        if (etaRef.current) {
          etaRef.current.textContent = `${Math.round(14 - tracker.v * 6)} min`;
        }
      };
      move();

      tl.from(q("h4"), { x: -48, opacity: 0, duration: 0.6 }, 0)
        .from(
          q(".crave-r-tk"),
          {
            yPercent: -35,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.9,
            ease: "steps(14)",
          },
          0.15
        )
        .to(tracker, { v: 0.75, duration: 2.8, ease: "power1.inOut", onUpdate: move }, 0.9)
        .from(q(".crave-r-end"), { y: 32, opacity: 0, duration: 0.6 }, 0.7);
    }

    if (pausedRef.current) {
      if (next === 2 && numRef.current) {
        numRef.current.textContent = "30";
      }
      tl.progress(0.85).pause();
    }
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => {
      const next = !prev;
      pausedRef.current = next;
      if (next) {
        tlRef.current?.pause();
      } else {
        if (tlRef.current && tlRef.current.progress() < 0.99) {
          tlRef.current.play();
        } else {
          showScene(curRef.current + 1);
        }
      }
      return next;
    });
  }, [showScene]);

  // Responsive 390x693 -> viewport scale factor
  useEffect(() => {
    const vp = viewportRef.current;
    const art = artboardRef.current;
    if (!vp || !art) return;

    const updateFit = () => {
      const w = vp.clientWidth;
      if (w > 0) {
        art.style.setProperty("--fit", String(w / 390));
      }
    };

    updateFit();
    const ro = new ResizeObserver(updateFit);
    ro.observe(vp);
    return () => ro.disconnect();
  }, []);

  // WebGL sunburst shader synced to active palette (uses lightweight CSS backdrop on localhost)
  useEffect(() => {
    const canvas = glCanvasRef.current;
    const art = artboardRef.current;
    if (!canvas || !art) return;

    if (document.documentElement.classList.contains("perf-lite")) {
      const rgb = PALETTE[curRef.current];
      art.style.background = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
      return;
    }

    const gl = canvas.getContext("webgl");
    let prog: WebGLProgram | null = null;
    let timeUniform: WebGLUniformLocation | null = null;
    let colorUniform: WebGLUniformLocation | null = null;

    if (gl) {
      prog = gl.createProgram();
      if (prog) {
        const shaders: [number, string][] = [
          [
            gl.VERTEX_SHADER,
            "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",
          ],
          [
            gl.FRAGMENT_SHADER,
            "precision mediump float;uniform float t;uniform vec3 c;void main(){vec2 p=gl_FragCoord.xy-vec2(390.,760.);float d=length(p);float a=atan(p.y,p.x)+t*.12+sin(d*.012-t*1.6)*.07;float ray=smoothstep(-.08,.08,sin(a*14.));gl_FragColor=vec4(c*(1.+ray*.07),1.);}",
          ],
        ];
        shaders.forEach(([type, src]) => {
          const sh = gl.createShader(type);
          if (!sh || !prog) return;
          gl.shaderSource(sh, src);
          gl.compileShader(sh);
          gl.attachShader(prog, sh);
        });
        gl.linkProgram(prog);
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        timeUniform = gl.getUniformLocation(prog, "t");
        colorUniform = gl.getUniformLocation(prog, "c");
      }
    }

    let elapsed = 0;
    const onTick = (_now: number, dt: number) => {
      if (!pausedRef.current) elapsed += dt / 1000;
      const rgb = PALETTE[curRef.current];
      if (!gl || !timeUniform || !colorUniform) {
        art.style.background = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
        return;
      }
      gl.uniform1f(timeUniform, elapsed);
      gl.uniform3f(colorUniform, rgb[0] / 255, rgb[1] / 255, rgb[2] / 255);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    gsap.ticker.add(onTick);
    return () => {
      gsap.ticker.remove(onTick);
    };
  }, []);

  // Initialize first scene & clean up timeline on unmount
  useEffect(() => {
    showScene(0);
    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
      const scenes = sceneRefs.current.filter(Boolean) as HTMLElement[];
      scenes.forEach((scene) => {
        const q = gsap.utils.selector(scene);
        const targets = q(
          ".l, .crave-r-logo, .crave-r-sub, .crave-r-fast, .crave-r-tape, .crave-r-tape div, .crave-r-ask, .crave-r-kit, .crave-r-dish, .crave-r-dish img, .crave-r-dish figcaption, .crave-r-big, .crave-r-s2 p, .crave-r-s2 h4, .crave-r-coupon, .crave-r-cta, .crave-r-s3 h4, .crave-r-tk, .crave-r-end"
        );
        gsap.killTweensOf(targets);
        gsap.set(targets, { clearProps: "transform,opacity,clipPath" });
      });
    };
  }, [showScene]);

  // GSAP ScrollTrigger scroll choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const showcase = showcaseRef.current;
    const meta = metaRef.current;
    const vp = viewportRef.current;
    if (!showcase || !meta || !vp) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 851px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 850px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop } = context.conditions ?? {};

        gsap.from(meta.children, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: showcase,
            start: "top 82%",
            once: true,
          },
        });

        if (desktop) {
          gsap.fromTo(
            vp,
            { y: 44, scale: 0.92, opacity: 0.65 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: showcase,
                start: "top 88%",
                end: "center center",
                scrub: 0.65,
              },
            }
          );

          ScrollTrigger.create({
            trigger: showcase,
            start: "center center",
            end: "+=1400",
            pin: true,
            pinSpacing: true,
            refreshPriority: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const bucket = Math.min(
                REEL_SCENES.length - 1,
                Math.floor(self.progress * REEL_SCENES.length)
              );
              if (bucket !== scrollBucketRef.current) {
                showScene(bucket);
              }
            },
          });

          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        } else {
          gsap.fromTo(
            vp,
            { y: 40, scale: 0.93, opacity: 0.75 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: vp,
                start: "top 88%",
                end: "center 55%",
                scrub: 0.6,
              },
            }
          );
        }
      }
    );

    return () => mm.revert();
  }, [showScene]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") showScene(curRef.current + 1);
    if (e.key === "ArrowLeft") showScene(curRef.current - 1);
    if (e.key === "r" || e.key === "R") showScene(0);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="crave-promo-heading"
      onKeyDown={handleKeyDown}
    >
      <h2 id="crave-promo-heading">9:16 promo reel</h2>

      <div ref={showcaseRef} className="card crave-reel-showcase">
        <div ref={metaRef} className="crave-reel-meta">
          <h3>Motion launch campaign</h3>
          <p>
            A vertical 9:16 launch reel combining a custom WebGL sunburst shader,
            variable Bricolage Grotesque typography, clip-path dish reveals, and a
            stepped SVG delivery receipt—scroll to scrub across all four scenes.
          </p>

          <div className="crave-reel-scene-list" role="tablist" aria-label="Jump to reel scene">
            {REEL_SCENES.map((scene) => {
              const isActive = current === scene.index;
              return (
                <button
                  key={scene.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`crave-reel-scene-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => showScene(scene.index)}
                >
                  <strong>{scene.title}</strong>
                  <span>{scene.detail}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="crave-reel-stage">
          <div ref={viewportRef} className="crave-reel-viewport">
            <div ref={artboardRef} className="crave-reel-artboard" aria-label="Crave 9:16 Promo Reel">
              <canvas ref={glCanvasRef} width={780} height={1386} />

              {/* SCENE 0: Crave Launch */}
              <section
                ref={(el) => {
                  sceneRefs.current[0] = el;
                }}
                className="crave-r-s"
              >
                <img
                  className="crave-r-logo"
                  src="/mobile/crave/crave-logo.png"
                  alt="Crave logo"
                />
                <h4 className="crave-r-hero-word">
                  {["C", "r", "a", "v", "e"].map((ch, idx) => (
                    <span key={idx} className="l">
                      {ch}
                    </span>
                  ))}
                </h4>
                <p className="crave-r-sub">Fresh from Brooklyn’s craft kitchens.</p>
                <div className="crave-r-tape">
                  <div>
                    Classic Margherita DOP ✦ Harvest Bowl ✦ Smash Burger ✦ Butter Chicken ✦
                    Classic Margherita DOP ✦ Harvest Bowl ✦ Smash Burger ✦ Butter Chicken
                  </div>
                </div>
                <p className="crave-r-fast">⚡ Delivered in 15–20 mins</p>
              </section>

              {/* SCENE 1: Featured Dishes */}
              <section
                ref={(el) => {
                  sceneRefs.current[1] = el;
                }}
                className="crave-r-s"
              >
                <h4 className="crave-r-ask">What are you craving today?</h4>
                {FEATURED_DISHES.map((dish) => (
                  <figure key={dish.name} className="crave-r-dish">
                    <img src={dish.src} alt={dish.alt} />
                    <figcaption>
                      <b>{dish.name}</b>
                      <span>{dish.price}</span>
                    </figcaption>
                  </figure>
                ))}
                <div className="crave-r-kit">40+ Brooklyn kitchens</div>
              </section>

              {/* SCENE 2: CRAVE30 Offer */}
              <section
                ref={(el) => {
                  sceneRefs.current[2] = el;
                }}
                className="crave-r-s crave-r-s2"
              >
                <p>A little something on us</p>
                <div className="crave-r-big">
                  <span ref={numRef}>30</span>
                  <small>%</small>
                </div>
                <h4 className="crave-r-s2-title">off your first order</h4>
                <div className="crave-r-coupon">
                  Use code<b>CRAVE30</b>
                </div>
                <div className="crave-r-cta">Order now on Crave →</div>
              </section>

              {/* SCENE 3: Live Tracking */}
              <section
                ref={(el) => {
                  sceneRefs.current[3] = el;
                }}
                className="crave-r-s crave-r-s3"
              >
                <h4 className="crave-r-s3-title">From kitchen to doorstep, live.</h4>
                <div className="crave-r-tk">
                  <div className="crave-r-row">
                    <span>#CRV-8298</span>
                    <span>On the way</span>
                  </div>
                  <h3>Marlow &amp; Sons</h3>
                  <svg viewBox="0 0 280 120" fill="none" aria-hidden="true">
                    <path
                      ref={routeRef}
                      d="M10 100C70 100 50 20 130 40S200 110 270 20"
                      stroke="#E8341C"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <circle cx="10" cy="100" r="9" fill="#2A0F24" />
                    <circle cx="270" cy="20" r="9" fill="#2A0F24" />
                    <circle
                      ref={bikeRef}
                      r="13"
                      fill="#FFD447"
                      stroke="#2A0F24"
                      strokeWidth="4"
                    />
                  </svg>
                  <div className="crave-r-row">
                    <span>Jordan R.</span>
                    <span ref={etaRef}>14 min</span>
                  </div>
                  <div className="crave-r-row">
                    <span>E-bike · 0.6 mi away</span>
                  </div>
                </div>
                <p className="crave-r-end">Crave · Brooklyn</p>
              </section>

              {/* Top Progress Bars & Pause Button */}
              <div className="crave-r-ui">
                {REEL_SCENES.map((scene) => (
                  <button
                    key={scene.index}
                    type="button"
                    aria-label={`Scene ${scene.index + 1}: ${scene.label}`}
                    className="crave-r-bar"
                    onClick={() => showScene(scene.index)}
                  >
                    <i
                      ref={(el) => {
                        barFillRefs.current[scene.index] = el;
                      }}
                    />
                  </button>
                ))}
                <button
                  type="button"
                  className="crave-r-pause"
                  aria-label={isPaused ? "Play reel" : "Pause reel"}
                  onClick={togglePause}
                >
                  {isPaused ? "▶" : "❚❚"}
                </button>
              </div>

              {/* Tap Prev / Next Zones */}
              <button
                type="button"
                aria-label="Previous scene"
                className="crave-r-tap crave-r-tap-prev"
                onClick={() => showScene(curRef.current - 1)}
              />
              <button
                type="button"
                aria-label="Next scene"
                className="crave-r-tap crave-r-tap-next"
                onClick={() => showScene(curRef.current + 1)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
