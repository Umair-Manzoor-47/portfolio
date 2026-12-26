import React from 'react';

/**
 * Minimalist monochrome blueprint: CPU -> L1 -> L2 -> L3 cache hierarchy.
 * Sits cleanly to the top-left of the hero headline.
 * Pure dark-navy ink linework, zero color fills, light animated fetch pulse.
 */
export const HeroCacheBlueprint: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 140 132"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role="img"
      aria-label="CPU cache hierarchy blueprint"
    >
      {/* Corner drafting registration ticks */}
      <g stroke="#CBD5E1" strokeWidth="0.9" className="bp-ticks-breath">
        <path d="M 6 14 L 6 6 L 14 6" />
        <path d="M 134 14 L 134 6 L 126 6" />
        <path d="M 6 118 L 6 126 L 14 126" />
        <path d="M 134 118 L 134 126 L 126 126" />
      </g>

      {/* Vertical memory bus spine with slow dashed data crawl */}
      <line
        x1="70"
        y1="30"
        x2="70"
        y2="102"
        stroke="#94A3B8"
        strokeWidth="1"
        strokeDasharray="3 3"
        className="bp-bus-crawl"
      />

      {/* Core / ALU die block */}
      <rect x="44" y="14" width="52" height="20" rx="2" stroke="#1D2B44" strokeWidth="1.3" />
      <line x1="54" y1="14" x2="54" y2="10" stroke="#64748B" strokeWidth="0.9" />
      <line x1="70" y1="14" x2="70" y2="10" stroke="#64748B" strokeWidth="0.9" />
      <line x1="86" y1="14" x2="86" y2="10" stroke="#64748B" strokeWidth="0.9" />
      <text
        x="70"
        y="27"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="7.5"
        fontWeight="600"
        fill="#1D2B44"
      >
        CORE
      </text>

      {/* L1 Cache tier */}
      <rect
        x="34"
        y="46"
        width="72"
        height="18"
        rx="2"
        stroke="#1D2B44"
        strokeWidth="1.15"
        className="bp-cache-tier-1"
      />
      <text
        x="70"
        y="58"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="7"
        fill="#1D2B44"
      >
        L1 · 4 cyc
      </text>

      {/* L2 Cache tier */}
      <rect
        x="24"
        y="74"
        width="92"
        height="18"
        rx="2"
        stroke="#475569"
        strokeWidth="1.1"
        className="bp-cache-tier-2"
      />
      <text
        x="70"
        y="86"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="7"
        fill="#475569"
      >
        L2 · 12 cyc
      </text>

      {/* L3 / Shared bus line */}
      <line x1="18" y1="102" x2="122" y2="102" stroke="#1D2B44" strokeWidth="1.1" strokeDasharray="4 2.5" />
      <circle cx="18" cy="102" r="1.8" fill="#1D2B44" />
      <circle cx="122" cy="102" r="1.8" fill="#1D2B44" />

      {/* Animated cache-fetch signal dot moving along spine */}
      <circle cx="70" cy="34" r="2.2" fill="#1D2B44" className="bp-cache-pulse" />

      {/* Caption */}
      <text
        x="70"
        y="119"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="7"
        fontWeight="600"
        fill="#475569"
        letterSpacing="1.2"
      >
        CACHE // L1-L3
      </text>
    </svg>
  );
};
