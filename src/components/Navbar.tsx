"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PremiumButton from "./PremiumButton";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects", hasMenu: true },
];

const projectOptions = [
  { label: "Web Projects", sub: "From Pixels to Platforms", href: "/projects" },
  { label: "Mobile Apps", sub: "From Pocket to Platform", href: "/#mobile-apps" },
];

const ChevronDownIcon = ({ open }: { open: boolean }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{
      transform: open ? "rotate(180deg)" : "rotate(0deg)",
      transition: "transform 0.2s ease",
      opacity: 0.75,
    }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export default function Navbar() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const wrapperRef = useRef<HTMLElement>(null);

  const isProjectsActive = pathname === "/projects" || pathname.startsWith("/mobile-apps");

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setProjectsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProjectsOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <motion.header
      ref={wrapperRef}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="navbar-wrapper"
    >
      <div className="navbar">
        <Link href="/" className="logo" style={{ textDecoration: "none", color: "var(--text-white)" }}>
          Chaithanya Pedhagali<span style={{ color: "var(--accent-primary)" }}>.</span>
        </Link>

        <nav
          className="nav-links-glass"
          onMouseLeave={() => setHovered(null)}
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isActive =
              (item.href === "/" && pathname === "/") ||
              (item.hasMenu && isProjectsActive);
            const showPill = hovered ? hovered === item.href : (projectsOpen && item.hasMenu) || isActive;

            if (item.hasMenu) {
              return (
                <div key={item.href} className="nav-projects-trigger-wrap">
                  <button
                    type="button"
                    onClick={() => setProjectsOpen((prev) => !prev)}
                    onMouseEnter={() => setHovered(item.href)}
                    aria-expanded={projectsOpen}
                    aria-haspopup="menu"
                    className={`nav-pill-link nav-pill-btn ${isActive || projectsOpen ? "active" : ""}`}
                  >
                    {showPill && (
                      <motion.span
                        layoutId="nav-active-glass"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="nav-pill-indicator"
                      />
                    )}
                    <span className="nav-pill-inner">
                      {item.label}
                      <ChevronDownIcon open={projectsOpen} />
                    </span>
                  </button>

                  <AnimatePresence>
                    {projectsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.96 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="nav-projects-dropdown"
                        role="menu"
                      >
                        {projectOptions.map((opt) => (
                          <Link
                            key={opt.href}
                            href={opt.href}
                            role="menuitem"
                            onClick={() => setProjectsOpen(false)}
                            className="nav-dropdown-item"
                          >
                            <span className="nav-dropdown-title">{opt.label}</span>
                            <span className="nav-dropdown-sub">{opt.sub}</span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                onClick={() => setProjectsOpen(false)}
                className={`nav-pill-link ${isActive ? "active" : ""}`}
              >
                {showPill && (
                  <motion.span
                    layoutId="nav-active-glass"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="nav-pill-indicator"
                  />
                )}
                <span style={{ position: "relative", zIndex: 2 }}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="nav-cta">
          <PremiumButton href="/#contact" ariaLabel="Get in touch">
            Get in touch
          </PremiumButton>
        </div>
      </div>

      {/* Compact Mobile Navigation Pill Bar */}
      <nav className="mobile-nav-bar" aria-label="Mobile navigation">
        {navItems.map((item) => {
          const isActive =
            (item.href === "/" && pathname === "/") ||
            (item.hasMenu && isProjectsActive);

          if (item.hasMenu) {
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => setProjectsOpen((prev) => !prev)}
                aria-expanded={projectsOpen}
                aria-haspopup="menu"
                className={`mobile-nav-link nav-pill-btn ${isActive || projectsOpen ? "active" : ""}`}
              >
                {(isActive || projectsOpen) && (
                  <motion.span
                    layoutId="mobile-nav-glass"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="nav-pill-indicator"
                  />
                )}
                <span className="nav-pill-inner">
                  {item.label}
                  <ChevronDownIcon open={projectsOpen} />
                </span>
              </button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setProjectsOpen(false)}
              className={`mobile-nav-link ${isActive ? "active" : ""}`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-glass"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="nav-pill-indicator"
                />
              )}
              <span style={{ position: "relative", zIndex: 2 }}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile Dropdown Popover (rendered outside scroll container so it never clips) */}
      <AnimatePresence>
        {projectsOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mobile-projects-dropdown"
            role="menu"
          >
            {projectOptions.map((opt) => (
              <Link
                key={opt.href}
                href={opt.href}
                role="menuitem"
                onClick={() => setProjectsOpen(false)}
                className="nav-dropdown-item"
              >
                <span className="nav-dropdown-title">{opt.label}</span>
                <span className="nav-dropdown-sub">{opt.sub}</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
