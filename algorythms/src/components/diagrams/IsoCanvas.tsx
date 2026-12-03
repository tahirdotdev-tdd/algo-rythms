import React, { useMemo } from 'react';
import { iso, isoGrid } from '../../utils/iso';

interface IsoCanvasProps {
  cols: number;
  rows: number;
  levels?: number;
  padding?: number;
  showGrid?: boolean;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

function computeViewBox(cols: number, rows: number, levels: number, padding: number) {
  // Compute corners of the 3D isometric bounding box
  const corners = [
    iso(0,    0,    0),
    iso(cols, 0,    0),
    iso(cols, rows, 0),
    iso(0,    rows, 0),
    iso(0,    0,    levels),
    iso(cols, 0,    levels),
    iso(cols, rows, levels),
    iso(0,    rows, levels),
  ];
  const xs = corners.map(p => p.x);
  const ys = corners.map(p => p.y);
  const minX = Math.min(...xs) - padding;
  const minY = Math.min(...ys) - padding;
  const maxX = Math.max(...xs) + padding;
  const maxY = Math.max(...ys) + padding;
  return { minX, minY, width: maxX - minX, height: maxY - minY };
}

const IsoCanvas: React.FC<IsoCanvasProps> = ({
  cols,
  rows,
  levels = 4,
  padding = 34,
  showGrid = true,
  children,
  className,
  style,
}) => {
  const vb = useMemo(
    () => computeViewBox(cols, rows, levels, padding),
    [cols, rows, levels, padding]
  );

  const gridPath = useMemo(() => isoGrid(cols, rows), [cols, rows]);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`${vb.minX} ${vb.minY} ${vb.width} ${vb.height}`}
      width="100%"
      className={className}
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        maxHeight: '480px',
        userSelect: 'none',
        ...style,
      }}
      aria-hidden="true"
    >
      <defs>
        {/* Hatch pattern — diagonal red-orange stripes */}
        <pattern
          id="hatch-red"
          patternUnits="userSpaceOnUse"
          width="6"
          height="6"
          patternTransform="rotate(45)"
        >
          <rect width="6" height="6" fill="var(--iso-left, #d4c9ba)" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#ef6f55" strokeWidth="2.5" strokeOpacity="0.55" />
        </pattern>

        {/* Drop-shadow filter */}
        <filter id="iso-shadow-filter" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.25" />
        </filter>

        {/* Glow filter for highlighted blocks */}
        <filter id="iso-glow-filter" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feFlood floodColor="#ef6f55" floodOpacity="0.6" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Faint isometric floor grid */}
      {showGrid && (
        <path
          d={gridPath}
          fill="none"
          stroke="var(--iso-grid, rgba(255,255,255,0.04))"
          strokeWidth="0.75"
          strokeLinejoin="round"
        />
      )}

      {children}
    </svg>
  );
};

export default React.memo(IsoCanvas);
