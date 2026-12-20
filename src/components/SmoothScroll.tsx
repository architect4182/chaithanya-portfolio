"use client";

import { useEffect } from "react";

/**
 * Uses native 120Hz OS compositor scrolling for zero frame-latency wheel and touch physics,
 * with smooth in-page anchor navigation when clicking hash links.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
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
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  return <>{children}</>;
}
