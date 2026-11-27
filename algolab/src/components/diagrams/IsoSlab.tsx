import React from 'react';
import { motion } from 'framer-motion';
import { blockFaces } from '../../utils/iso';

interface IsoSlabProps {
  col: number;
  row: number;
  w?: number;
  d?: number;
  h?: number;
  level?: number;
  color?: string;
}

const IsoSlab: React.FC<IsoSlabProps> = ({
  col,
  row,
  w = 1,
  d = 1,
  h = 0.3,
  level = 0,
  color,
}) => {
  const faces = blockFaces(col, row, level, w, d, h);
  const slabColor = color ?? 'var(--iso-slab, #1a1714)';
  const slabLeft  = color ?? 'var(--iso-slab-left, #121110)';
  const slabRight = color ?? 'var(--iso-slab-right, #0e0d0c)';

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center center' }}
    >
      <polygon
        points={faces.right}
        fill={slabRight}
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <polygon
        points={faces.left}
        fill={slabLeft}
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <polygon
        points={faces.top}
        fill={slabColor}
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
    </motion.g>
  );
};

export default React.memo(IsoSlab);
