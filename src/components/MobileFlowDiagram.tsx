"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { AppScreenSpec, MobileAppProject } from "@/data/mobileApps";
import PrototypeWireframe from "./PrototypeWireframe";

interface FlowEdgeSpec {
  id: string;
  from: string;
  to: string;
  fromX: number; // % of screen frame width
  fromY: number; // % of screen frame height
  toX: number; // % of screen frame width
  toY: number; // % of screen frame height
  arc: "adjacent" | "over" | "under";
  laneOffset?: number;
  trigger: string;
  transition: string;
  primary?: boolean;
}

interface FrameVisualMeta {
  /** Slightly taller proportion for long scrollable screens (like Figma prototype frames) */
  tall?: boolean;
  /** Vertical baseline lift (px) matching Figma staggered prototype artboards */
  lift: number;
}

const FRAME_VISUALS: Record<string, Record<string, FrameVisualMeta>> = {
  kyro: {
    home: { lift: 10 },
    cards: { lift: 0 },
    "card-details": { tall: true, lift: 18 },
    activity: { lift: 4 },
    profile: { tall: true, lift: 12 },
  },
  crave: {
    home: { lift: 6 },
    explore: { lift: 16 },
    restaurant: { tall: true, lift: 0 },
    cart: { lift: 22 },
    checkout: { tall: true, lift: 8 },
    confirmation: { lift: 24 },
    tracking: { tall: true, lift: 4 },
    orders: { lift: 16 },
    profile: { tall: true, lift: 10 },
  },
};

