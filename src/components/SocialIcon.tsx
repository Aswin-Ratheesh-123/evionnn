"use client";

import React, { useId } from "react";

export type SocialCode = "IG" | "IN" | "X" | "YT";

interface SocialIconProps {
  code: SocialCode;
  className?: string;
}

/**
 * Colorful full-color vector brand badges for Instagram, LinkedIn, X, and YouTube.
 */
export default function SocialIcon({ code, className = "w-6 h-6" }: SocialIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "_");
  const igGradId = `ig-grad-${uid}`;

  if (code === "IG") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={igGradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f09433" />
            <stop offset="25%" stopColor="#e6683c" />
            <stop offset="50%" stopColor="#dc2743" />
            <stop offset="75%" stopColor="#cc2366" />
            <stop offset="100%" stopColor="#bc1888" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill={`url(#${igGradId})`} />
        <rect
          x="5.75"
          y="5.75"
          width="12.5"
          height="12.5"
          rx="3.75"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
        />
        <circle cx="12" cy="12" r="3.1" fill="none" stroke="#ffffff" strokeWidth="1.8" />
        <circle cx="16.1" cy="7.9" r="0.95" fill="#ffffff" />
      </svg>
    );
  }

  if (code === "IN") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="#0A66C2" />
        <path
          fill="#ffffff"
          d="M8.1 10.2v7.2H5.7v-7.2h2.4Zm.15-2.55a1.35 1.35 0 1 1-2.7 0 1.35 1.35 0 0 1 2.7 0ZM18.4 13.3v4.1H16v-3.8c0-.95-.34-1.6-1.2-1.6-.65 0-1.04.44-1.21.86-.06.15-.08.37-.08.58v3.96h-2.4s.03-6.43 0-7.2h2.4v1.02c.32-.49.89-1.19 2.16-1.19 1.58 0 2.73 1.03 2.73 3.27Z"
        />
      </svg>
    );
  }

  if (code === "X") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="#0f172a" />
        <path
          fill="#ffffff"
          d="M15.83 6.2h2.15l-4.7 5.37 5.53 7.3h-4.33l-3.39-4.43-3.88 4.43H5.06l5.02-5.74L4.78 6.2h4.44l3.07 4.05L15.83 6.2Zm-.76 11.38h1.19L8.65 7.42H7.37l7.7 10.16Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="#FF0000" />
      <path
        fill="#ffffff"
        d="M18.6 9.38a1.75 1.75 0 0 0-1.23-1.24C16.28 7.85 12 7.85 12 7.85s-4.28 0-5.37.29A1.75 1.75 0 0 0 5.4 9.38C5.1 10.48 5.1 12 5.1 12s0 1.52.3 2.62a1.75 1.75 0 0 0 1.23 1.24c1.09.29 5.37.29 5.37.29s4.28 0 5.37-.29a1.75 1.75 0 0 0 1.23-1.24c.3-1.1.3-2.62.3-2.62s0-1.52-.3-2.62ZM10.45 14.08V9.92L14.2 12l-3.75 2.08Z"
      />
    </svg>
  );
}
