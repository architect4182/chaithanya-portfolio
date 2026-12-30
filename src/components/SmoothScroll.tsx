"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Provides GSAP-ticker-synchronized smooth inertial scrolling (Lenis + ScrollTrigger)
 * and unified site-wide GSAP ScrollTrigger choreography across all routes.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const perfLite = document.documentElement.classList.contains("perf-lite");
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduced && !perfLite) {
      lenis = new Lenis({
        duration: 1.12,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.15,
        syncTouch: false,
      });

      lenisRef.current = lenis;
      (window as Window & { __portfolioLenis?: Lenis }).__portfolioLenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || (!href.startsWith("#") && !href.startsWith("/#"))) return;
      const id = href.replace(/^\/?#/, "");
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(el, { duration: 1.15, offset: -12 });
      } else {
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      }
      window.history.replaceState(null, "", `#${id}`);
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      if (tick) gsap.ticker.remove(tick);
      if (lenis) {
        lenis.destroy();
      }
      delete (window as Window & { __portfolioLenis?: Lenis }).__portfolioLenis;
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const raf = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash);
        if (target) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { duration: 1.0, offset: -12 });
          } else {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
      ScrollTrigger.refresh();
    });

    const fontsReady = document.fonts?.ready;
    let active = true;
    fontsReady?.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useLayoutEffect(() => {
    const perfLite = document.documentElement.classList.contains("perf-lite");
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const revealEach = (
        selector: string,
        fromVars: gsap.TweenVars = { y: 30, opacity: 0 },
        start = "top 88%"
      ) => {
        const els = gsap.utils.toArray<HTMLElement>(selector);
        els.forEach((el) => {
          gsap.from(el, {
            ...fromVars,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          });
        });
      };

      const revealBatch = (
        triggerSelector: string,
        itemSelector: string,
        stagger = 0.08,
        y = 28
      ) => {
        const container = document.querySelector<HTMLElement>(triggerSelector);
        if (!container) return;
        const items = gsap.utils.toArray<HTMLElement>(itemSelector, container);
        if (!items.length) return;

        gsap.from(items, {
          y,
          opacity: 0,
          duration: 0.72,
          stagger,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
          },
        });
      };

      // About section split & articles
      revealEach(".about-split header", { y: 24, opacity: 0 }, "top 86%");
      revealEach(".about-split article", { y: 36, opacity: 0 }, "top 88%");

      // Ecosystem dock
      revealEach(".eco h2, .eco .eco-tip", { y: 22, opacity: 0 }, "top 88%");
      revealBatch(".eco-dock", ".eco-btn", 0.035, 16);

      // Featured mobile work section
      revealEach(".work header", { y: 24, opacity: 0 }, "top 88%");
      revealBatch(".work .ex", "article", 0.14, 40);

      // Featured web projects sticky stack
      revealEach(".web header", { y: 24, opacity: 0 }, "top 88%");
      // /motion-design page cards
      revealBatch(".motion-page .motion-grid", ".motion-sample-card", 0.08, 28);
      const stickyWeb = window.matchMedia("(min-width: 901px)").matches;
      gsap.utils.toArray<HTMLElement>(".web article").forEach((card, idx, all) => {
        const inner = Array.from(card.children) as HTMLElement[];
        if (inner.length) {
          gsap.from(inner, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          });
        }

        if (stickyWeb && !perfLite && idx < all.length - 1) {
          gsap.to(card, {
            scale: 0.96,
            opacity: 0.88,
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: {
              trigger: all[idx + 1],
              start: "top 82%",
              end: "top 24%",
              scrub: true,
            },
          });
        }
      });

      // What I do accordion panels
      revealEach(".do h2", { y: 26, opacity: 0 }, "top 88%");
      revealBatch(".do .panels", "button", 0.055, 30);

      // Contact card
      revealEach(
        ".contact .card",
        { y: 34, scale: 0.985, opacity: 0 },
        "top 88%"
      );

      // /projects page filter toolbar
      revealEach(".all .bar", { y: 24, opacity: 0 }, "top 92%");

      // /mobile-apps showcase
      gsap.utils.toArray<HTMLElement>(".apps article").forEach((article) => {
        const parts = gsap.utils.toArray<HTMLElement>(".stage, .info", article);
        if (parts.length) {
          gsap.from(parts, {
            y: 34,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: article,
              start: "top 85%",
              once: true,
            },
          });
        }
        const img = article.querySelector<HTMLElement>(".stage .iphone-18-pm, .stage img");
        if (img && !perfLite && window.innerWidth > 700) {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: article,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      // Case studies (/mobile-apps/[slug]) — excluding dedicated GSAP sections (.cs-all-screens & #crave-reel-section)
      revealEach(".cs-main header.v", { y: 24, opacity: 0 }, "top 90%");
      revealBatch(".cs-main .g4", ".card", 0.08, 28);
      revealBatch(".cs-main .g2", ".card", 0.12, 30);
      revealEach(".cs-main .chips", { y: 20, opacity: 0 }, "top 90%");
      revealBatch(".cs-main .ex", "article", 0.09, 28);
      revealEach(".cs-main .scr:not(.cs-scr-managed)", { y: 28, opacity: 0 }, "top 88%");
      revealBatch(".cs-main .g3:not(.swatches-skip)", ".sw", 0.07, 24);
      revealEach(".cs-main .type", { y: 22, opacity: 0 }, "top 90%");
      revealBatch(".cs-main ol.g", "li", 0.09, 26);
      revealEach(".cs-main .next", { y: 30, scale: 0.985, opacity: 0 }, "top 90%");

      // Footer
      revealEach(".site-footer", { y: 18, opacity: 0 }, "top 95%");

      ScrollTrigger.sort();
    });

    return () => {
      mm.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
