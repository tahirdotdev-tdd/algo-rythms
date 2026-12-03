import React from 'react';
import { motion } from 'framer-motion';

type LabelVariant = 'coral' | 'dark' | 'light';

interface IsoLabelProps {
  x: number;
  y: number;
  text: string;
  variant?: LabelVariant;
  leaderTo?: { x: number; y: number };
  fontSize?: number;
}

const VARIANT_STYLES: Record<LabelVariant, { bg: string; fg: string; border: string }> = {
  coral: { bg: '#ef6f55', fg: '#fff',    border: '#d45c43' },
  dark:  { bg: '#1e1c1a', fg: '#f0ebe3', border: '#3a3734' },
  light: { bg: '#f0ebe3', fg: '#2a2420', border: '#d4c5a9' },
};

const IsoLabel: React.FC<IsoLabelProps> = ({
  x,
  y,
  text,
  variant = 'dark',
  leaderTo,
  fontSize = 9,
}) => {
  const style = VARIANT_STYLES[variant];
  const paddingX = 7;
  const paddingY = 4;
  const charWidth = fontSize * 0.62;
  const pillW = text.length * charWidth + paddingX * 2;
  const pillH = fontSize + paddingY * 2;

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.85, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center center' }}
    >
      {/* Leader line */}
      {leaderTo && (
        <line
          x1={x}
          y1={y}
          x2={leaderTo.x}
          y2={leaderTo.y}
          stroke={style.border}
          strokeWidth="1"
          strokeDasharray="3 2"
          strokeLinecap="round"
          opacity="0.7"
        />
      )}
      {/* Pill background */}
      <rect
        x={x - pillW / 2}
        y={y - pillH / 2}
        width={pillW}
        height={pillH}
        rx={pillH / 2}
        ry={pillH / 2}
        fill={style.bg}
        stroke={style.border}
        strokeWidth="0.75"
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
        fill={style.fg}
        style={{ userSelect: 'none', pointerEvents: 'none' }}
      >
        {text}
      </text>
    </motion.g>
  );
};

export default React.memo(IsoLabel);
