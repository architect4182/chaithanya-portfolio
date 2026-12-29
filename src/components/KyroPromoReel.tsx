"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface KyroSceneMeta {
  index: number;
  label: string;
  title: string;
  detail: string;
}

const KYRO_SCENES: KyroSceneMeta[] = [
  {
    index: 0,
    label: "Money, in motion.",
    title: "01 · Money, in motion.",
    detail: "Letter-tracked KYRO identity, breathing violet aura, and floating wallet art.",
  },
  {
    index: 1,
    label: "Every card. One vault.",
    title: "02 · Every card. One vault.",
    detail: "Physical and virtual payment cards unveiled with screen-blended depth.",
  },
  {
    index: 2,
    label: "Total control. In a tap.",
    title: "03 · Total control. In a tap.",
    detail: "Animated Instant freeze and Zero FX toggles, monthly limit bar, and Card PIN.",
  },
  {
    index: 3,
    label: "Download KYRO",
    title: "04 · Download KYRO",
    detail: "3D-flipping KYRO shield emblem, iOS & Android availability, and launch CTA.",
  },
];

export default function KyroPromoReel() {
  const [current, setCurrent] = useState(0);
  const [replaySeed, setReplaySeed] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const curRef = useRef(0);
  const scrollBucketRef = useRef(0);

  const showScene = useCallback((index: number) => {
    const next = ((index % KYRO_SCENES.length) + KYRO_SCENES.length) % KYRO_SCENES.length;
    curRef.current = next;
    scrollBucketRef.current = next;
    setCurrent(next);
    setReplaySeed((s) => s + 1);
  }, []);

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
                KYRO_SCENES.length - 1,
                Math.floor(self.progress * KYRO_SCENES.length)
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

  const handleReelClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a") || target.closest("button.kyro-r-pause")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const goPrev = e.clientX - rect.left < rect.width / 3;
    showScene(goPrev ? curRef.current - 1 : curRef.current + 1);
  };

  const handleProgressEnd = (e: React.AnimationEvent<HTMLElement>, index: number) => {
    const pseudo = (e.nativeEvent as AnimationEvent & { pseudoElement?: string }).pseudoElement;
    if (pseudo === "::after" && index === current) {
      showScene(current + 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") showScene(curRef.current + 1);
    if (e.key === "ArrowLeft") showScene(curRef.current - 1);
    if (e.key === "r" || e.key === "R") showScene(0);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="kyro-promo-heading"
      onKeyDown={handleKeyDown}
    >
      <h2 id="kyro-promo-heading">9:16 promo reel</h2>

      <div ref={showcaseRef} className="card crave-reel-showcase kyro-reel-showcase">
        <div ref={metaRef} className="crave-reel-meta">
          <h3>Motion launch reel</h3>
          <p>
            A vertical 9:16 campaign reel combining letter-tracked display typography,
            screen-blended 3D wallet art, interactive freeze &amp; spend controls, and a
            rotating shield finale—scroll to scrub across all four scenes.
          </p>

          <div className="crave-reel-scene-list" role="tablist" aria-label="Jump to reel scene">
            {KYRO_SCENES.map((scene) => {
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
            <div
              className={`kyro-reel${isPaused ? " is-paused" : ""}`}
              aria-label="KYRO promo reel"
              onClick={handleReelClick}
            >
              <div className="kyro-r-prog">
                {KYRO_SCENES.map((scene) => {
                  const status =
                    scene.index < current
                      ? "done"
                      : scene.index === current
                        ? "now"
                        : "";
                  return (
                    <i
                      key={
                        scene.index === current
                          ? `bar-${scene.index}-${replaySeed}`
                          : `bar-${scene.index}`
                      }
                      className={status}
                      onAnimationEnd={(e) => handleProgressEnd(e, scene.index)}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                className="kyro-r-pause"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsPaused((prev) => !prev);
                }}
              >
                {isPaused ? "Play" : "Pause"}
              </button>

              {current === 0 && (
                <section key={`s0-${replaySeed}`} className="kyro-r-s is-on">
                  <div className="kyro-r-glow" />
                  <div className="kyro-r-logo">KYRO</div>
                  <p className="kyro-r-p">Money, in motion.</p>
                  <img
                    className="kyro-r-art"
                    src="/mobile/kyro/wallet-art.jpg"
                    alt="KYRO wallet app on a phone"
                  />
                </section>
              )}

              {current === 1 && (
                <section key={`s1-${replaySeed}`} className="kyro-r-s is-on">
                  <div className="kyro-r-glow" />
                  <h4 className="kyro-r-h">
                    Every card.
                    <br />
                    One vault.
                  </h4>
                  <p className="kyro-r-p">Physical and virtual, together.</p>
                  <img
                    className="kyro-r-art"
                    src="/mobile/kyro/cards-vault.jpg"
                    alt="A collection of payment cards"
                  />
                </section>
              )}

              {current === 2 && (
                <section key={`s2-${replaySeed}`} className="kyro-r-s is-on">
                  <div className="kyro-r-glow" />
                  <h4 className="kyro-r-h">
                    Total control.
                    <br />
                    In a tap.
                  </h4>
                  <div className="kyro-r-ui">
                    <div className="kyro-r-t" style={{ animationDelay: "0.4s" }}>
                      <span>
                        Instant freeze
                        <small>Lock your card in one tap</small>
                      </span>
                      <span className="kyro-r-sw" />
                    </div>
                    <div
                      className="kyro-r-t is-block"
                      style={{ animationDelay: "0.6s" }}
                    >
                      Monthly limit
                      <small>Amex Reserve · ₹38,400 of ₹1.5L</small>
                      <div className="kyro-r-bar">
                        <b />
                      </div>
                    </div>
                    <div className="kyro-r-t" style={{ animationDelay: "0.8s" }}>
                      <span>
                        Card PIN
                        <small>Change it any time</small>
                      </span>
                      <span>••••</span>
                    </div>
                    <div className="kyro-r-t" style={{ animationDelay: "1s" }}>
                      <span>
                        Zero FX
                        <small>International payments</small>
                      </span>
                      <span className="kyro-r-sw" />
                    </div>
                  </div>
                </section>
              )}

              {current === 3 && (
                <section key={`s3-${replaySeed}`} className="kyro-r-s is-on">
                  <div className="kyro-r-glow" />
                  <img
                    className="kyro-r-art kyro-r-coin"
                    src="/mobile/kyro/kyro-shield.jpg"
                    alt="KYRO shield logo"
                  />
                  <div className="kyro-r-logo">KYRO</div>
                  <p className="kyro-r-p">Money, in motion.</p>
                  <p className="kyro-r-p">Available on iOS and Android</p>
                  <a
                    className="kyro-r-cta"
                    href="https://kyro-liard.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download KYRO
                  </a>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
