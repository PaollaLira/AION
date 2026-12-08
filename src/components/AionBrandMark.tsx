import React, { useId } from 'react';

interface AionWordmarkProps {
  className?: string;
  variant?: 'default' | 'watermark';
}

/**
 * Dynamic, razor-sharp vector AION wordmark matching the exact geometry and
 * orbiting concentric "O" rings from the interactive entrance screen.
 * Supports:
 * - "default": crisp white A, I, N + glowing orbiting acid-lime O (for Navbar & Footer)
 * - "watermark": oversized neon-lime tinted gradient watermark with gently orbiting O rings
 */
export function AionWordmark({
  className = 'h-8 w-auto',
  variant = 'default',
}: AionWordmarkProps) {
  const uid = useId().replace(/:/g, '');
  const isWatermark = variant === 'watermark';
  const letterGradId = `aion-letter-grad-${uid}`;
  const ringGradId = `aion-ring-grad-${uid}`;
  const glowId = `aion-glow-${uid}`;

  // Proportions match AionPreloader's drawWatermarkAIN + concentric O exactly:
  // Center of O = (212, 54), Radius R = 42
  const cx = 212;
  const cy = 54;
  const r = 42;
  const topY = cy - r * 0.96; // 13.68
  const botY = cy + r * 0.96; // 94.32

  // Letter A coordinates
  const aLeft = cx - r * 3.55; // 62.9
  const aRight = cx - r * 1.98; // 128.84
  const aApexX = (aLeft + aRight) / 2;
  const aBarY = cy + r * 0.34;
  const barFrac = (aBarY - topY) / (botY - topY);
  const aBarLeft = aApexX - (aApexX - aLeft) * barFrac;
  const aBarRight = aApexX + (aRight - aApexX) * barFrac;

  // Letter I coordinate
  const iX = cx - r * 1.5;

  // Letter N coordinates
  const nLeft = cx + r * 1.5;
  const nRight = cx + r * 3.12;

  const letterStroke = isWatermark ? `url(#${letterGradId})` : '#F6F8F6';
  const ringBoldStroke = isWatermark ? `url(#${ringGradId})` : '#C4F82A';
  const ringThinStroke = isWatermark ? `url(#${ringGradId})` : '#C4F82A';
  const strokeWidthLetters = isWatermark ? 3.2 : 4.2;

  return (
    <svg
      viewBox="52 4 302 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} block select-none overflow-visible`}
      shapeRendering="geometricPrecision"
      aria-label="AION"
      role="img"
    >
      <defs>
        <linearGradient id={letterGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C4F82A" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#C4F82A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#C4F82A" stopOpacity="0.07" />
        </linearGradient>

        <linearGradient id={ringGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C4F82A" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#C4F82A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#C4F82A" stopOpacity="0.1" />
        </linearGradient>

        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation={isWatermark ? '2.5' : '1.8'} result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Letter A */}
      <path
        d={`M ${aLeft} ${botY} L ${aApexX} ${topY} L ${aRight} ${botY} M ${aBarLeft} ${aBarY} L ${aBarRight} ${aBarY}`}
        stroke={letterStroke}
        strokeWidth={strokeWidthLetters}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Letter I */}
      <line
        x1={iX}
        y1={topY}
        x2={iX}
        y2={botY}
        stroke={letterStroke}
        strokeWidth={strokeWidthLetters}
        strokeLinecap="square"
      />

      {/* Dynamic Concentric Orbital O (exact same 3-ring split-arc motif as entrance) */}
      <g filter={`url(#${glowId})`}>
        {/* Outer Ring */}
        <g className="aion-ring-outer">
          <circle
            cx={cx}
            cy={cy}
            r={r}
            stroke={ringThinStroke}
            strokeOpacity={isWatermark ? 0.55 : 0.44}
            strokeWidth={isWatermark ? 1.4 : 1.7}
          />
          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}`}
            stroke={ringBoldStroke}
            strokeWidth={isWatermark ? 3.4 : 4.2}
            strokeLinecap="round"
          />
        </g>

        {/* Middle Ring (counter-orbiting) */}
        <g className="aion-ring-mid">
          <circle
            cx={cx}
            cy={cy}
            r={r * 0.75}
            stroke={ringThinStroke}
            strokeOpacity={isWatermark ? 0.5 : 0.4}
            strokeWidth={isWatermark ? 1.2 : 1.5}
          />
          <path
            d={`M ${cx - r * 0.75} ${cy} A ${r * 0.75} ${r * 0.75} 0 0 0 ${cx + r * 0.75} ${cy}`}
            stroke={ringBoldStroke}
            strokeWidth={isWatermark ? 2.8 : 3.4}
            strokeLinecap="round"
          />
        </g>

        {/* Inner Ring */}
        <g className="aion-ring-inner">
          <circle
            cx={cx}
            cy={cy}
            r={r * 0.5}
            stroke={ringThinStroke}
            strokeOpacity={isWatermark ? 0.52 : 0.45}
            strokeWidth={isWatermark ? 1.15 : 1.45}
          />
          <path
            d={`M ${cx - r * 0.5} ${cy} A ${r * 0.5} ${r * 0.5} 0 0 0 ${cx + r * 0.5} ${cy}`}
            stroke={ringBoldStroke}
            strokeWidth={isWatermark ? 2.0 : 2.3}
            strokeLinecap="round"
          />
        </g>

        {/* Center Core Dot */}
        <circle
          cx={cx}
          cy={cy}
          r={isWatermark ? 3.2 : 3.8}
          fill={isWatermark ? `url(#${ringGradId})` : '#C4F82A'}
        />
      </g>

      {/* Letter N */}
      <path
        d={`M ${nLeft} ${botY} L ${nLeft} ${topY} L ${nRight} ${botY} L ${nRight} ${topY}`}
        stroke={letterStroke}
        strokeWidth={strokeWidthLetters}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
