"use client";

import React from "react";

interface PrototypeWireframeProps {
  slug: "kyro" | "crave";
  screenId: string;
}

function WfCrossBox({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div className={`wf-xbox ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="0" x2="100" y2="100" />
        <line x1="100" y1="0" x2="0" y2="100" />
      </svg>
      {label ? <span className="wf-xlabel">{label}</span> : null}
    </div>
  );
}

function WfTabBar({ active }: { active: number }) {
  return (
    <div className="wf-tabs" aria-hidden="true">
      {[0, 1, 2, 3].map((idx) => (
        <span
          key={idx}
          className={`wf-tab-dot ${idx === active ? "is-on" : ""}`}
        />
      ))}
    </div>
  );
}

export default function PrototypeWireframe({
  slug,
  screenId,
}: PrototypeWireframeProps) {
  return (
    <div
      className={`wf-screen wf-${slug}-${screenId}`}
      aria-hidden="true"
    >
      <div className="wf-status">
        <span>9:41</span>
        <span className="wf-status-dots">
          <i />
          <i />
        </span>
      </div>

      {slug === "kyro" ? (
        <KyroWireframeBody screenId={screenId} />
      ) : (
        <CraveWireframeBody screenId={screenId} />
      )}
    </div>
  );
}

function KyroWireframeBody({ screenId }: { screenId: string }) {
  switch (screenId) {
    case "home":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-brand-box">KYRO</span>
            <span className="wf-circle-sm" />
          </div>
          <div className="wf-card-block">
            <span className="wf-line w-45" />
            <span className="wf-hero-num">₹••,•••</span>
            <div className="wf-split">
              <div className="wf-mini-tile">
                <span className="wf-line w-60" />
                <span className="wf-line w-80 strong" />
              </div>
              <div className="wf-mini-tile">
                <span className="wf-line w-60" />
                <span className="wf-line w-80 strong" />
              </div>
            </div>
          </div>
          <div className="wf-virt-card">
            <div className="wf-card-top">
              <span className="wf-chip-sm" />
              <span className="wf-line w-35" />
            </div>
            <span className="wf-line w-70 strong" />
          </div>
          <div className="wf-pill-row">
            <span className="wf-pill flex-1">Freeze</span>
            <span className="wf-pill flex-1 is-solid">Details</span>
          </div>
          <div className="wf-action-grid">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="wf-action-item">
                <span className="wf-circle-md" />
                <span className="wf-line w-75" />
              </div>
            ))}
          </div>
          <div className="wf-row-list">
            <div className="wf-row">
              <span className="wf-circle-xs" />
              <span className="wf-line w-55" />
              <span className="wf-line w-20 ml-auto" />
            </div>
          </div>
          <WfTabBar active={0} />
        </div>
      );

    case "cards":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-title-bar">Cards</span>
            <span className="wf-pill is-solid">+ New</span>
          </div>
          <div className="wf-virt-card">
            <div className="wf-card-top">
              <span className="wf-chip-sm" />
              <span className="wf-line w-30" />
            </div>
            <span className="wf-line w-65" />
            <span className="wf-line w-40 strong" />
          </div>
          <div className="wf-virt-card is-alt">
            <div className="wf-card-top">
              <span className="wf-chip-sm" />
              <span className="wf-line w-25" />
            </div>
            <WfCrossBox className="wf-card-art" />
            <span className="wf-line w-55" />
          </div>
          <div className="wf-virt-card">
            <div className="wf-card-top">
              <span className="wf-chip-sm" />
              <span className="wf-line w-35" />
            </div>
            <span className="wf-line w-50" />
          </div>
          <WfTabBar active={1} />
        </div>
      );

    case "card-details":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-line w-15" />
            <span className="wf-title-bar">Amex Reserve</span>
            <span className="wf-circle-xs" />
          </div>
          <div className="wf-virt-card">
            <div className="wf-card-top">
              <span className="wf-chip-sm" />
              <span className="wf-line w-35" />
            </div>
            <span className="wf-line w-70 strong" />
          </div>
          <div className="wf-action-grid">
            {["Details", "Freeze", "Copy", "PIN"].map((label) => (
              <div key={label} className="wf-mini-tile is-center">
                <span className="wf-circle-xs" />
                <span className="wf-line w-70" />
              </div>
            ))}
          </div>
          <div className="wf-card-block">
            <div className="wf-row">
              <span className="wf-line w-45" />
              <span className="wf-line w-25 ml-auto strong" />
            </div>
            <div className="wf-progress">
              <span style={{ width: "42%" }} />
            </div>
          </div>
          <div className="wf-section-label">Controls</div>
          {[true, true, false, true].map((on, i) => (
            <div key={i} className="wf-row-box">
              <span className="wf-circle-xs" />
              <span className="wf-line w-55" />
              <span className={`wf-switch ${on ? "is-on" : ""}`} />
            </div>
          ))}
          <WfTabBar active={1} />
        </div>
      );

    case "activity":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-title-bar">Activity</span>
            <span className="wf-pill">Dec</span>
          </div>
          <div className="wf-split">
            <div className="wf-mini-tile">
              <span className="wf-line w-55" />
              <span className="wf-line w-85 strong" />
            </div>
            <div className="wf-mini-tile">
              <span className="wf-line w-55" />
              <span className="wf-line w-85 strong" />
            </div>
          </div>
          <div className="wf-input">Search merchant...</div>
          <div className="wf-pill-row">
            <span className="wf-pill is-solid">All</span>
            <span className="wf-pill">Exp</span>
            <span className="wf-pill">Inc</span>
            <span className="wf-pill">Card</span>
          </div>
          <div className="wf-section-label">Today</div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="wf-row-box">
              <span className="wf-circle-xs" />
              <div className="wf-col">
                <span className="wf-line w-65 strong" />
                <span className="wf-line w-45" />
              </div>
              <span className="wf-line w-20 ml-auto strong" />
            </div>
          ))}
          <WfTabBar active={2} />
        </div>
      );

    default:
      return (
        <div className="wf-body">
          <div className="wf-center-stack">
            <WfCrossBox className="wf-avatar-lg" />
            <span className="wf-line w-55 strong" />
            <span className="wf-pill">ID · KY-8492</span>
          </div>
          <div className="wf-section-label">Account</div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="wf-row-box">
              <span className="wf-circle-xs" />
              <span className="wf-line w-60" />
              <span className="wf-chevron">›</span>
            </div>
          ))}
          <div className="wf-section-label">Preferences</div>
          {[true, true, false].map((on, i) => (
            <div key={i} className="wf-row-box">
              <span className="wf-circle-xs" />
              <span className="wf-line w-50" />
              <span className={`wf-switch ${on ? "is-on" : ""}`} />
            </div>
          ))}
          <WfTabBar active={3} />
        </div>
      );
  }
}

function CraveWireframeBody({ screenId }: { screenId: string }) {
  switch (screenId) {
    case "home":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-line w-55 strong" />
            <span className="wf-circle-xs" />
          </div>
          <div className="wf-input">Search kitchens...</div>
          <div className="wf-action-grid">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="wf-action-item">
                <WfCrossBox className="wf-sq-sm" />
                <span className="wf-line w-70" />
              </div>
            ))}
          </div>
          <WfCrossBox className="wf-banner" label="Featured Dish" />
          <div className="wf-card-block">
            <span className="wf-line w-70 strong" />
            <span className="wf-line w-45" />
          </div>
          <div className="wf-pill is-solid wf-full-btn">Order 14 min away</div>
          <WfTabBar active={0} />
        </div>
      );

    case "explore":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-title-bar">Explore</span>
            <span className="wf-pill">Cart (2)</span>
          </div>
          <div className="wf-input">Search cuisines...</div>
          <div className="wf-pill-row">
            <span className="wf-pill is-solid">All</span>
            <span className="wf-pill">Veg</span>
            <span className="wf-pill">Fast</span>
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="wf-card-block">
              <WfCrossBox className="wf-img-md" />
              <div className="wf-row">
                <span className="wf-line w-60 strong" />
                <span className="wf-pill ml-auto">★ 4.8</span>
              </div>
              <span className="wf-line w-45" />
            </div>
          ))}
          <WfTabBar active={1} />
        </div>
      );

    case "restaurant":
      return (
        <div className="wf-body">
          <WfCrossBox className="wf-hero-img" label="Kitchen Cover" />
          <div className="wf-card-block">
            <span className="wf-line w-75 strong" />
            <div className="wf-pill-row">
              <span className="wf-pill">4.9 ★</span>
              <span className="wf-pill">22 min</span>
            </div>
          </div>
          <div className="wf-row-box">
            <span className="wf-line w-45" />
            <span className="wf-switch is-on" />
          </div>
          <div className="wf-section-label">Popular menu</div>
          <div className="wf-split">
            {[0, 1].map((i) => (
              <div key={i} className="wf-mini-tile">
                <WfCrossBox className="wf-img-sm" />
                <span className="wf-line w-85 strong" />
                <span className="wf-pill is-solid">+ ADD</span>
              </div>
            ))}
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="wf-row-box">
              <div className="wf-col">
                <span className="wf-line w-65 strong" />
                <span className="wf-line w-40" />
              </div>
              <span className="wf-pill">+</span>
            </div>
          ))}
        </div>
      );

    case "cart":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-line w-15" />
            <span className="wf-title-bar">Your Cart</span>
            <span className="wf-line w-15" />
          </div>
          <div className="wf-row-box">
            <span className="wf-circle-xs" />
            <span className="wf-line w-65" />
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="wf-row-box">
              <WfCrossBox className="wf-sq-md" />
              <div className="wf-col">
                <span className="wf-line w-75 strong" />
                <span className="wf-line w-45" />
              </div>
              <span className="wf-pill">- 1 +</span>
            </div>
          ))}
          <div className="wf-dashed-box">Apply Coupon · CRAVE30</div>
          <div className="wf-card-block">
            <div className="wf-row">
              <span className="wf-line w-40" />
              <span className="wf-line w-25 ml-auto" />
            </div>
            <div className="wf-row">
              <span className="wf-line w-35 strong" />
              <span className="wf-line w-25 ml-auto strong" />
            </div>
          </div>
          <div className="wf-pill is-solid wf-full-btn mt-auto">
            Proceed to Checkout →
          </div>
        </div>
      );

    case "checkout":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-line w-15" />
            <span className="wf-title-bar">Checkout</span>
            <span className="wf-pill">20m</span>
          </div>
          <div className="wf-section-label">Delivery address</div>
          {[true, false].map((on, i) => (
            <div key={i} className="wf-row-box">
              <span className={`wf-radio ${on ? "is-on" : ""}`} />
              <div className="wf-col">
                <span className="wf-line w-40 strong" />
                <span className="wf-line w-85" />
              </div>
            </div>
          ))}
          <div className="wf-input">Leave at doorstep...</div>
          <div className="wf-section-label">Payment</div>
          <div className="wf-row-box">
            <span className="wf-chip-sm" />
            <span className="wf-line w-50 strong" />
            <span className="wf-line w-20 ml-auto" />
          </div>
          <div className="wf-card-block">
            <div className="wf-row">
              <span className="wf-line w-50" />
              <span className="wf-line w-25 ml-auto strong" />
            </div>
            <div className="wf-row">
              <span className="wf-line w-35" />
              <span className="wf-line w-20 ml-auto" />
            </div>
          </div>
          <div className="wf-pill is-solid wf-full-btn mt-auto">
            Place Order
          </div>
        </div>
      );

    case "confirmation":
      return (
        <div className="wf-body">
          <div className="wf-center-stack">
            <span className="wf-circle-lg">✓</span>
            <span className="wf-title-bar">Order Confirmed</span>
            <span className="wf-pill">#CRV-9576</span>
          </div>
          <div className="wf-card-block">
            <span className="wf-line w-55" />
            <span className="wf-line w-80 strong" />
          </div>
          <div className="wf-pill is-solid wf-full-btn">Track live order</div>
          <div className="wf-card-block">
            <div className="wf-row">
              <span className="wf-line w-55" />
              <span className="wf-line w-20 ml-auto" />
            </div>
            <div className="wf-row">
              <span className="wf-line w-45" />
              <span className="wf-line w-20 ml-auto" />
            </div>
            <div className="wf-row">
              <span className="wf-line w-35 strong" />
              <span className="wf-line w-25 ml-auto strong" />
            </div>
          </div>
        </div>
      );

    case "tracking":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-line w-15" />
            <span className="wf-title-bar">#CRV-4769</span>
            <span className="wf-pill">Help</span>
          </div>
          <div className="wf-card-block is-dark-wf">
            <div className="wf-timeline">
              {["Confirmed", "Preparing", "Picked up", "Delivered"].map(
                (st, idx) => (
                  <div key={st} className="wf-step-row">
                    <span
                      className={`wf-step-dot ${idx < 3 ? "is-on" : ""}`}
                    />
                    <span className="wf-line w-55" />
                  </div>
                )
              )}
            </div>
          </div>
          <div className="wf-row-box">
            <span className="wf-circle-sm" />
            <div className="wf-col">
              <span className="wf-line w-55 strong" />
              <span className="wf-line w-40" />
            </div>
            <span className="wf-pill is-solid">Ping</span>
          </div>
          <div className="wf-card-block">
            <span className="wf-line w-70" />
            <span className="wf-line w-45" />
          </div>
        </div>
      );

    case "orders":
      return (
        <div className="wf-body">
          <div className="wf-topbar">
            <span className="wf-title-bar">Orders</span>
            <span className="wf-pill">3</span>
          </div>
          <div className="wf-pill-row">
            <span className="wf-pill is-solid">All</span>
            <span className="wf-pill">Active</span>
            <span className="wf-pill">Past</span>
          </div>
          <div className="wf-card-block">
            <div className="wf-row">
              <span className="wf-line w-55 strong" />
              <span className="wf-pill ml-auto">Live</span>
            </div>
            <div className="wf-progress">
              <span style={{ width: "68%" }} />
            </div>
            <div className="wf-pill is-solid wf-full-btn">Track Order</div>
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="wf-row-box">
              <div className="wf-col">
                <span className="wf-line w-60 strong" />
                <span className="wf-line w-40" />
              </div>
              <span className="wf-pill">Reorder</span>
            </div>
          ))}
          <WfTabBar active={2} />
        </div>
      );

    default:
      return (
        <div className="wf-body">
          <div className="wf-card-block">
            <div className="wf-row">
              <WfCrossBox className="wf-sq-sm" />
              <div className="wf-col">
                <span className="wf-line w-65 strong" />
                <span className="wf-pill">Gold Tier</span>
              </div>
            </div>
          </div>
          <div className="wf-card-block">
            <div className="wf-row">
              <span className="wf-line w-55 strong" />
              <span className="wf-pill is-solid ml-auto">Track</span>
            </div>
            <span className="wf-line w-70" />
          </div>
          <div className="wf-split">
            <div className="wf-mini-tile is-center">
              <span className="wf-ring">75%</span>
              <span className="wf-line w-70" />
            </div>
            <div className="wf-mini-tile is-center">
              <span className="wf-ring">4.2kg</span>
              <span className="wf-line w-70" />
            </div>
          </div>
          <div className="wf-row-box">
            <span className="wf-line w-50" />
            <span className="wf-line w-20 ml-auto" />
          </div>
          <WfTabBar active={3} />
        </div>
      );
  }
}
