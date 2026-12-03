import React from 'react';
import { motion } from 'framer-motion';
import { blockTopCenter } from '../../utils/iso';
import IsoCanvas from './IsoCanvas';
import IsoSlab from './IsoSlab';
import IsoLabel from './IsoLabel';

interface CallStackDiagramProps {
  frames: string[];
  activeIdx?: number;
  className?: string;
}

const COL = 1;
const ROW = 1;
const SLAB_H = 0.35;
const SLAB_D = 1.5;
const GAP = 0.05;

const CallStackDiagram: React.FC<CallStackDiagramProps> = ({
  frames,
  activeIdx,
  className,
}) => {
  const n = frames.length;
  const levels = n * (SLAB_H + GAP) + 2;
  const active = activeIdx ?? n - 1;

  return (
    <IsoCanvas cols={4} rows={3} levels={levels} padding={28} className={className}>
      {frames.map((frame, i) => {
        const level = i * (SLAB_H + GAP);
        const isActive = i === active;
        const topPt = blockTopCenter(COL, ROW, level + SLAB_H);

        return (
          <motion.g
            key={`${i}-${frame}`}
            data-interactive="true"
            data-node-id={`frame-${i}`}
            data-node-label={frame}
            data-node-sublabel={isActive ? 'active top frame' : `frame ${i}`}
            data-node-kind="stack-frame"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            transition={{
              type: 'spring',
              stiffness: 350,
              damping: 24,
              delay: i * 0.05,
            }}
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center center',
              cursor: 'pointer',
            }}
          >
            <IsoSlab
              col={COL}
              row={ROW}
              w={2}
              d={SLAB_D}
              h={SLAB_H}
              level={level}
              color={isActive ? '#d84315' : undefined}
            />
            {/* Frame label on top */}
            <text
              x={topPt.x}
              y={topPt.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="11"
              fontWeight="600"
              fontFamily="'JetBrains Mono', monospace"
              fill={isActive ? '#ffffff' : '#f0ece4'}
              style={{ userSelect: 'none', pointerEvents: 'none', transition: 'fill 0.3s ease' }}
            >
              {frame}
            </text>
          </motion.g>
        );
      })}

      {/* TOP label */}
      {n > 0 && (
        <IsoLabel
          x={blockTopCenter(COL, ROW, (n - 1) * (SLAB_H + GAP) + SLAB_H).x}
          y={blockTopCenter(COL, ROW, (n - 1) * (SLAB_H + GAP) + SLAB_H).y - 26}
          text="top ↓"
          variant="coral"
          fontSize={11}
        />
      )}
    </IsoCanvas>
  );
};

export default React.memo(CallStackDiagram);
