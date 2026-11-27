import React, { useMemo } from 'react';
import { buildScene, SceneDef, SceneObjectDef, ScenePillDef, ScenePointerDef } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface BigODiagramProps {
  complexity?: 'O(1)' | 'O(log n)' | 'O(n)' | 'O(n²)' | string;
  n?: number;
  className?: string;
}

const BigODiagram: React.FC<BigODiagramProps> = ({
  complexity = 'O(1)',
  n = 4,
  className,
}) => {
  const scene = useMemo(() => {
    const objects: SceneObjectDef[] = [];
    const pills: ScenePillDef[] = [];
    const pointers: ScenePointerDef[] = [];

    const PITCH = 1.9;
    const CUBE_W = 0.85;
    const CUBE_D = 0.85;
    const CUBE_H = 0.85;

    const isQuadratic = complexity === 'O(n²)';
    const gridCols = isQuadratic ? n : 4;
    const gridRows = isQuadratic ? n : 2;

    const totalW = isQuadratic ? (n - 1) * PITCH + CUBE_W + 0.6 : (4 - 1) * PITCH + CUBE_W + 0.6;
    const totalD = isQuadratic ? (n - 1) * PITCH + CUBE_D + 0.6 : 1.5;

    // Platform slab
    objects.push({
      id: 'bigo-slab',
      kind: 'slab',
      box: {
        col: 0.75,
        row: 0.75,
        level: 0,
        w: totalW,
        d: totalD,
        h: 0.25,
      },
    });

    let pillText = '1 step (constant)';

    if (complexity === 'O(1)') {
      objects.push({
        id: 'cube-0',
        kind: 'block',
        box: { col: 1 + PITCH, row: 1, level: 0.25, w: CUBE_W, d: CUBE_D, h: CUBE_H },
        visual: { label: 'arr[0]', hatch: true, highlight: true },
      });
      pillText = '1 step (constant)';
      pills.push({ id: 'pill-o1', targetId: 'cube-0', text: pillText });
    } else if (complexity === 'O(log n)') {
      objects.push(
        {
          id: 'cube-0',
          kind: 'block',
          box: { col: 1, row: 1, level: 0.25, w: CUBE_W, d: CUBE_D, h: CUBE_H },
          visual: { label: 'half', hatch: false },
        },
        {
          id: 'cube-1',
          kind: 'block',
          box: { col: 1 + PITCH, row: 1, level: 0.25, w: CUBE_W, d: CUBE_D, h: CUBE_H },
          visual: { label: 'found', hatch: true, highlight: true },
        }
      );
      pillText = '2 steps (log₂ 4)';
      pills.push({ id: 'pill-ologn', targetId: 'cube-1', text: pillText });
    } else if (complexity === 'O(n)') {
      for (let i = 0; i < n; i++) {
        const isTarget = i === n - 1;
        objects.push({
          id: `cube-${i}`,
          kind: 'block',
          box: { col: 1 + i * PITCH, row: 1, level: 0.25, w: CUBE_W, d: CUBE_D, h: CUBE_H },
          visual: {
            label: String(i),
            subLabel: `step ${i + 1}`,
            hatch: isTarget,
            highlight: isTarget,
          },
        });
      }
      pillText = `${n} steps (linear)`;
      pills.push({ id: 'pill-on', targetId: `cube-${n - 1}`, text: pillText });
    } else if (isQuadratic) {
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const isLast = r === n - 1 && c === n - 1;
          objects.push({
            id: `cube-${r}-${c}`,
            kind: 'block',
            box: { col: 1 + c * PITCH, row: 1 + r * PITCH, level: 0.25, w: CUBE_W, d: CUBE_D, h: 0.7 },
            visual: {
              label: `${r},${c}`,
              hatch: isLast,
              highlight: isLast,
              isGrid: true,
            },
          });
        }
      }
      pillText = '16 steps (4 × 4 quadratic)';
      pills.push({ id: 'pill-on2', pos: { col: 2.5, row: -1.5, level: 0.5 }, text: pillText });
    }

    const sceneDef: SceneDef = {
      objects,
      pills,
      pointers,
    };

    return buildScene(sceneDef);
  }, [complexity, n]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(BigODiagram);
