import React from 'react';

/**
 * Minimalist monochrome blueprint: wait-free SPSC ring buffer.
 * Pure dark-navy ink linework, zero color fills, light orbiting cursor motion.
 */
export const HeroLockFreeBlueprint: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 140"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role="img"
      aria-label="Wait-free SPSC ring buffer blueprint"
    >
      {/* Corner drafting registration ticks */}
      <g stroke="#CBD5E1" strokeWidth="0.9" className="bp-ticks-breath">
        <path d="M 8 16 L 8 8 L 16 8" />
        <path d="M 212 16 L 212 8 L 204 8" />
        <path d="M 8 124 L 8 132 L 16 132" />
        <path d="M 212 124 L 212 132 L 204 132" />
      </g>

      {/* Center crosshair & 128B isolation axis */}
      <g stroke="#CBD5E1" strokeWidth="0.8" strokeDasharray="2 3">
        <line x1="110" y1="14" x2="110" y2="114" />
        <line x1="48" y1="64" x2="172" y2="64" />
      </g>

      {/* Outer & inner concentric ring tracks */}
      <circle cx="110" cy="64" r="42" stroke="#1D2B44" strokeWidth="1.35" />
      <circle cx="110" cy="64" r="26" stroke="#1D2B44" strokeWidth="1.1" />

      {/* 8 radial slot dividers */}
      <g stroke="#64748B" strokeWidth="0.95">
        <line x1="110" y1="22" x2="110" y2="38" />
        <line x1="110" y1="90" x2="110" y2="106" />
        <line x1="68" y1="64" x2="84" y2="64" />
        <line x1="136" y1="64" x2="152" y2="64" />
        <line x1="80.3" y1="34.3" x2="91.6" y2="45.6" />
        <line x1="128.4" y1="82.4" x2="139.7" y2="93.7" />
        <line x1="139.7" y1="34.3" x2="128.4" y2="45.6" />
        <line x1="91.6" y1="82.4" x2="80.3" y2="93.7" />
      </g>

      {/* Subtle orbiting active-arc indicator along the ring */}
      <g className="bp-ring-orbit">
        <circle
          cx="110"
          cy="64"
          r="34"
          stroke="#1D2B44"
          strokeWidth="2.2"
          strokeDasharray="36 178"
          strokeDashoffset="0"
        />
        {/* Head marker dot on outer rim */}
        <circle cx="110" cy="18" r="2.3" fill="#1D2B44" />
        {/* Tail hollow marker dot trailing behind */}
        <circle cx="151" cy="43" r="2.3" fill="#FFFFFF" stroke="#1D2B44" strokeWidth="1.2" />
      </g>

      {/* Center isolation label */}
      <circle cx="110" cy="64" r="2" fill="#1D2B44" />
      <text
        x="110"
        y="57"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="6.5"
        fill="#64748B"
      >
        128B PAD
      </text>

      {/* Static minimal side annotations with subtle signal crawl */}
      <text
        x="26"
        y="46"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="7"
        fill="#1D2B44"
      >
        WR
      </text>
      <line x1="40" y1="44" x2="68" y2="44" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="2 2" className="bp-dash-flow" />

      <text
        x="180"
        y="86"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="7"
        fill="#64748B"
      >
        RD
      </text>
      <line x1="152" y1="84" x2="176" y2="84" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="2 2" className="bp-dash-flow" />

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
        SPSC // LOCK-FREE
      </text>
    </svg>
  );
};
