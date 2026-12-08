"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import PremiumButton from "./PremiumButton";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <motion.header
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
              (item.href === "/projects" && pathname === "/projects");
            const showPill = hovered ? hovered === item.href : isActive;

            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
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
            (item.href === "/projects" && pathname === "/projects");

          return (
            <Link
              key={item.href}
              href={item.href}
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
    </motion.header>
  );
}
