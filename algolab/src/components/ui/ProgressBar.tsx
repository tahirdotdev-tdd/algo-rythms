import React from 'react';

interface ProgressBarProps {
  value: number; // 0-1
  className?: string;
  showLabel?: boolean;
  label?: string;
  style?: React.CSSProperties;
}

export default function ProgressBar({
  value,
  className,
  showLabel = false,
  label,
  style,
}: ProgressBarProps) {
  const pct = Math.min(1, Math.max(0, value)) * 100;
  const displayLabel = label ?? `${Math.round(pct)}%`;

  return (
    <div
      className={`progress-bar${className ? ` ${className}` : ''}`}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={displayLabel}
      style={style}
    >
      <div className="progress-fill" style={{ width: `${pct}%` }} />
      {showLabel && (
        <span
          style={{
            position: 'absolute',
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
          }}
        >
          {displayLabel}
        </span>
      )}
    </div>
  );
}
