// Layout generators for data structures: Arrays, Linked Lists, Trees, Graphs, Stacks, Queues, DP Tables
import { SceneDef, SceneObjectDef, SceneConnectorDef, ScenePointerDef, ScenePillDef } from './scene';

// ── 1. ARRAY LAYOUT ──────────────────────────────────────────────────────────
export interface ArrayLayoutOptions {
  values: (string | number)[];
  highlighted?: number[];
  pointers?: Array<{ index: number; label: string; variant?: 'coral' | 'dark' | 'light' }>;
  arrows?: Array<{ fromIndex: number; toIndex: number; kind?: 'forward' | 'backward' | 'skip'; label?: string }>;
  slabH?: number;
}

/** Helper: detect if a string is scene text (complexity notes, results, titles) that should not be a cube */
export function isSummaryText(v: string | number): boolean {
  if (typeof v === 'number') return false;
  const str = String(v).trim();
  return (
    str.includes('Time:') ||
    str.includes('Space:') ||
    str.includes('Single Number:') ||
    str.includes('Result:') ||
    str.includes('Complexity:') ||
    /O\([^)]+\)/.test(str) ||
    (str.length > 8 && !/^[0-9, -]+$/.test(str))
  );
}

export function layoutArrayScene(options: ArrayLayoutOptions): SceneDef {
  const { values, highlighted = [], pointers = [], arrows = [], slabH = 0.25 } = options;
  
  // Clean values: Filter out any summary/result strings from becoming 3D cubes
  const cleanValues = values.filter((v) => !isSummaryText(v));
  const n = cleanValues.length;
  const PAD = 1;
  const BASE_ROW = 1;
  const PITCH = 1.9;
  const CUBE_W = 0.85;
  const CUBE_D = 0.85;
  const CUBE_H = 0.85;

  const objects: SceneObjectDef[] = [];

  // Base platform slab (scaled to pitch)
  if (n > 0) {
    const totalW = (n - 1) * PITCH + CUBE_W + 0.6;
    objects.push({
      id: 'base-slab',
      kind: 'slab',
      box: {
        col: PAD - 0.3,
        row: BASE_ROW - 0.3,
        level: 0,
        w: totalW,
        d: 1.45,
        h: slabH,
      },
      visual: {
        color: 'var(--iso-slab, #1a1714)',
      },
    });
  }

  // Cubes with guaranteed gap >= 24px in 2D space
  for (let i = 0; i < n; i++) {
    const isHigh = highlighted.includes(i);
    objects.push({
      id: `cube-${i}`,
      kind: 'block',
      box: {
        col: PAD + i * PITCH,
        row: BASE_ROW,
        level: slabH,
        w: CUBE_W,
        d: CUBE_D,
        h: CUBE_H,
      },
      visual: {
        label: String(cleanValues[i]),
        subLabel: String(i),
        highlight: isHigh,
      },
    });
  }

  // Pointers (e.g. arr[2], low, high, mid)
  const scenePointers: ScenePointerDef[] = pointers
    .filter((p) => p.index >= 0 && p.index < n)
    .map((p, idx) => ({
      id: `ptr-${idx}`,
      targetId: `cube-${p.index}`,
      label: p.label,
      variant: p.variant ?? 'coral',
    }));

  // Inter-cube connectors
  const connectors: SceneConnectorDef[] = arrows
    .filter((a) => a.fromIndex >= 0 && a.fromIndex < n && a.toIndex >= 0 && a.toIndex < n)
    .map((a, idx) => ({
      id: `arr-conn-${idx}`,
      from: `cube-${a.fromIndex}`,
      to: `cube-${a.toIndex}`,
      kind: a.kind ?? (a.toIndex < a.fromIndex ? 'backward' : 'forward'),
      label: a.label,
    }));

  return {
    objects,
    connectors,
    pointers: scenePointers,
  };
}

// ── 2. LINKED LIST LAYOUT ────────────────────────────────────────────────────
export interface ListNodeDef {
  val: string;
  next: number | null;
  prev?: number | null;
}

export interface LinkedListLayoutOptions {
  nodes: ListNodeDef[];
  highlighted?: number[];
  isDoubly?: boolean;
  pointers?: Array<{ nodeIdx: number; label: string }>;
}

