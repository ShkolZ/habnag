interface ProgressRingProps {
  pct: number;          // 0–100
  size?: number;        // px
  stroke?: number;      // px
  color?: string;
  label?: string;
  sublabel?: string;
}

/**
 * ProgressRing — SVG circular progress indicator.
 */
export function ProgressRing({
  pct,
  size = 96,
  stroke = 8,
  color = 'var(--red)',
  label,
  sublabel,
}: ProgressRingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="var(--surface-3)" strokeWidth={stroke}
        />
        {/* Progress */}
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="progress-ring__circle"
          style={{
            filter: `drop-shadow(0 0 6px ${color}88)`,
          }}
        />
      </svg>
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {label && (
          <span className="font-bold text-[var(--text)] leading-tight" style={{ fontSize: size * 0.22 }}>
            {label}
          </span>
        )}
        {sublabel && (
          <span className="text-[var(--text-3)] leading-tight" style={{ fontSize: size * 0.13 }}>
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
