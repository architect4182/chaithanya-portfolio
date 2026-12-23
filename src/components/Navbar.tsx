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

export default function Navbar({ variant = "dark" }: NavbarProps) {
  const pathname = usePathname();
  const [projectsOpen, setProjectsOpen] = useState(false);
  const menuWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setProjectsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target as Node)) {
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
            Projects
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
