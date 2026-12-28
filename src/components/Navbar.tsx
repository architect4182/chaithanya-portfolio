"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import PremiumButton from "./PremiumButton";

interface NavbarProps {
  variant?: "light" | "dark";
}

const PROJECT_OPTIONS = [
  { label: "Web", sub: "From pixels to platforms", href: "/projects" },
  { label: "Mobile", sub: "From pocket to platform", href: "/mobile-apps" },
] as const;

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";

const MoonIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
  </svg>
);

const SunIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4.5" />
    <line x1="12" y1="2" x2="12" y2="4.2" />
    <line x1="12" y1="19.8" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="6.5" y2="6.5" />
    <line x1="17.5" y1="17.5" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="4.2" y2="12" />
    <line x1="19.8" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="6.5" y2="17.5" />
    <line x1="17.5" y1="6.5" x2="19.07" y2="4.93" />
  </svg>
);

export default function Navbar({ variant = "dark" }: NavbarProps) {
  const pathname = usePathname();
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const menuWrapRef = useRef<HTMLDivElement>(null);
  const switchRef = useRef<HTMLButtonElement>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setProjectsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(!document.documentElement.classList.contains("theme-light"));
    };
    syncTheme();
    window.addEventListener(THEME_EVENT, syncTheme);
    window.addEventListener("storage", syncTheme);
    return () => {
      window.removeEventListener(THEME_EVENT, syncTheme);
      window.removeEventListener("storage", syncTheme);
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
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
      setIsDark(nextDark);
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

  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target as Node)) {
        setProjectsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProjectsOpen(false);
    };
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className={`site-header site-header-${variant}`}>
      <Link href="/" className="site-header-brand">
        <b>Chaithanya Pedhagali</b>
      </Link>

      <nav aria-label="Main navigation">
        <Link href="/#about" onClick={() => setProjectsOpen(false)}>
          About
        </Link>

        <div className="site-projects-wrap" ref={menuWrapRef}>
          <button
            type="button"
            className="site-nav-trigger"
            aria-expanded={projectsOpen}
            aria-haspopup="menu"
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

          {projectsOpen && (
            <div className="site-projects-menu" role="menu">
              {PROJECT_OPTIONS.map((opt) => (
                <Link
                  key={opt.href}
                  href={opt.href}
                  role="menuitem"
                  className="site-projects-item"
                  onClick={() => setProjectsOpen(false)}
                >
                  <b>{opt.label}</b>
                  <span>{opt.sub}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <button
          ref={switchRef}
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={isDark ? "Dark mode enabled, switch to light mode" : "Light mode enabled, switch to dark mode"}
          title={isDark ? "Dark mode: On" : "Dark mode: Off"}
          className={`ios-theme-switch${isDark ? " is-dark" : ""}`}
          onClick={toggleTheme}
        >
          <span className="ios-theme-thumb" aria-hidden="true">
            {isDark ? <MoonIcon key="moon" /> : <SunIcon key="sun" />}
          </span>
        </button>

        <PremiumButton
          href="mailto:chaithanya.pr41@gmail.com"
          ariaLabel="Get in touch via email"
        >
          Get in touch
        </PremiumButton>
      </nav>
    </header>
  );
}