const FLOW_EDGES: Record<"kyro" | "crave", FlowEdgeSpec[]> = {
  kyro: [
    {
      id: "kyro-home-cards",
      from: "home",
      to: "cards",
      fromX: 92,
      fromY: 46,
      toX: 4,
      toY: 36,
      arc: "adjacent",
      trigger: 'On Tap · "Card deck"',
      transition: "Navigate → Cards Vault",
      primary: true,
    },
    {
      id: "kyro-home-details",
      from: "home",
      to: "card-details",
      fromX: 48,
      fromY: 62,
      toX: 28,
      toY: 3,
      arc: "over",
      laneOffset: 44,
      trigger: 'On Tap · "Freeze" quick action',
      transition: "Push (ios_from_right) → Card Details",
      primary: true,
    },
    {
      id: "kyro-home-activity",
      from: "home",
      to: "activity",
      fromX: 78,
      fromY: 84,
      toX: 26,
      toY: 96,
      arc: "under",
      laneOffset: 48,
      trigger: 'On Tap · "See all transactions"',
      transition: "Tab Switch → Activity Ledger",
    },
    {
      id: "kyro-home-profile",
      from: "home",
      to: "profile",
      fromX: 88,
      fromY: 11,
      toX: 28,
      toY: 3,
      arc: "over",
      laneOffset: 76,
      trigger: "On Tap · Profile Avatar",
      transition: "Navigate → Account & Security",
    },
    {
      id: "kyro-cards-details",
      from: "cards",
      to: "card-details",
      fromX: 92,
      fromY: 36,
      toX: 4,
      toY: 32,
      arc: "adjacent",
      trigger: 'On Tap · "Amex Reserve Card"',
      transition: "Push (ios_from_right) → Card Controls",
      primary: true,
    },
    {
      id: "kyro-details-activity",
      from: "card-details",
      to: "activity",
      fromX: 92,
      fromY: 50,
      toX: 4,
      toY: 42,
      arc: "adjacent",
      trigger: 'On Tap · "Monthly Limit Bar"',
      transition: "Filter Spend → Activity Ledger",
      primary: true,
    },
    {
      id: "kyro-activity-details",
      from: "activity",
      to: "card-details",
      fromX: 8,
      fromY: 66,
      toX: 92,
      toY: 74,
      arc: "adjacent",
      trigger: 'On Tap · "Card ••7821 Badge"',
      transition: "Inspect Card → Card Controls",
    },
    {
      id: "kyro-activity-profile",
      from: "activity",
      to: "profile",
      fromX: 92,
      fromY: 92,
      toX: 4,
      toY: 92,
      arc: "adjacent",
      trigger: "FloatingTabBar → Profile",
      transition: "Tab Switch → Profile & Preferences",
      primary: true,
    },
    {
      id: "kyro-cards-home",
      from: "cards",
      to: "home",
      fromX: 24,
      fromY: 94,
      toX: 74,
      toY: 96,
      arc: "under",
      laneOffset: 26,
      trigger: "FloatingTabBar → Home",
      transition: "Return Tab → Home Dashboard",
    },
  ],
  crave: [
    {
      id: "crave-home-explore",
      from: "home",
      to: "explore",
      fromX: 92,
      fromY: 22,
      toX: 4,
      toY: 22,
      arc: "adjacent",
      trigger: "On Tap · Search / Cuisine Chip",
      transition: "Tab Navigate → Explore Kitchens",
      primary: true,
    },
    {
      id: "crave-home-restaurant",
      from: "home",
      to: "restaurant",
      fromX: 74,
      fromY: 54,
      toX: 28,
      toY: 3,
      arc: "over",
      laneOffset: 42,
      trigger: 'On Tap · "Featured Restaurant Card"',
      transition: "Push Route → restaurant/[id]",
    },
    {
      id: "crave-home-tracking",
      from: "home",
      to: "tracking",
      fromX: 66,
      fromY: 84,
      toX: 28,
      toY: 3,
      arc: "over",
      laneOffset: 76,
      trigger: 'On Tap · "14 min away" Live Pill',
      transition: "Deep Link → order-tracking/[id]",
    },
    {
      id: "crave-explore-restaurant",
      from: "explore",
      to: "restaurant",
      fromX: 92,
      fromY: 52,
      toX: 4,
      toY: 44,
      arc: "adjacent",
      trigger: 'On Tap · "Marlow & Sons"',
      transition: "Push Storefront → Restaurant Menu",
      primary: true,
    },
    {
      id: "crave-explore-cart",
      from: "explore",
      to: "cart",
      fromX: 88,
      fromY: 11,
      toX: 28,
      toY: 3,
      arc: "over",
      laneOffset: 46,
      trigger: "On Tap · Header Cart Badge",
      transition: "Open Basket → Your Cart",
    },
    {
      id: "crave-restaurant-cart",
      from: "restaurant",
      to: "cart",
      fromX: 92,
      fromY: 64,
      toX: 4,
      toY: 52,
      arc: "adjacent",
      trigger: 'On Tap · "+ ADD" & Basket Bar',
      transition: "Push Route → Your Cart",
      primary: true,
    },
    {
      id: "crave-cart-checkout",
      from: "cart",
      to: "checkout",
      fromX: 92,
      fromY: 88,
      toX: 4,
      toY: 82,
      arc: "adjacent",
      trigger: 'On Tap · "Proceed to Checkout"',
      transition: "Push Route → Checkout",
      primary: true,
    },
    {
      id: "crave-checkout-confirmation",
      from: "checkout",
      to: "confirmation",
      fromX: 92,
      fromY: 86,
      toX: 4,
      toY: 52,
      arc: "adjacent",
      trigger: 'On Tap · "Place Order • $32.55"',
      transition: "Replace Stack → Order Confirmed",
      primary: true,
    },
    {
      id: "crave-confirmation-tracking",
      from: "confirmation",
      to: "tracking",
      fromX: 92,
      fromY: 46,
      toX: 4,
      toY: 42,
      arc: "adjacent",
      trigger: 'On Tap · "Track live order"',
      transition: "Navigate → Live Tracking",
      primary: true,
    },
    {
      id: "crave-tracking-orders",
      from: "tracking",
      to: "orders",
      fromX: 92,
      fromY: 58,
      toX: 4,
      toY: 48,
      arc: "adjacent",
      trigger: 'On Tap · "All active orders"',
      transition: "Tab Switch → My Orders",
      primary: true,
    },
    {
      id: "crave-orders-cart",
      from: "orders",
      to: "cart",
      fromX: 66,
      fromY: 74,
      toX: 66,
      toY: 96,
      arc: "under",
      laneOffset: 46,
      trigger: 'On Tap · "Reorder Past Basket"',
      transition: "Hydrate Store → Your Cart",
    },
    {
      id: "crave-orders-profile",
      from: "orders",
      to: "profile",
      fromX: 92,
      fromY: 93,
      toX: 4,
      toY: 93,
      arc: "adjacent",
      trigger: "FloatingTabBar → Profile",
      transition: "Tab Switch → Green Club Profile",
    },
    {
      id: "crave-profile-tracking",
      from: "profile",
      to: "tracking",
      fromX: 26,
      fromY: 34,
      toX: 74,
      toY: 3,
      arc: "over",
      laneOffset: 54,
      trigger: 'On Tap · "Pinned #CRV-4821 Tracker"',
      transition: "Jump → Live Courier Milestones",
    },
    {
      id: "crave-profile-home",
      from: "profile",
      to: "home",
      fromX: 24,
      fromY: 94,
      toX: 28,
      toY: 96,
      arc: "under",
      laneOffset: 76,
      trigger: "FloatingTabBar → Home",
      transition: "Reset Tab → Home Discovery",
    },
  ],
};

