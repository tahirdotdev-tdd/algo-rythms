import React, { useMemo } from 'react';
import { buildScene, SceneDef, SceneObjectDef, ScenePillDef } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface DPTableDiagramProps {
  cells?: (string | number)[][];
  highlighted?: [number, number][];
  rowLabels?: string[];
  colLabels?: string[];
  className?: string;
}

const DPTableDiagram: React.FC<DPTableDiagramProps> = ({
  cells = [
    [0, 1, 2, 3],
    [1, 1, 2, 3],
    [2, 2, 2, 3],
    [3, 3, 3, 3],
  ],
  highlighted = [],
  rowLabels = ['0', '1', '2', '3'],
  colLabels = ['0', '1', '2', '3'],
  className,
}) => {
  const scene = useMemo(() => {
    const numRows = cells.length;
    const numCols = cells[0]?.length ?? 1;
    const PITCH = 1.35;
    const CUBE_W = 0.85;
    const CUBE_D = 0.85;
    const totalW = numCols > 0 ? (numCols - 1) * PITCH + CUBE_W + 0.5 : 1.4;
    const totalD = numRows > 0 ? (numRows - 1) * PITCH + CUBE_D + 0.5 : 1.4;

    const objects: SceneObjectDef[] = [
      {
        id: 'dp-base-slab',
        kind: 'slab',
        box: {
          col: 0.75,
          row: 0.75,
          level: 0,
          w: totalW,
          d: totalD,
          h: 0.25,
        },
      },
    ];

    cells.forEach((row, r) => {
      row.forEach((val, c) => {
        const isHigh = highlighted.some(([hr, hc]) => hr === r && hc === c);
        objects.push({
          id: `dp-cell-${r}-${c}`,
          kind: 'block',
          box: {
            col: 1 + c * PITCH,
            row: 1 + r * PITCH,
            level: 0.25,
            w: CUBE_W,
            d: CUBE_D,
            h: 0.6,
          },
          visual: {
            label: String(val),
            highlight: isHigh,
            hatch: isHigh,
            isGrid: true,
          },
        });
      });
    });

    const pills: ScenePillDef[] = [];
    if (highlighted.length > 0) {
      pills.push({
        id: 'dp-pill',
        pos: { col: (numCols * PITCH) / 2, row: -1.5, level: 0.5 },
        text: `dp[${highlighted[0][0]}][${highlighted[0][1]}] computed`,
      });
    }

    const sceneDef: SceneDef = {
      objects,
      pills,
    };

    return buildScene(sceneDef);
  }, [cells, highlighted]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(DPTableDiagram);
