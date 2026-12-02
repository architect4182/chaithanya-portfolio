"use client";

import React from "react";

interface PremiumButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

export default function PremiumButton({
  href,
  onClick,
  children,
  className = "",
  ariaLabel,
}: PremiumButtonProps) {
  const content = (
    <>
      <span
        className="premium-btn-text"
        style={{
          position: "relative",
          zIndex: 2,
          fontWeight: 600,
          fontSize: "0.98rem",
          color: "rgba(255, 255, 255, 0.94)",
          letterSpacing: "-0.01em",
        }}
      >
        {children}
      </span>

      <div
        className="premium-btn-circle"
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #ff3b54 0%, #d9142c 100%)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginLeft: "12px",
          position: "relative",
          zIndex: 2,
          boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.35), 0 4px 12px rgba(255, 45, 70, 0.35)",
          flexShrink: 0,
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </div>
    </>
  );

  const commonClasses = `premium-btn ${className}`;

  if (href) {
    return (
      <a href={href} className={commonClasses} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={commonClasses} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
