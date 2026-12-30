"use client";

import { useState, useEffect, useRef, useSyncExternalStore, Fragment } from "react";
import { usePathname } from "next/navigation";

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

function getIsDarkServerSnapshot(): boolean {
  return false;
}

interface DockItem {
  id: string;
  name: string;
  href: string;
  target?: "_blank";
  icon: React.ReactNode;
}

const DOCK_ITEMS: DockItem[] = [
  {
    id: "home",
    name: "Home",
    href: "/",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/architect4182",
    target: "_blank",
    icon: (
      <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/pchaithanyareddy/",
    target: "_blank",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    id: "behance",
    name: "Behance",
    href: "https://www.behance.net/chaithanyapedhagali",
    target: "_blank",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z" />
      </svg>
    ),
  },
  {
    id: "resume",
    name: "Résumé",
    href: "/resume.pdf",
    target: "_blank",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    id: "email",
    name: "Email",
    href: "mailto:chaithanya.pr41@gmail.com",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

export default function FloatingDock() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isPastHero, setIsPastHero] = useState(!isHomePage);
  const [isInContact, setIsInContact] = useState(false);
  const [isMorphing, setIsMorphing] = useState(false);
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getIsDarkSnapshot,
    getIsDarkServerSnapshot
  );
  const prevInContactRef = useRef(false);
  const themeBtnRef = useRef<HTMLButtonElement>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (prevInContactRef.current === isInContact) return;
    prevInContactRef.current = isInContact;
    setIsMorphing(true);
    const timer = window.setTimeout(() => setIsMorphing(false), 520);
    return () => window.clearTimeout(timer);
  }, [isInContact]);

  useEffect(() => {
    if (!isHomePage) {
      setIsPastHero(true);
      setIsInContact(false);
      return;
    }

    const observers: IntersectionObserver[] = [];

    const heroEl = document.querySelector(".hero-wrapper");
    if (heroEl) {
      setIsPastHero(false);
      const heroObserver = new IntersectionObserver(
        ([entry]) => {
          setIsPastHero(!entry.isIntersecting);
        },
        {
          threshold: 0.2,
        }
      );
      heroObserver.observe(heroEl);
      observers.push(heroObserver);
    } else {
      const handleScroll = () => {
        setIsPastHero(window.scrollY > window.innerHeight * 0.7);
      };
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }

    const contactEl = document.getElementById("contact");
    if (contactEl) {
      const contactObserver = new IntersectionObserver(
        ([entry]) => {
          setIsInContact(entry.isIntersecting);
        },
        {
          threshold: 0,
          rootMargin: "0px 0px -28% 0px",
        }
      );
      contactObserver.observe(contactEl);
      observers.push(contactObserver);
    } else {
      setIsInContact(false);
    }

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [isHomePage]);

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
      const rect = themeBtnRef.current?.getBoundingClientRect();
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

  const isVisible = !isHomePage || isPastHero;

  return (
    <div
      className={`liquid-dock-wrap ${isVisible ? "is-visible" : ""}`}
      aria-hidden={!isVisible}
    >
      <nav
        className={`liquid-dock ${isInContact ? "is-compact" : ""} ${
          isMorphing ? "is-morphing" : ""
        }`}
        aria-label="Main"
      >
        {DOCK_ITEMS.map((item) => {
          const isItemHidden = isInContact && item.id !== "home";
          const hiddenClass = isItemHidden ? "is-hidden" : undefined;

          return (
            <Fragment key={item.id}>
              {item.id === "github" || item.id === "resume" ? (
                <i
                  className={isItemHidden ? "sep is-hidden" : "sep"}
                  aria-hidden="true"
                />
              ) : null}
              <a
                href={item.href}
                target={item.target}
                rel={item.target ? "noopener noreferrer" : undefined}
                aria-label={item.name}
                aria-hidden={isItemHidden || undefined}
                tabIndex={!isVisible || isItemHidden ? -1 : undefined}
                className={hiddenClass}
                onClick={(e) => {
                  if (isItemHidden) {
                    e.preventDefault();
                    return;
                  }
                  if (isHomePage && item.id === "home") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
              >
                {item.icon}
                <span>{item.name}</span>
              </a>
            </Fragment>
          );
        })}

        <i
          className={isInContact ? "sep is-hidden" : "sep"}
          aria-hidden="true"
        />
        <button
          ref={themeBtnRef}
          type="button"
          className={isInContact ? "dock-theme-btn is-hidden" : "dock-theme-btn"}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDark}
          aria-hidden={isInContact || undefined}
          tabIndex={!isVisible || isInContact ? -1 : undefined}
          onClick={toggleTheme}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            className={isDark ? "dock-orb is-dark" : "dock-orb"}
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" />
          </svg>
          <span>{isDark ? "Light" : "Dark"}</span>
        </button>
      </nav>
    </div>
  );
}
