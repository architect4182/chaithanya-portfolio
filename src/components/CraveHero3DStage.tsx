"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { AppScreenSpec, MobileAppProject } from "@/data/mobileApps";

interface CraveHero3DStageProps {
  appName: string;
  slug: MobileAppProject["slug"];
  screens: AppScreenSpec[];
}

interface FloatingLayerStyle {
  x: string;
  y: string;
  z: string;
  ry: string;
  rz: string;
  w: string;
  b: string;
  bl: string;
  d: string;
}

const FLOATING_LAYERS: FloatingLayerStyle[] = [
  {
    x: "0px",
    y: "12px",
    z: "70px",
    ry: "-12deg",
    rz: "-2deg",
    w: "224px",
    b: "1",
    bl: "0px",
    d: "0s",
  },
  {
    x: "136px",
    y: "-68px",
    z: "-35px",
    ry: "-18deg",
    rz: "8deg",
    w: "184px",
    b: "0.9",
    bl: "0px",
    d: "-2.3s",
  },
  {
    x: "-134px",
    y: "86px",
    z: "-55px",
    ry: "-6deg",
    rz: "-10deg",
    w: "180px",
    b: "0.88",
    bl: "0px",
    d: "-4.6s",
  },
  {
    x: "-122px",
    y: "-148px",
    z: "-165px",
    ry: "-15deg",
    rz: "-7deg",
    w: "158px",
    b: "0.64",
    bl: "1.5px",
    d: "0s",
  },
  {
    x: "132px",
    y: "146px",
    z: "-185px",
    ry: "-20deg",
    rz: "10deg",
    w: "156px",
    b: "0.6",
    bl: "1.8px",
    d: "0s",
  },
  {
    x: "26px",
    y: "-185px",
    z: "-260px",
    ry: "-10deg",
    rz: "4deg",
    w: "144px",
    b: "0.46",
    bl: "2.5px",
    d: "0s",
  },
];

const STAGE_SCREEN_ORDER: Record<MobileAppProject["slug"], number[]> = {
  crave: [0, 6, 2, 1, 3, 5],
  kyro: [0, 1, 2, 3, 4],
};

export default function CraveHero3DStage({
  appName,
  slug,
  screens,
}: CraveHero3DStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const world = worldRef.current;
    const hero = stage?.closest(".cs-hero-3d") as HTMLElement | null;
    if (!stage || !world || !hero) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const rotY = nx * 9;
      const rotX = -ny * 6;
      world.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    };

    const onPointerLeave = () => {
      world.style.transform = "";
    };

    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);

    return () => {
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const order = STAGE_SCREEN_ORDER[slug] ?? screens.map((_, idx) => idx);
  const visibleLayers = order
    .slice(0, FLOATING_LAYERS.length)
    .map((screenIdx, layerIdx) => {
      const screen = screens[screenIdx];
      const layer = FLOATING_LAYERS[layerIdx];
      return screen && layer ? { ...layer, screen } : null;
    })
    .filter((item): item is FloatingLayerStyle & { screen: AppScreenSpec } =>
      Boolean(item?.screen?.screenshotSrc)
    );

  return (
    <div ref={stageRef} className="cs-hero-stage" aria-hidden="true">
      <div ref={worldRef} className="cs-hero-world">
        {visibleLayers.map((layer) => {
          const style = {
            "--x": layer.x,
            "--y": layer.y,
            "--z": layer.z,
            "--ry": layer.ry,
            "--rz": layer.rz,
            "--w": layer.w,
            "--b": layer.b,
            "--bl": layer.bl,
            "--d": layer.d,
          } as CSSProperties;

          return (
            <div key={layer.screen.id} className="cs-hero-f" style={style}>
              <img
                src={layer.screen.screenshotSrc}
                alt={`${appName} — ${layer.screen.name}`}
                loading="eager"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
