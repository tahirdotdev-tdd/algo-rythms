import React, { useMemo } from 'react';
import { buildScene, SceneDef, SceneObjectDef, ScenePillDef } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface BitRowDiagramProps {
  bits: (0 | 1)[];
  highlighted?: number[];
  label?: string;
  className?: string;
}

const BIT_COLORS = {
  zero: {
    top:   'var(--iso-top,   #e8dcc8)',
    left:  'var(--iso-left,  #d4c5a9)',
    right: 'var(--iso-right, #bfaf96)',
  },
  one: {
    top:   '#d84315',
    left:  '#bf360c',
    right: '#8c2607',
  },
};

const BitRowDiagram: React.FC<BitRowDiagramProps> = ({
  bits,
  highlighted = [],
  label,
  className,
}) => {
  const scene = useMemo(() => {
    const n = bits.length;
    const PITCH = 1.9;
    const CUBE_W = 0.85;
    const CUBE_D = 0.85;
    const totalW = n > 0 ? (n - 1) * PITCH + CUBE_W + 0.5 : 1.4;

    const objects: SceneObjectDef[] = [
      {
        id: 'bit-base-slab',
        kind: 'slab',
        box: {
          col: 0.75,
          row: 0.8,
          level: 0,
          w: totalW,
          d: 1.35,
          h: 0.2,
        },
      },
    ];

    bits.forEach((bit, i) => {
      const isHigh = highlighted.includes(i);
      objects.push({
        id: `bit-${i}`,
        kind: 'block',
        box: {
          col: 1 + i * PITCH,
          row: 1,
          level: 0.2,
          w: CUBE_W,
          d: CUBE_D,
          h: 0.7,
        },
        visual: {
          label: String(bit),
          subLabel: String(n - 1 - i),
          colors: bit === 1 ? BIT_COLORS.one : BIT_COLORS.zero,
          highlight: isHigh,
        },
      });
    });

    const pills: ScenePillDef[] = [];
    if (label) {
      pills.push({
        id: 'bit-label',
        targetId: `bit-${Math.floor(n / 2)}`,
        text: label,
      });
    }

    const sceneDef: SceneDef = {
      objects,
      pills,
    };

    return buildScene(sceneDef);
  }, [bits, highlighted, label]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(BitRowDiagram);
