"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface VenomGeo {
  cx: number;
  cy: number;
  hw: number;
  hh: number;
}

interface LetsCollabButtonProps {
  label?: string;
  href?: string;
  speedTest?: boolean;
}

export default function LetsCollabButton({
  label = "let’s collab",
  href = "/#contact",
  speedTest = false,
}: LetsCollabButtonProps) {
  const pathname = usePathname();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const hitRef = useRef<HTMLAnchorElement>(null);
  const hiddenRef = useRef(false);
  const onHideRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const hit = hitRef.current;
    if (!frame || !hit) return;

    const root = document.documentElement;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const wideEnough = window.innerWidth > 900;

    let geo: VenomGeo | null = null;
    let ready = false;
    let rect: DOMRect | null = null;
    let readyTimer: number | null = null;
    let loadTimer: number | null = null;
    let idleId: number | null = null;
    let moveRaf: number | null = null;
    let lastClientX = 0;
    let lastClientY = 0;
    let lastPointerType = "mouse";
    let wasNearFrame = false;

    const gpuFastEnough = () => {
      try {
        const w = frame.contentWindow as
          | (Window & {
              VenomButton?: {
                _debug: { paused: boolean; advance: (sec: number) => void };
              };
            })
          | null;
        const v = w?.VenomButton;
        const cv = w?.document.getElementById(
          "stage"
        ) as HTMLCanvasElement | null;
        if (!w || !v || !cv) return false;
        const probe = document
          .createElement("canvas")
          .getContext("2d", { willReadFrequently: true });
        if (!probe) return false;
        const sync = () => {
          probe.drawImage(cv, 0, 0, 1, 1);
          probe.getImageData(0, 0, 1, 1);
        };
        v._debug.paused = true;
        sync();
        const t: number[] = [];
        for (let i = 0; i < 5; i++) {
          const s = performance.now();
          v._debug.advance(1 / 240);
          sync();
          t.push(performance.now() - s);
        }
        v._debug.paused = false;
        t.sort((a, b) => a - b);
        return t[2] < 12;
      } catch {
        return false;
      }
    };

    const measure = () => {
      rect = frame.getBoundingClientRect();
    };

    const place = () => {
      if (!geo || !ready) return;
      measure();
      if (!rect) return;
      Object.assign(hit.style, {
        left: `${rect.left + geo.cx - geo.hw}px`,
        top: `${rect.top + geo.cy - geo.hh}px`,
        width: `${geo.hw * 2}px`,
        height: `${geo.hh * 2}px`,
      });
    };

    const clearPlacement = () => {
      hit.style.left = "";
      hit.style.top = "";
      hit.style.width = "";
      hit.style.height = "";
    };

    const sendRaw = (
      t: "move" | "down" | "up" | "leave" | "layout",
      clientX = 0,
      clientY = 0,
      pointerType = "mouse"
    ) => {
      if (!ready || !rect || !frame.contentWindow) return;
      frame.contentWindow.postMessage(
        {
          venom: "ptr",
          t,
          x: clientX - rect.left,
          y: clientY - rect.top,
          pt: pointerType,
        },
        "*"
      );
    };

    const isNearFrame = (clientX: number, clientY: number) => {
      if (!rect) measure();
      if (!rect) return false;
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      return x >= -120 && x <= rect.width + 120 && y >= -120 && y <= rect.height + 120;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (hiddenRef.current) return;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      lastPointerType = e.pointerType;

      if (moveRaf !== null) return;
      moveRaf = window.requestAnimationFrame(() => {
        moveRaf = null;
        if (hiddenRef.current || !ready || !rect) return;
        const near = isNearFrame(lastClientX, lastClientY);
        if (near) {
          wasNearFrame = true;
          sendRaw("move", lastClientX, lastClientY, lastPointerType);
        } else if (wasNearFrame) {
          wasNearFrame = false;
          sendRaw("leave");
        }
      });
    };

    const onPointerDown = (e: PointerEvent) => {
      if (hiddenRef.current || !isNearFrame(e.clientX, e.clientY)) return;
      sendRaw("down", e.clientX, e.clientY, e.pointerType);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (hiddenRef.current || (!wasNearFrame && !isNearFrame(e.clientX, e.clientY))) return;
      sendRaw("up", e.clientX, e.clientY, e.pointerType);
    };

    onHideRef.current = () => {
      wasNearFrame = false;
      root.classList.remove("venom-engaged");
      sendRaw("leave");
    };

    const onPointerLeave = () => {
      wasNearFrame = false;
      sendRaw("leave");
    };

    const onBlur = () => {
      wasNearFrame = false;
      sendRaw("leave");
    };

    const onResize = () => {
      if (window.innerWidth <= 900) {
        ready = false;
        root.classList.remove("goo-ready", "venom-engaged");
        clearPlacement();
        return;
      }
      measure();
      sendRaw("layout");
      place();
    };

    const onMessage = (m: MessageEvent) => {
      if (m.source !== frame.contentWindow || !m.data) return;
      const d = m.data as {
        venom?: string;
        cx?: number;
        cy?: number;
        hw?: number;
        hh?: number;
        on?: boolean;
      };
      if (
        d.venom === "layout" &&
        typeof d.cx === "number" &&
        typeof d.cy === "number" &&
        typeof d.hw === "number" &&
        typeof d.hh === "number"
      ) {
        geo = { cx: d.cx, cy: d.cy, hw: d.hw, hh: d.hh };
        place();
      }
      if (d.venom === "ready") {
        readyTimer = window.setTimeout(() => {
          if (speedTest && !gpuFastEnough()) {
            frame.remove();
            return;
          }
          ready = true;
          measure();
          root.classList.add("goo-ready");
          place();
        }, 400);
      }
      if (d.venom === "engaged") {
        root.classList.toggle("venom-engaged", !!d.on);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    root.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onBlur);
    window.addEventListener("resize", onResize);
    window.addEventListener("message", onMessage);

    if (finePointer && !reduceMotion && wideEnough) {
      const go = () => {
        frame.src = `/venom.html?label=${encodeURIComponent(label)}`;
      };
      loadTimer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) {
          idleId = window.requestIdleCallback(go, { timeout: 3000 });
        } else {
          go();
        }
      }, 650);
    }

    return () => {
      if (readyTimer !== null) window.clearTimeout(readyTimer);
      if (loadTimer !== null) window.clearTimeout(loadTimer);
      if (moveRaf !== null) window.cancelAnimationFrame(moveRaf);
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      root.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("message", onMessage);
      onHideRef.current = null;
      root.classList.remove("goo-ready", "venom-engaged");
      clearPlacement();
    };
  }, [label, speedTest]);

  // Hide Let's Collab button once Contact or Footer enters view
  useEffect(() => {
    const root = document.documentElement;
    const hit = hitRef.current;
    const visibleTargets = new Set<Element>();
    let observer: IntersectionObserver | null = null;

    const applyHidden = (nextHidden: boolean) => {
      hiddenRef.current = nextHidden;
      root.classList.toggle("collab-hidden", nextHidden);
      if (hit) {
        hit.tabIndex = nextHidden ? -1 : 0;
        if (nextHidden) {
          hit.setAttribute("aria-hidden", "true");
        } else {
          hit.removeAttribute("aria-hidden");
        }
      }
      if (nextHidden) {
        onHideRef.current?.();
      }
    };

    const rafId = window.requestAnimationFrame(() => {
      applyHidden(false);
      const targets = [
        document.getElementById("contact"),
        document.querySelector(".site-footer"),
      ].filter((el): el is HTMLElement => Boolean(el));

      if (targets.length === 0) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleTargets.add(entry.target);
            } else {
              visibleTargets.delete(entry.target);
            }
          });
          applyHidden(visibleTargets.size > 0);
        },
        {
          threshold: 0,
          rootMargin: "0px 0px -4% 0px",
        }
      );

      targets.forEach((el) => observer?.observe(el));
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      hiddenRef.current = false;
      root.classList.remove("collab-hidden");
      if (hit) {
        hit.tabIndex = 0;
        hit.removeAttribute("aria-hidden");
      }
    };
  }, [pathname]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("/#")) {
      const targetId = href.slice(2);
      const el = document.getElementById(targetId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <iframe
        ref={frameRef}
        className="venom-frame"
        id="venomFrame"
        title="Let's collab button"
        aria-hidden="true"
        tabIndex={-1}
      />
      <a
        ref={hitRef}
        className="venom-hit"
        id="venomHit"
        href={href}
        onClick={handleClick}
      >
        {label}
      </a>
    </>
  );
}