interface ComputedWire extends FlowEdgeSpec {
  d: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  midX: number;
  midY: number;
}

interface MobileFlowDiagramProps {
  app: MobileAppProject;
}

export default function MobileFlowDiagram({
  app,
}: MobileFlowDiagramProps) {
  const screens = useMemo(() => app.screens, [app.screens]);
  const edges = useMemo(() => FLOW_EDGES[app.slug] ?? [], [app.slug]);

  const [activeScreenId, setActiveScreenId] = useState<string | null>(null);
  const [activeEdgeId, setActiveEdgeId] = useState<string | null>(null);
  const [wires, setWires] = useState<ComputedWire[]>([]);
  const [svgSize, setSvgSize] = useState({ width: 1200, height: 520 });

  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  }>({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const measureWires = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width === 0 || stageRect.height === 0) return;

    const rects: Record<
      string,
      { left: number; top: number; width: number; height: number; bottom: number }
    > = {};

    let minFrameTop = Infinity;
    let maxFrameBottom = -Infinity;

    screens.forEach((screen) => {
      const el = frameRefs.current[screen.id];
      if (!el) return;
      const r = el.getBoundingClientRect();
      const left = r.left - stageRect.left;
      const top = r.top - stageRect.top;
      const bottom = top + r.height;
      rects[screen.id] = {
        left,
        top,
        width: r.width,
        height: r.height,
        bottom,
      };
      if (top < minFrameTop) minFrameTop = top;
      if (bottom > maxFrameBottom) maxFrameBottom = bottom;
    });

    if (!Number.isFinite(minFrameTop)) minFrameTop = 60;
    if (!Number.isFinite(maxFrameBottom)) maxFrameBottom = stageRect.height - 60;

    const nextWires: ComputedWire[] = [];

    edges.forEach((edge) => {
      const fromR = rects[edge.from];
      const toR = rects[edge.to];
      if (!fromR || !toR) return;

      const x1 = fromR.left + (fromR.width * edge.fromX) / 100;
      const y1 = fromR.top + (fromR.height * edge.fromY) / 100;
      const x2 = toR.left + (toR.width * edge.toX) / 100;
      const y2 = toR.top + (toR.height * edge.toY) / 100;

      const dx = x2 - x1;
      const dir = dx >= 0 ? 1 : -1;
      let d = "";
      const midX = (x1 + x2) / 2;
      let midY = (y1 + y2) / 2;

      if (edge.arc === "over") {
        const lift = edge.laneOffset ?? 48;
        const apexY = Math.max(12, minFrameTop - lift);
        d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${apexY.toFixed(1)}, ${x2.toFixed(1)} ${apexY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        midY = apexY;
      } else if (edge.arc === "under") {
        const drop = edge.laneOffset ?? 44;
        const floorY = Math.min(stageRect.height - 12, maxFrameBottom + drop);
        d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${floorY.toFixed(1)}, ${x2.toFixed(1)} ${floorY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        midY = floorY;
      } else {
        const tension = Math.max(32, Math.min(110, Math.abs(dx) * 0.48));
        const c1x = x1 + dir * tension;
        const c2x = x2 - dir * tension;
        d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${y1.toFixed(1)}, ${c2x.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      }

      nextWires.push({
        ...edge,
        d,
        startX: x1,
        startY: y1,
        endX: x2,
        endY: y2,
        midX,
        midY,
      });
    });

    setSvgSize({
      width: Math.ceil(stageRect.width),
      height: Math.ceil(stageRect.height),
    });
    setWires(nextWires);
  }, [edges, screens]);

  useLayoutEffect(() => {
    measureWires();

    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver(() => {
      measureWires();
    });
    ro.observe(stage);

    const onResize = () => measureWires();
    window.addEventListener("resize", onResize);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [measureWires]);

  // Also refresh measurement once fonts load
  useEffect(() => {
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => measureWires());
    }
  }, [measureWires]);

  const activeEdge = useMemo(
    () => edges.find((e) => e.id === activeEdgeId) ?? null,
    [edges, activeEdgeId]
  );

  const screenNameById = useCallback(
    (id: string) => screens.find((s) => s.id === id)?.name ?? id,
    [screens]
  );

  const isWireHighlighted = (wire: ComputedWire) => {
    if (activeEdgeId) return wire.id === activeEdgeId;
    if (activeScreenId) {
      return wire.from === activeScreenId || wire.to === activeScreenId;
    }
    return false;
  };

  const hasFocusFilter = Boolean(activeEdgeId || activeScreenId);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const wrap = scrollWrapRef.current;
    if (!wrap) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: wrap.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const wrap = scrollWrapRef.current;
    const st = dragStateRef.current;
    if (!wrap || !st.active) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 4) st.moved = true;
    wrap.scrollLeft = st.scrollLeft - dx;
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  const handleFrameClick = (screen: AppScreenSpec) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    setActiveEdgeId(null);
    setActiveScreenId((prev) => (prev === screen.id ? null : screen.id));
  };

  return (
    <section
      className="cs-flow-section"
      aria-label={`${app.name} wireframe prototype flow`}
    >
      <div className="cs-flow-board">
        <div
          ref={scrollWrapRef}
          className={`cs-flow-viewport ${app.slug === "crave" ? "is-dense" : ""}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onClick={(e) => {
            if (
              !(e.target as HTMLElement).closest(
                ".cs-flow-frame-card, .cs-flow-wire-group"
              ) &&
              !dragStateRef.current.moved
            ) {
              setActiveScreenId(null);
              setActiveEdgeId(null);
            }
          }}
        >
          <div
            ref={stageRef}
            className={`cs-flow-stage ${app.slug === "crave" ? "is-dense" : ""}`}
          >
            {/* Dynamic Figma-style blue Bezier prototype connectors */}
            <svg
              className="cs-flow-svg"
              width={svgSize.width}
              height={svgSize.height}
              viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
              aria-hidden="true"
            >
              <defs>
                <marker
                  id={`flow-arrow-${app.slug}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6.5"
                  markerHeight="6.5"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 1.5 1.8 L 8.5 5 L 1.5 8.2 z"
                    fill="var(--flow-wire)"
                  />
                </marker>
                <marker
                  id={`flow-arrow-active-${app.slug}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7.5"
                  markerHeight="7.5"
                  orient="auto-start-reverse"
                >
                  <path
                    d="M 1.5 1.8 L 8.5 5 L 1.5 8.2 z"
                    fill="var(--flow-wire-active)"
                  />
                </marker>
              </defs>

              {wires.map((wire) => {
                const highlighted = isWireHighlighted(wire);
                const dimmed = hasFocusFilter && !highlighted;
                return (
                  <g
                    key={wire.id}
                    className={`cs-flow-wire-group ${
                      highlighted ? "is-active" : ""
                    } ${dimmed ? "is-dimmed" : ""} ${
                      wire.primary ? "is-primary" : ""
                    }`}
                    onClick={() => {
                      setActiveScreenId(null);
                      setActiveEdgeId((prev) =>
                        prev === wire.id ? null : wire.id
                      );
                    }}
                  >
                    <title>
                      {wire.trigger} ({wire.transition})
                    </title>
                    <path d={wire.d} className="cs-flow-wire-hit" />
                    <path
                      d={wire.d}
                      className="cs-flow-wire-path"
                      markerEnd={
                        highlighted
                          ? `url(#flow-arrow-active-${app.slug})`
                          : `url(#flow-arrow-${app.slug})`
                      }
                    />
                    <circle
                      cx={wire.startX}
                      cy={wire.startY}
                      r={highlighted ? 4.4 : 3.2}
                      className="cs-flow-wire-origin"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Staggered low-fi UX wireframe prototype artboards */}
            <div className="cs-flow-frames">
              {screens.map((screen, idx) => {
                const meta = FRAME_VISUALS[app.slug]?.[screen.id] ?? {
                  lift: 0,
                };
                const isSelected = activeScreenId === screen.id;
                const isConnected =
                  Boolean(activeEdgeId) &&
                  (activeEdge?.from === screen.id ||
                    activeEdge?.to === screen.id);
                const outgoingHotspots = edges.filter(
                  (e) => e.from === screen.id
                );

                return (
                  <div
                    key={screen.id}
                    className={`cs-flow-node ${meta.tall ? "is-tall" : ""} ${
                      isSelected ? "is-selected" : ""
                    } ${isConnected ? "is-connected" : ""}`}
                    style={
                      {
                        "--frame-lift": `${meta.lift}px`,
                      } as React.CSSProperties
                    }
                  >
                    <div className="cs-flow-frame-header">
                      {idx === 0 && (
                        <span className="cs-flow-home-badge" title="Starting screen">
                          ⌂
                        </span>
                      )}
                      <span className="cs-flow-frame-title">{screen.name}</span>
                    </div>

                    <div
                      ref={(el) => {
                        frameRefs.current[screen.id] = el;
                      }}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${screen.number} ${screen.name} wireframe in prototype flow`}
                      className="cs-flow-frame-card"
                      onClick={() => handleFrameClick(screen)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleFrameClick(screen);
                        }
                      }}
                    >
                      <PrototypeWireframe slug={app.slug} screenId={screen.id} />

                      {/* Interactive Figma hotspot pins anchored on wireframe controls */}
                      {outgoingHotspots.map((spot) => {
                        const isSpotActive = activeEdgeId === spot.id;
                        return (
                          <button
                            key={spot.id}
                            type="button"
                            className={`cs-flow-hotspot ${
                              isSpotActive ? "is-active" : ""
                            }`}
                            style={{
                              left: `${spot.fromX}%`,
                              top: `${spot.fromY}%`,
                            }}
                            title={`${spot.trigger} → ${screenNameById(spot.to)}`}
                            aria-label={`${spot.trigger} to ${screenNameById(spot.to)}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveScreenId(null);
                              setActiveEdgeId((prev) =>
                                prev === spot.id ? null : spot.id
                              );
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
