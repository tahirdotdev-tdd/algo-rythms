import React from 'react';
import { motion } from 'framer-motion';
import type { IsoPoint } from '../../utils/iso';

interface IsoArrowProps {
  from: IsoPoint;
  to: IsoPoint;
  color?: string;
  strokeWidth?: number;
  dashed?: boolean;
  id?: string;
}

const IsoArrow: React.FC<IsoArrowProps> = ({
  from,
  to,
  color = '#ef6f55',
  strokeWidth = 1.5,
  dashed = false,
  id,
}) => {
  const markerId = id ? `arrow-${id}` : 'arrow-default';

  // Compute angle for arrowhead
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / (len || 1);
  const uy = dy / (len || 1);

  const tailX = from.x + ux * 4;
  const tailY = from.y + uy * 4;
  const endX  = to.x  - ux * 5;
  const endY  = to.y  - uy * 5;

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <defs>
        <marker
          id={markerId}
          markerWidth="8"
          markerHeight="8"
          refX="4"
          refY="2"
          orient="auto"
        >
          <path d="M0,0 L0,4 L6,2 Z" fill={color} />
        </marker>
      </defs>

      <motion.line
        x1={tailX}
        y1={tailY}
        x2={endX}
        y2={endY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '4 3' : undefined}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        markerEnd={`url(#${markerId})`}
      />
    </motion.g>
  );
};

export default React.memo(IsoArrow);
