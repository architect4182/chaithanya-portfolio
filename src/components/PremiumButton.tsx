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

      <div className="premium-btn-circle">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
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
