import { DiagramState } from '../types';
import { ResolvedScene, buildScene, SceneDef, SceneObjectDef, SceneConnectorDef, ScenePillDef } from './scene';
import {
  layoutArrayScene,
  layoutLinkedListScene,
  layoutTreeScene,
  layoutStackScene,
  layoutQueueScene,
} from './layout';

export function resolveDiagramState(state: DiagramState): ResolvedScene | null {
  if (!state) return null;
  const d = (state.data ?? {}) as Record<string, unknown>;

  switch (state.type) {
    case 'array': {
      const sceneDef = layoutArrayScene({
        values: (d.values as (string | number)[]) ?? [],
        highlighted: (d.highlighted as number[]) ?? [],
        pointers: (d.pointers as any[]) ?? [],
        arrows: (d.arrows as any[]) ?? [],
      });
      return buildScene(sceneDef);
    }

    case 'linkedlist': {
      const sceneDef = layoutLinkedListScene({
        nodes: (d.nodes as any[]) ?? [],
        highlighted: (d.highlighted as number[]) ?? [],
        isDoubly: (d.isDoubly as boolean) ?? false,
        pointers: (d.pointers as any[]) ?? [],
      });
      return buildScene(sceneDef);
    }

    case 'tree':
    case 'trie':
    case 'heap': {
      const sceneDef = layoutTreeScene({
        nodes: (d.nodes as any[]) ?? [],
        highlighted: (d.highlighted as number[]) ?? [],
      });
      return buildScene(sceneDef);
    }

    case 'stack': {
      const sceneDef = layoutStackScene({
        items: (d.items as string[]) ?? [],
        topIdx: d.topIdx as number | undefined,
      });
      return buildScene(sceneDef);
    }

    case 'queue': {
      const sceneDef = layoutQueueScene({
        items: (d.items as string[]) ?? [],
        frontIdx: (d.frontIdx as number) ?? 0,
        backIdx: d.backIdx as number | undefined,
      });
      return buildScene(sceneDef);
    }

    case 'memory':
    case 'memory-grid': {
      const cells = (d.cells as any[]) ?? [
        { addr: '0x00', val: '', highlighted: false },
        { addr: '0x01', val: '', highlighted: false },
        { addr: '0x02', val: '', highlighted: false },
        { addr: '0x03', val: '42', highlighted: true },
        { addr: '0x04', val: '', highlighted: false },
        { addr: '0x05', val: '', highlighted: false },
        { addr: '0x06', val: '', highlighted: false },
        { addr: '0x07', val: '0x03', highlighted: false, hasPointer: true },
      ];
      const BASE_ROW = 1;
      const SLAB_H = 0.25;
      const objects: SceneObjectDef[] = [
        {
          id: 'mem-base-slab',
          kind: 'slab',
          box: { col: 0.8, row: BASE_ROW - 0.2, level: 0, w: cells.length + 0.4, d: 1.4, h: SLAB_H },
        },
      ];
      cells.forEach((c: any, i: number) => {
        objects.push({
          id: `mem-cell-${i}`,
          kind: 'block',
          box: { col: 1 + i, row: BASE_ROW, level: SLAB_H, w: 0.9, d: 0.9, h: 1 },
          visual: { label: c.val || '—', subLabel: c.addr, highlight: c.highlighted, hatch: c.hasPointer },
        });
      });
      const ptrIdx = cells.findIndex((c: any) => c.hasPointer);
      const targetIdx = cells.findIndex((c: any) => c.highlighted);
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
          text: `*ptr → ${cells[targetIdx].addr}`,
        });
      }
      return buildScene({ objects, connectors, pills });
    }

    case 'hashtable': {
      const buckets = (d.buckets as any[][]) ?? [
        [{ key: 'apple', value: '4' }],
        [],
        [{ key: 'banana', value: '7' }, { key: 'berry', value: '2' }],
        [{ key: 'orange', value: '9' }],
      ];
      const highlighted = (d.highlighted as number[]) ?? [];
      const ROW_GAP = 2;
      const objects: SceneObjectDef[] = [
        {
          id: 'hash-base-slab',
          kind: 'slab',
          box: { col: 0.8, row: 0.8, level: 0, w: 1.4, d: buckets.length * ROW_GAP + 0.4, h: 0.25 },
        },
      ];
      const connectors: SceneConnectorDef[] = [];
      const pills: ScenePillDef[] = [];
      buckets.forEach((chain, bIdx) => {
        const isHigh = highlighted.includes(bIdx);
        const bucketCol = 1;
        const bucketRow = 1 + bIdx * ROW_GAP;
        objects.push({
          id: `bucket-${bIdx}`,
          kind: 'block',
          box: { col: bucketCol, row: bucketRow, level: 0.25, w: 0.9, d: 0.9, h: 0.5 },
          visual: { label: `[${bIdx}]`, subLabel: `idx ${bIdx}`, highlight: isHigh },
        });
        chain.forEach((item, cIdx) => {
          const nodeCol = bucketCol + 1.8 + cIdx * 1.8;
          const nodeRow = bucketRow;
          const nodeId = `bucket-${bIdx}-item-${cIdx}`;
          objects.push({
            id: nodeId,
            kind: 'block',
            box: { col: nodeCol, row: nodeRow, level: 0.25, w: 1.1, d: 0.9, h: 0.8 },
            visual: { label: `${item.key}:${item.value}`, highlight: isHigh, hatch: isHigh },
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
      return buildScene({ objects, connectors, pills });
    }

    case 'dptable':
    case 'dp': {
      const cells = ((d.cells ?? d.table) as (string | number)[][]) ?? [
        [0, 1, 2, 3],
        [1, 1, 2, 3],
        [2, 2, 2, 3],
      ];
      const highlighted = (d.highlighted as [number, number][]) ?? [];
      const numRows = cells.length;
      const numCols = cells[0]?.length ?? 1;
      const objects: SceneObjectDef[] = [
        {
          id: 'dp-base-slab',
          kind: 'slab',
          box: { col: 0.8, row: 0.8, level: 0, w: numCols + 0.4, d: numRows + 0.4, h: 0.25 },
        },
      ];
      cells.forEach((row, r) => {
        row.forEach((val, c) => {
          const isHigh = highlighted.some(([hr, hc]) => hr === r && hc === c);
          objects.push({
            id: `dp-cell-${r}-${c}`,
            kind: 'block',
            box: { col: 1 + c, row: 1 + r, level: 0.25, w: 0.9, d: 0.9, h: 0.6 },
            visual: { label: String(val), highlight: isHigh, hatch: isHigh },
          });
        });
      });
      return buildScene({ objects });
    }

    case 'bitrow': {
      const bits = ((d.bits as number[]) ?? [1, 0, 1, 1, 0, 0, 1, 0]) as (0 | 1)[];
      const highlighted = (d.highlighted as number[]) ?? [];
      const objects: SceneObjectDef[] = [
        {
          id: 'bit-base-slab',
          kind: 'slab',
          box: { col: 0.85, row: 0.9, level: 0, w: bits.length + 0.3, d: 1.2, h: 0.2 },
        },
      ];
      bits.forEach((bit, i) => {
        const isHigh = highlighted.includes(i);
        objects.push({
          id: `bit-${i}`,
          kind: 'block',
          box: { col: 1 + i, row: 1, level: 0.2, w: 0.9, d: 0.9, h: 0.7 },
          visual: { label: String(bit), highlight: isHigh },
        });
      });
      return buildScene({ objects });
    }

    case 'bigo': {
      const complexity = (d.complexity as string) ?? 'O(1)';
      const n = (d.n as number) ?? 4;
      const objects: SceneObjectDef[] = [
        {
          id: 'bigo-slab',
          kind: 'slab',
          box: { col: 0.8, row: 0.8, level: 0, w: 4.4, d: 2.4, h: 0.25 },
        },
      ];
      if (complexity === 'O(1)') {
        objects.push({
          id: 'cube-0',
          kind: 'block',
          box: { col: 2, row: 1, level: 0.25, w: 0.9, d: 0.9, h: 0.9 },
          visual: { label: 'arr[0]', highlight: true },
        });
      } else {
        for (let i = 0; i < n; i++) {
          objects.push({
            id: `cube-${i}`,
            kind: 'block',
            box: { col: 1 + i, row: 1, level: 0.25, w: 0.9, d: 0.9, h: 0.9 },
            visual: { label: String(i), highlight: i === n - 1 },
          });
        }
      }
      return buildScene({ objects });
    }

    case 'graph': {
      const nodes = (d.nodes as { id: string; x: number; y: number }[]) ?? [];
      const edges = (d.edges as { from: string; to: string; weight?: number; directed?: boolean }[]) ?? [];
      const visited = (d.visited as string[]) ?? [];
      const current = (d.current as string) ?? '';

      // Check whether coordinates are in pixel space (> 15) or grid units (<= 15)
      const isPixel = nodes.some((n) => Math.abs(n.x) > 15 || Math.abs(n.y) > 15);

      const objects: SceneObjectDef[] = [];
      const connectors: SceneConnectorDef[] = [];

      for (const node of nodes) {
        const isCurrent = node.id === current;
        // Exact inverse isometric mapping: projects 2D (x, y) directly to screen coordinates with true distances
        const col = isPixel ? (node.x / 60) + (node.y / 30) : node.x * 2.0;
        const row = isPixel ? (node.y / 30) - (node.x / 60) : node.y * 2.0;

        objects.push({
          id: `graph-node-${node.id}`,
          kind: 'block',
          box: {
            col,
            row,
            level: 0,
            w: 0.85,
            d: 0.85,
            h: 0.85,
          },
          visual: {
            label: node.id,
            highlight: isCurrent,
          },
        });
      }

      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        connectors.push({
          id: `graph-edge-${edge.from}-${edge.to}-${i}`,
          from: `graph-node-${edge.from}`,
          to: `graph-node-${edge.to}`,
          kind: edge.directed === false ? 'undirected' : 'forward',
          label: edge.weight !== undefined ? String(edge.weight) : undefined,
        });
      }

      return buildScene({ objects, connectors });
    }

    default:
      return null;
  }
}
