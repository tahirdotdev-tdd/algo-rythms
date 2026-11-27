import React, { useMemo } from 'react';
import { buildScene, SceneDef, SceneObjectDef, ScenePillDef } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface DivConqDiagramProps {
  level?: number;
  groups?: string[][];
  active?: number;
  className?: string;
}

const DivConqDiagram: React.FC<DivConqDiagramProps> = ({
  level = 0,
  groups = [['8', '3', '5', '1', '9', '2', '7', '4']],
  active = 0,
  className,
}) => {
  const scene = useMemo(() => {
    const objects: SceneObjectDef[] = [];
    let currentCol = 1;

    const PITCH = 1.9;
    const CUBE_W = 0.85;
    const CUBE_D = 0.85;
    const CUBE_H = 0.85;

    groups.forEach((group, gIdx) => {
      const groupStartCol = currentCol;
      const isGroupActive = gIdx === active;
      const groupW = group.length > 0 ? (group.length - 1) * PITCH + CUBE_W + 0.4 : 1.2;

      objects.push({
        id: `slab-${gIdx}`,
        kind: 'slab',
        box: {
          col: groupStartCol - 0.2,
          row: 0.85,
          level: 0,
          w: groupW,
          d: 1.35,
          h: 0.2,
        },
        visual: {
          color: isGroupActive ? 'rgba(239,111,85,0.3)' : undefined,
        },
      });

      group.forEach((val, eIdx) => {
        const col = groupStartCol + eIdx * PITCH;
        objects.push({
          id: `div-block-${gIdx}-${eIdx}`,
          kind: 'block',
          box: {
            col,
            row: 1,
            level: 0.2,
            w: CUBE_W,
            d: CUBE_D,
            h: CUBE_H,
          },
          visual: {
            label: val,
            hatch: isGroupActive,
            highlight: isGroupActive,
          },
        });
      });

      currentCol += group.length * PITCH + 0.8;
    });

    const pills: ScenePillDef[] = [
      {
        id: 'div-pill',
        text: level === 0 ? 'Full Array (Input)' : level > 2 ? `Merge Stage (L${level})` : `Divide Stage (L${level})`,
        pos: { col: currentCol / 2, row: -1.5, level: 0.5 },
      },
    ];

    const sceneDef: SceneDef = {
      objects,
      pills,
    };

    return buildScene(sceneDef);
  }, [level, groups, active]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(DivConqDiagram);