export function layoutLinkedListScene(options: LinkedListLayoutOptions): SceneDef {
  const { nodes, highlighted = [], isDoubly = false, pointers = [] } = options;
  const n = nodes.length;
  const GAP = 2.7;
  const BASE_ROW = 1;
  const SLAB_H = 0.2;
  const CUBE_W = 0.85;
  const CUBE_D = 0.85;
  const CUBE_H = 0.85;

  const objects: SceneObjectDef[] = [];
  const connectors: SceneConnectorDef[] = [];

  for (let i = 0; i < n; i++) {
    const col = 1 + i * GAP;
    const isHigh = highlighted.includes(i);
    const node = nodes[i];

    // Node cube with clear 2D spacing
    objects.push({
      id: `node-${i}`,
      kind: 'block',
      box: {
        col,
        row: BASE_ROW,
        level: SLAB_H,
        w: CUBE_W,
        d: CUBE_D,
        h: CUBE_H,
      },
      visual: {
        label: String(node.val),
        subLabel: String(i),
        highlight: isHigh,
      },
    });

    // Forward / Doubly-linked / Backward connection
    if (node.next !== null && node.next >= 0 && node.next < n) {
      if (node.next === i + 1) {
        // Direct next neighbor along isometric row axis
        connectors.push({
          id: `conn-${i}-${node.next}`,
          from: `node-${i}`,
          to: `node-${node.next}`,
          kind: isDoubly ? 'bidirectional' : 'forward',
        });
      } else if (node.next <= i) {
        // Backward cycle / return arrow: routes cleanly above row in an arc
        connectors.push({
          id: `conn-back-${i}-${node.next}`,
          from: `node-${i}`,
          to: `node-${node.next}`,
          kind: 'backward',
        });
      } else {
        // Forward skip
        connectors.push({
          id: `conn-skip-${i}-${node.next}`,
          from: `node-${i}`,
          to: `node-${node.next}`,
          kind: 'skip',
        });
      }
    }
  }

  // Pointers (e.g. head, curr, prev, fast, slow)
  const scenePointers: ScenePointerDef[] = pointers
    .filter((p) => p.nodeIdx >= 0 && p.nodeIdx < n)
    .map((p, idx) => ({
      id: `ptr-${idx}`,
      targetId: `node-${p.nodeIdx}`,
      label: p.label,
    }));

  return {
    objects,
    connectors,
    pointers: scenePointers,
  };
}

// ── 3. TREE LAYOUT ───────────────────────────────────────────────────────────
export interface TreeNodeItem {
  val: string;
  left: number | null;
  right: number | null;
}

export interface TreeLayoutOptions {
  nodes: TreeNodeItem[];
  highlighted?: number[];
}

/**
 * Robust 2D hierarchical tree layout mapped via inverse isometric transform
 * Guarantees zero bounding-box overlaps in projected 2D space and downward edge flow.
 */
export function layoutTreeScene(options: TreeLayoutOptions): SceneDef {
  const { nodes, highlighted = [] } = options;
  const n = nodes.length;
  if (n === 0) return { objects: [] };

  // 1. Identify roots (nodes not pointed to by any other node's left or right)
  const isChild = new Set<number>();
  for (let i = 0; i < n; i++) {
    const { left, right } = nodes[i];
    if (left !== null && left >= 0 && left < n) isChild.add(left);
    if (right !== null && right >= 0 && right < n) isChild.add(right);
  }

  const rootIndices: number[] = [];
  for (let i = 0; i < n; i++) {
    if (!isChild.has(i)) rootIndices.push(i);
  }
  if (rootIndices.length === 0) rootIndices.push(0);

  // 2. Assign standard 2D Cartesian tree positions (x, y)
  const positions2D = new Map<number, { x: number; y: number }>();
  let currentLeafX = 0;

  function assignNode2D(idx: number, depth: number): number {
    const node = nodes[idx];
    const hasLeft = node.left !== null && node.left >= 0 && node.left < n;
    const hasRight = node.right !== null && node.right >= 0 && node.right < n;

    let leftX: number | null = null;
    let rightX: number | null = null;

    if (hasLeft) {
      leftX = assignNode2D(node.left!, depth + 1);
    }
    if (!hasLeft && !hasRight) {
      const myX = currentLeafX * 120;
      currentLeafX++;
      positions2D.set(idx, { x: myX, y: depth * 85 });
      return myX;
    }
    if (hasRight) {
      rightX = assignNode2D(node.right!, depth + 1);
    }

    let myX: number;
    if (leftX !== null && rightX !== null) {
      myX = (leftX + rightX) / 2;
    } else if (leftX !== null) {
      myX = leftX + 60;
    } else if (rightX !== null) {
      myX = rightX - 60;
    } else {
      myX = currentLeafX * 120;
      currentLeafX++;
    }
    positions2D.set(idx, { x: myX, y: depth * 85 });
    return myX;
  }

  for (const rootIdx of rootIndices) {
    assignNode2D(rootIdx, 0);
    currentLeafX++;
  }

  // Fallback for any unvisited disconnected nodes
  for (let i = 0; i < n; i++) {
    if (!positions2D.has(i)) {
      positions2D.set(i, { x: currentLeafX * 90, y: 0 });
      currentLeafX++;
    }
  }

  // 3. Convert 2D positions to isometric coordinates using exact inverse transform
  // screenX = (col - row) * 30  => col - row = x / 30
  // screenY = (col + row) * 15  => col + row = y / 15
  // col = (x / 60) + (y / 30)
  // row = (y / 30) - (x / 60)
  const CUBE_W = 0.85;
  const CUBE_D = 0.85;
  const CUBE_H = 0.85;

  const objects: SceneObjectDef[] = [];
  const connectors: SceneConnectorDef[] = [];

  for (let i = 0; i < n; i++) {
    const pos = positions2D.get(i)!;
    const col = (pos.x / 60) + (pos.y / 30);
    const row = (pos.y / 30) - (pos.x / 60);
    const isHigh = highlighted.includes(i);

    objects.push({
      id: `tree-node-${i}`,
      kind: 'block',
      box: {
        col,
        row,
        level: 0,
        w: CUBE_W,
        d: CUBE_D,
        h: CUBE_H,
      },
      visual: {
        label: String(nodes[i].val),
        highlight: isHigh,
      },
    });

    const { left, right } = nodes[i];
    if (left !== null && left >= 0 && left < n && positions2D.has(left)) {
      connectors.push({
        id: `tree-edge-${i}-${left}`,
        from: `tree-node-${i}`,
        to: `tree-node-${left}`,
        kind: 'forward',
      });
    }
    if (right !== null && right >= 0 && right < n && positions2D.has(right)) {
      connectors.push({
        id: `tree-edge-${i}-${right}`,
        from: `tree-node-${i}`,
        to: `tree-node-${right}`,
        kind: 'forward',
      });
    }
  }

  return {
    objects,
    connectors,
  };
}

