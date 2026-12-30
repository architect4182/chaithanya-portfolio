"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import PremiumButton from "./PremiumButton";

interface NavbarProps {
  variant?: "light" | "dark";
}

const PROJECT_OPTIONS = [
  { label: "Web", sub: "From pixels to platforms", href: "/projects" },
  { label: "Mobile", sub: "From pocket to platform", href: "/mobile-apps" },
  { label: "Motion Design", sub: "From still to motion", href: "/motion-design" },
] as const;

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getIsDarkSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return !document.documentElement.classList.contains("theme-light");
}

const emptySubscribe = () => () => {};

export default function Navbar({ variant = "dark" }: NavbarProps) {
  const [projectsOpen, setProjectsOpen] = useState(false);
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getIsDarkSnapshot,
    () => false
  );
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const menuRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const switchRef = useRef<HTMLButtonElement>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isClient || !menuRef.current) return;
    const menu = menuRef.current;
    const cols = gsap.utils.toArray<HTMLElement>(".projects-fs-col", menu);
    const labels = gsap.utils.toArray<HTMLElement>(".projects-fs-col b span", menu);

    const tl = gsap
      .timeline({ paused: true })
      .set(menu, { visibility: "visible" })
      .fromTo(
        cols,
        { yPercent: (i: number) => (i % 2 ? 100 : -100) },
        { yPercent: 0, duration: 0.8, stagger: 0.08, ease: "expo.inOut" }
      )
      .from(labels, { yPercent: 110, stagger: 0.08, duration: 0.5 }, 0.6);

    tlRef.current = tl;

    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, [isClient]);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      tl.progress(projectsOpen ? 1 : 0);
      return;
    }

    if (projectsOpen) {
      tl.timeScale(1).play();
    } else {
      tl.timeScale(1.8).reverse();
    }
  }, [projectsOpen]);

  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setProjectsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProjectsOpen(false);
    };
    const handlePopState = () => {
      setProjectsOpen(false);
    };

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKey);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKey);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    const applyTheme = () => {
      document.documentElement.classList.toggle("theme-light", !nextDark);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
      } catch {
        // Ignore storage failures in restricted contexts
      }
      window.dispatchEvent(new CustomEvent(THEME_EVENT));
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!reduceMotion && typeof doc.startViewTransition === "function") {
      const rect = switchRef.current?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(() => {
        applyTheme();
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 580,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
      return;
    }

    if (!reduceMotion) {
      document.documentElement.classList.add("theme-animating");
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      fallbackTimerRef.current = window.setTimeout(() => {
        document.documentElement.classList.remove("theme-animating");
        fallbackTimerRef.current = null;
      }, 520);
    }

    applyTheme();
  };

  return (
    <>
      <header className={`site-header site-header-${variant}`}>
        <Link href="/" className="site-header-brand">
          <b>Chaithanya Pedhagali</b>
        </Link>

        <nav aria-label="Main navigation">
          <Link href="/#about" onClick={() => setProjectsOpen(false)}>
            About
          </Link>

          <div className="site-projects-wrap">
            <button
              ref={triggerRef}
              type="button"
              className="site-nav-trigger"
              aria-expanded={projectsOpen}
              aria-controls="projects-fullscreen-menu"
              onClick={() => setProjectsOpen((prev) => !prev)}
            >
              <span>Projects</span>
              <svg
                className={`site-nav-chevron${projectsOpen ? " is-open" : ""}`}
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>

          <button
            ref={switchRef}
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={
              isDark
                ? "Dark mode enabled, switch to light mode"
                : "Light mode enabled, switch to dark mode"
            }
            title={isDark ? "Dark mode: On" : "Dark mode: Off"}
            className={`half-theme-switch${isDark ? " is-dark" : ""}`}
            onClick={toggleTheme}
          />

          <PremiumButton
            href="mailto:chaithanya.pr41@gmail.com"
            ariaLabel="Get in touch via email"
          >
            Get in touch
          </PremiumButton>
        </nav>
      </header>

      {isClient &&
        createPortal(
          <div
            ref={menuRef}
            id="projects-fullscreen-menu"
            className={`projects-fs-menu${projectsOpen ? " is-open" : ""}`}
            aria-hidden={!projectsOpen}
            role="dialog"
            aria-label="Projects navigation"
          >
            <button
              type="button"
              className="projects-fs-close"
              aria-label="Close projects menu"
              tabIndex={projectsOpen ? undefined : -1}
              onClick={() => setProjectsOpen(false)}
            >
              <span>Projects</span>
              <span aria-hidden="true">▴</span>
            </button>

            {PROJECT_OPTIONS.map((opt) => (
              <Link
                key={opt.href}
                href={opt.href}
                className="projects-fs-col"
                tabIndex={projectsOpen ? undefined : -1}
                onClick={() => setProjectsOpen(false)}
              >
                <b>
                  <span>{opt.label}</span>
                </b>
                <small>{opt.sub}</small>
              </Link>
            ))}
          </div>,
          document.body
        )}
    </>
  );
}
