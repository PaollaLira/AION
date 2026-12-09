import { useId } from 'react';

interface AionWordmarkProps {
  className?: string;
}

/**
 * Dynamic, razor-sharp vector AION wordmark matching the exact geometry and
 * orbiting concentric "O" rings from the interactive entrance screen.
 */
export function AionWordmark({ className = 'h-8 w-auto' }: AionWordmarkProps) {
  const uid = useId().replace(/:/g, '');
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
        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Letter A */}
      <path
        d={`M ${aLeft} ${botY} L ${aApexX} ${topY} L ${aRight} ${botY} M ${aBarLeft} ${aBarY} L ${aBarRight} ${aBarY}`}
        stroke="#F6F8F6"
        strokeWidth={4.2}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Letter I */}
      <line
        x1={iX}
        y1={topY}
        x2={iX}
        y2={botY}
        stroke="#F6F8F6"
        strokeWidth={4.2}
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
            stroke="#C4F82A"
            strokeOpacity={0.44}
            strokeWidth={1.7}
          />
          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}`}
            stroke="#C4F82A"
            strokeWidth={4.2}
            strokeLinecap="round"
          />
        </g>

        {/* Middle Ring (counter-orbiting) */}
        <g className="aion-ring-mid">
          <circle
            cx={cx}
            cy={cy}
            r={r * 0.75}
            stroke="#C4F82A"
            strokeOpacity={0.4}
            strokeWidth={1.5}
          />
          <path
            d={`M ${cx - r * 0.75} ${cy} A ${r * 0.75} ${r * 0.75} 0 0 0 ${cx + r * 0.75} ${cy}`}
            stroke="#C4F82A"
            strokeWidth={3.4}
            strokeLinecap="round"
          />
        </g>

        {/* Inner Ring */}
        <g className="aion-ring-inner">
          <circle
            cx={cx}
            cy={cy}
            r={r * 0.5}
            stroke="#C4F82A"
            strokeOpacity={0.45}
            strokeWidth={1.45}
          />
          <path
            d={`M ${cx - r * 0.5} ${cy} A ${r * 0.5} ${r * 0.5} 0 0 0 ${cx + r * 0.5} ${cy}`}
            stroke="#C4F82A"
            strokeWidth={2.3}
            strokeLinecap="round"
          />
        </g>

        {/* Center Core Dot */}
        <circle cx={cx} cy={cy} r={3.8} fill="#C4F82A" />
      </g>

      {/* Letter N */}
      <path
        d={`M ${nLeft} ${botY} L ${nLeft} ${topY} L ${nRight} ${botY} L ${nRight} ${topY}`}
        stroke="#F6F8F6"
        strokeWidth={4.2}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