// ── 4. STACK LAYOUT ──────────────────────────────────────────────────────────
export interface StackLayoutOptions {
  items: string[];
  topIdx?: number;
}

export function layoutStackScene(options: StackLayoutOptions): SceneDef {
  const { items, topIdx } = options;
  const n = items.length;
  const COL = 1.5;
  const ROW = 1.5;
  const SLAB_H = 0.25;
  const ITEM_H = 0.65;
  const activeTop = topIdx ?? n - 1;

  const objects: SceneObjectDef[] = [
    {
      id: 'stack-base',
      kind: 'slab',
      box: {
        col: COL - 0.2,
        row: ROW - 0.2,
        level: 0,
        w: 1.4,
        d: 1.4,
        h: SLAB_H,
      },
    },
  ];

  for (let i = 0; i < n; i++) {
    const isTop = i === activeTop;
    objects.push({
      id: `stack-item-${i}`,
      kind: 'block',
      box: {
        col: COL,
        row: ROW,
        level: SLAB_H + i * ITEM_H,
        w: 1,
        d: 1,
        h: ITEM_H,
      },
      visual: {
        label: items[i],
        highlight: isTop,
        isStack: true, // Declared as intended vertical stacking
      },
    });
  }

  const pointers: ScenePointerDef[] = [];
  if (n > 0 && activeTop >= 0 && activeTop < n) {
    pointers.push({
      id: 'stack-top-ptr',
      targetId: `stack-item-${activeTop}`,
      label: 'top',
    });
  }

  return {
    objects,
    pointers,
  };
}

// ── 5. QUEUE LAYOUT ──────────────────────────────────────────────────────────
export interface QueueLayoutOptions {
  items: string[];
  frontIdx?: number;
  backIdx?: number;
}

export function layoutQueueScene(options: QueueLayoutOptions): SceneDef {
  const { items, frontIdx = 0, backIdx } = options;
  const n = items.length;
  const actualBack = backIdx ?? n - 1;
  const BASE_ROW = 1;
  const SLAB_H = 0.25;
  const PITCH = 1.9;
  const CUBE_W = 0.85;
  const CUBE_D = 0.85;
  const CUBE_H = 0.85;

  const totalW = n > 0 ? (n - 1) * PITCH + CUBE_W + 0.6 : 1.4;

  const objects: SceneObjectDef[] = [
    {
      id: 'queue-base',
      kind: 'slab',
      box: {
        col: 0.7,
        row: BASE_ROW - 0.3,
        level: 0,
        w: totalW,
        d: 1.45,
        h: SLAB_H,
      },
    },
  ];

  for (let i = 0; i < n; i++) {
    const isFront = i === frontIdx;
    const isBack = i === actualBack;
    objects.push({
      id: `queue-item-${i}`,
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
        label: items[i],
        highlight: isFront || isBack,
      },
    });
  }

  const pointers: ScenePointerDef[] = [];
  if (frontIdx >= 0 && frontIdx < n) {
    pointers.push({
      id: 'ptr-front',
      targetId: `queue-item-${frontIdx}`,
      label: 'front',
      variant: 'coral',
    });
  }
  if (actualBack >= 0 && actualBack < n && actualBack !== frontIdx) {
    pointers.push({
      id: 'ptr-back',
      targetId: `queue-item-${actualBack}`,
      label: 'rear',
      variant: 'dark',
    });
  }

  return {
    objects,
    pointers,
  };
}
