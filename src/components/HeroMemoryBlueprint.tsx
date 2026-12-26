import React from 'react';

/**
 * Minimalist monochrome blueprint: 64B cache-aligned memory arena.
 * Pure dark-navy ink linework, zero color fills, light bump-pointer motion.
 */
export const HeroMemoryBlueprint: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 140"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role="img"
      aria-label="Cache-aligned memory arena blueprint"
    >
      {/* Corner drafting registration ticks */}
      <g stroke="#CBD5E1" strokeWidth="0.9" className="bp-ticks-breath">
        <path d="M 8 16 L 8 8 L 16 8" />
        <path d="M 212 16 L 212 8 L 204 8" />
        <path d="M 8 124 L 8 132 L 16 132" />
        <path d="M 212 124 L 212 132 L 204 132" />
      </g>

      {/* Top dimension witness line */}
      <g stroke="#94A3B8" strokeWidth="0.8">
        <line x1="20" y1="22" x2="200" y2="22" strokeDasharray="2 3" className="bp-dash-flow" />
        <line x1="20" y1="18" x2="20" y2="26" />
        <line x1="110" y1="19" x2="110" y2="25" />
        <line x1="200" y1="18" x2="200" y2="26" />
      </g>
      <text
        x="110"
        y="16"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="7"
        fill="#64748B"
        letterSpacing="1"
      >
        64B CACHE LINE
      </text>

      {/* Outer contiguous arena frame */}
      <rect x="20" y="34" width="180" height="50" rx="2" stroke="#1D2B44" strokeWidth="1.35" />

      {/* Internal byte-slot partitions (monochrome hatching, zero fills) */}
      <g stroke="#1D2B44" strokeWidth="1">
        <line x1="65" y1="34" x2="65" y2="84" />
        <line x1="110" y1="34" x2="110" y2="84" />
        <line x1="155" y1="34" x2="155" y2="84" strokeDasharray="3 2.5" stroke="#64748B" />
      </g>

      {/* Fine diagonal drafting hatch inside allocated blocks 0 & 1 */}
      <g stroke="#CBD5E1" strokeWidth="0.75">
        <line x1="26" y1="78" x2="40" y2="40" />
        <line x1="36" y1="78" x2="50" y2="40" />
        <line x1="46" y1="78" x2="60" y2="40" />

        <line x1="71" y1="78" x2="85" y2="40" />
        <line x1="81" y1="78" x2="95" y2="40" />
        <line x1="91" y1="78" x2="105" y2="40" />
      </g>

      {/* Subtle animated slot-active outline stepping across slots */}
      <rect
        x="23"
        y="37"
        width="39"
        height="44"
        rx="1.5"
        stroke="#1D2B44"
        strokeWidth="1.2"
        className="bp-arena-slot"
      />

      {/* Slot labels */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="7.5" fill="#1D2B44" textAnchor="middle">
        <text x="42.5" y="62">0x00</text>
        <text x="87.5" y="62">0x40</text>
        <text x="132.5" y="62" fill="#475569">0x80</text>
        <text x="177.5" y="62" fill="#94A3B8">FREE</text>
      </g>

      {/* Animated monotonic bump-pointer cursor beneath arena */}
      <g className="bp-arena-cursor">
        <line x1="65" y1="103" x2="65" y2="89" stroke="#1D2B44" strokeWidth="1.25" />
        <path d="M 61.5 93 L 65 87.5 L 68.5 93" stroke="#1D2B44" strokeWidth="1.25" />
        <text
          x="65"
          y="113"
          textAnchor="middle"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="7"
          fill="#1D2B44"
          letterSpacing="0.6"
        >
          ptr
        </text>
      </g>

      {/* Caption */}
      <text
        x="110"
        y="129"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="7.5"
        fontWeight="600"
        fill="#475569"
        letterSpacing="1.4"
      >
        ARENA // ALIGN(64)
      </text>
    </svg>
  );
};
