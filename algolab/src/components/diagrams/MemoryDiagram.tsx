import React, { useMemo } from 'react';
import { buildScene, SceneDef, SceneObjectDef, SceneConnectorDef, ScenePillDef } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface MemoryCell {
  addr: string;
  val: string;
  highlighted?: boolean;
  hasPointer?: boolean;
}

interface MemoryDiagramProps {
  cells?: MemoryCell[];
  className?: string;
}

const MemoryDiagram: React.FC<MemoryDiagramProps> = ({
  cells = [],
  className,
}) => {
  const displayCells = cells.length > 0 ? cells : [
    { addr: '0x00', val: '', highlighted: false },
    { addr: '0x01', val: '', highlighted: false },
    { addr: '0x02', val: '', highlighted: false },
    { addr: '0x03', val: '42', highlighted: true },
    { addr: '0x04', val: '', highlighted: false },
    { addr: '0x05', val: '', highlighted: false },
    { addr: '0x06', val: '', highlighted: false },
    { addr: '0x07', val: '0x03', highlighted: false, hasPointer: true },
  ];

  const scene = useMemo(() => {
    const n = displayCells.length;
    const BASE_ROW = 1;
    const SLAB_H = 0.25;
    const PITCH = 1.9;
    const CUBE_W = 0.85;
    const CUBE_D = 0.85;
    const CUBE_H = 0.85;
    const totalW = n > 0 ? (n - 1) * PITCH + CUBE_W + 0.6 : 1.4;

    const objects: SceneObjectDef[] = [
      {
        id: 'mem-base-slab',
        kind: 'slab',
        box: {
          col: 0.75,
          row: BASE_ROW - 0.25,
          level: 0,
          w: totalW,
          d: 1.45,
          h: SLAB_H,
        },
      },
    ];

    displayCells.forEach((c, i) => {
      objects.push({
        id: `mem-cell-${i}`,
        kind: 'block',
        box: {
          col: 1 + i * PITCH,
          row: BASE_ROW,
          level: SLAB_H,
          w: CUBE_W,
          d: CUBE_D,
          h: CUBE_H,
        },
        visual: {
          label: c.val || '—',
          subLabel: c.addr,
          highlight: c.highlighted,
          hatch: c.hasPointer,
        },
      });
    });

    const ptrIdx = displayCells.findIndex((c) => c.hasPointer);
    const targetIdx = displayCells.findIndex((c) => c.highlighted);

    const connectors: SceneConnectorDef[] = [];
    const pills: ScenePillDef[] = [];

    if (ptrIdx !== -1 && targetIdx !== -1 && ptrIdx !== targetIdx) {
      connectors.push({
        id: 'ptr-arrow',
        from: `mem-cell-${ptrIdx}`,
        to: `mem-cell-${targetIdx}`,
        kind: ptrIdx > targetIdx ? 'backward' : 'forward',
        color: '#ef6f55',
      });

      pills.push({
        id: 'ptr-pill',
        targetId: `mem-cell-${ptrIdx}`,
        text: `*ptr → ${displayCells[targetIdx].addr}`,
      });
    }

    const sceneDef: SceneDef = {
      objects,
      connectors,
      pills,
    };

    return buildScene(sceneDef);
  }, [displayCells]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(MemoryDiagram);
