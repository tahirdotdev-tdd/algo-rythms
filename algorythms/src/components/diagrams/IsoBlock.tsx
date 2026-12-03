import React from 'react';
import { motion } from 'framer-motion';
import { blockFaces, blockTopCenter } from '../../utils/iso';

interface IsoBlockColors {
  top?: string;
  left?: string;
  right?: string;
}

interface IsoBlockProps {
  col: number;
  row: number;
  level?: number;
  w?: number;
  d?: number;
  h?: number;
  colors?: IsoBlockColors;
  hatch?: boolean;
  label?: string;
  highlight?: boolean;
  delayMs?: number;
}

const IsoBlock: React.FC<IsoBlockProps> = ({
  col,
  row,
  level = 0,
  w = 1,
  d = 1,
  h = 1,
  colors,
  hatch = false,
  label,
  highlight = false,
  delayMs = 0,
}) => {
  const faces = blockFaces(col, row, level, w, d, h);
  const topCenter = blockTopCenter(col, row, level + h - 1);

  const topFill    = colors?.top   ?? 'var(--iso-top,   #f0ece4)';
  const leftFill   = colors?.left  ?? (hatch ? 'url(#hatch-red)' : 'var(--iso-left,  #d4c9ba)');
  const rightFill  = colors?.right ?? 'var(--iso-right, #c0b5a6)';

  const filter = highlight ? 'url(#iso-glow-filter)' : 'url(#iso-shadow-filter)';
  const strokeColor = highlight ? '#ef6f55' : 'var(--iso-stroke, rgba(0,0,0,0.18))';
  const strokeW = highlight ? 1.6 : 0.75;

  return (
    <motion.g
      filter={filter}
      initial={{ opacity: 0, scale: 0.5, y: 28 }}
      animate={{
        opacity: 1,
        scale: highlight ? 1.05 : 1,
        y: highlight ? -5 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 340,
        damping: 22,
        mass: 0.8,
        delay: delayMs / 1000,
      }}
      style={{
        transformBox: 'fill-box',
        transformOrigin: 'center center',
      }}
      className={highlight ? 'animate-iso-glow' : ''}
    >
      {/* Right face */}
      <polygon
        points={faces.right}
        fill={rightFill}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
        style={{ transition: 'fill 0.25s ease, stroke 0.25s ease' }}
      />
      {/* Left face */}
      <polygon
        points={faces.left}
        fill={leftFill}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
        style={{ transition: 'fill 0.25s ease, stroke 0.25s ease' }}
      />
      {/* Top face */}
      <polygon
        points={faces.top}
        fill={topFill}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
        style={{ transition: 'fill 0.25s ease, stroke 0.25s ease' }}
      />

      {/* Label on top face */}
      {label && (
        <text
          x={topCenter.x}
          y={topCenter.y + 1}
          textAnchor="middle"
          dominantBaseline="central"
          fill={highlight ? '#ef6f55' : 'var(--text, #1a1a1c)'}
          fontSize={10.5}
          fontWeight={highlight ? 800 : 700}
          fontFamily="var(--font-mono, 'JetBrains Mono', monospace)"
          style={{
            userSelect: 'none',
            pointerEvents: 'none',
            transition: 'fill 0.25s ease',
          }}
        >
          {label}
        </text>
      )}
    </motion.g>
  );
};

export default React.memo(IsoBlock);
