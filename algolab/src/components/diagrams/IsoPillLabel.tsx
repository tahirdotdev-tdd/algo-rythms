import React from 'react';
import { motion } from 'framer-motion';

interface IsoPillLabelProps {
  x: number;
  y: number;
  text: string;
  anchorX?: number;
  anchorY?: number;
  fontSize?: number;
}

const IsoPillLabel: React.FC<IsoPillLabelProps> = ({
  x,
  y,
  text,
  anchorX,
  anchorY,
  fontSize = 9,
}) => {
  const paddingX = 8;
  const paddingY = 4;
  const charWidth = fontSize * 0.62;
  const pillW = text.length * charWidth + paddingX * 2;
  const pillH = fontSize + paddingY * 2;

  const hasLeader = anchorX !== undefined && anchorY !== undefined;

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.88, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center center' }}
    >
      {/* Leader line */}
      {hasLeader && (
        <line
          x1={x}
          y1={y + pillH / 2}
          x2={anchorX}
          y2={anchorY}
          stroke="rgba(100,100,120,0.4)"
          strokeWidth="1"
          strokeDasharray="3 2"
          strokeLinecap="round"
        />
      )}
      {/* Pill */}
      <rect
        x={x - pillW / 2}
        y={y - pillH / 2}
        width={pillW}
        height={pillH}
        rx={pillH / 2}
        ry={pillH / 2}
        fill="var(--iso-pill-bg, #1e1c1a)"
        stroke="var(--iso-pill-border, #3a3734)"
        strokeWidth="1"
      />
      {/* Text */}
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={fontSize}
        fontWeight="600"
        fontFamily="'JetBrains Mono', monospace"
        fill="var(--iso-pill-text, #f0ebe3)"
        style={{ userSelect: 'none', pointerEvents: 'none' }}
      >
        {text}
      </text>
    </motion.g>
  );
};

export default React.memo(IsoPillLabel);
