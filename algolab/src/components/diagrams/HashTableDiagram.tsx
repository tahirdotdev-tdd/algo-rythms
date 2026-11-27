import React, { useMemo } from 'react';
import { buildScene, SceneDef, SceneObjectDef, SceneConnectorDef, ScenePillDef } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface HashBucketEntry {
  key: string;
  value: string;
}

interface HashTableDiagramProps {
  buckets?: HashBucketEntry[][];
  highlighted?: number[];
  className?: string;
}

const HashTableDiagram: React.FC<HashTableDiagramProps> = ({
  buckets = [
    [{ key: 'apple', value: '4' }],
    [],
    [{ key: 'banana', value: '7' }, { key: 'berry', value: '2' }],
    [{ key: 'orange', value: '9' }],
  ],
  highlighted = [],
  className,
}) => {
  const scene = useMemo(() => {
    const numBuckets = buckets.length;
    const ROW_GAP = 2.4;
    const objects: SceneObjectDef[] = [
      {
        id: 'hash-base-slab',
        kind: 'slab',
        box: {
          col: 0.8,
          row: 0.8,
          level: 0,
          w: 1.4,
          d: numBuckets * ROW_GAP + 0.4,
          h: 0.25,
        },
      },
    ];

    const connectors: SceneConnectorDef[] = [];
    const pills: ScenePillDef[] = [];

    buckets.forEach((chain, bIdx) => {
      const isHigh = highlighted.includes(bIdx);
      const bucketCol = 1;
      const bucketRow = 1 + bIdx * ROW_GAP;

      // Bucket slot
      objects.push({
        id: `bucket-${bIdx}`,
        kind: 'block',
        box: {
          col: bucketCol,
          row: bucketRow,
          level: 0.25,
          w: 0.9,
          d: 0.9,
          h: 0.5,
        },
        visual: {
          label: `[${bIdx}]`,
          subLabel: `idx ${bIdx}`,
          highlight: isHigh,
        },
      });

      // Chain items
      chain.forEach((item, cIdx) => {
        const nodeCol = bucketCol + 2.8 + cIdx * 2.9;
        const nodeRow = bucketRow;
        const nodeId = `bucket-${bIdx}-item-${cIdx}`;

        objects.push({
          id: nodeId,
          kind: 'block',
          box: {
            col: nodeCol,
            row: nodeRow,
            level: 0.25,
            w: 1.1,
            d: 0.9,
            h: 0.8,
          },
          visual: {
            label: `${item.key}:${item.value}`,
            highlight: isHigh,
            hatch: isHigh,
          },
        });

        const prevId = cIdx === 0 ? `bucket-${bIdx}` : `bucket-${bIdx}-item-${cIdx - 1}`;
        connectors.push({
          id: `conn-${prevId}-${nodeId}`,
          from: prevId,
          to: nodeId,
          kind: 'forward',
          color: '#ef6f55',
        });
      });
    });

    if (highlighted.length > 0) {
      pills.push({
        id: 'hash-pill',
        pos: { col: 1, row: -1.5, level: 0.5 },
        text: `Bucket ${highlighted[0]} hit`,
      });
    }

    const sceneDef: SceneDef = {
      objects,
      connectors,
      pills,
    };

    return buildScene(sceneDef);
  }, [buckets, highlighted]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(HashTableDiagram);
