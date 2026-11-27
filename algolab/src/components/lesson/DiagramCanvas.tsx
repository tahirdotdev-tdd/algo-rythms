import React, { memo, Suspense, lazy } from 'react';
import type { DiagramState } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Lazy diagram components ──────────────────────────────────────────────── */
const ArrayDiagram      = lazy(() => import('../diagrams/ArrayDiagram'));
const LinkedListDiagram = lazy(() => import('../diagrams/LinkedListDiagram'));
const StackDiagram      = lazy(() => import('../diagrams/StackDiagram'));
const QueueDiagram      = lazy(() => import('../diagrams/QueueDiagram'));
const TreeDiagram       = lazy(() => import('../diagrams/TreeDiagram'));
const GraphDiagram      = lazy(() => import('../diagrams/GraphDiagram'));
const CallStackDiagram  = lazy(() => import('../diagrams/CallStackDiagram'));
const BitRowDiagram     = lazy(() => import('../diagrams/BitRowDiagram'));
const DPTableDiagram    = lazy(() => import('../diagrams/DPTableDiagram'));
const HashTableDiagram  = lazy(() => import('../diagrams/HashTableDiagram'));
const BigODiagram       = lazy(() => import('../diagrams/BigODiagram'));
const MemoryDiagram     = lazy(() => import('../diagrams/MemoryDiagram'));
const DivConqDiagram    = lazy(() => import('../diagrams/DivConqDiagram'));
const IsoCanvas         = lazy(() => import('../diagrams/IsoCanvas'));

interface DiagramCanvasProps {
  diagramState: DiagramState;
  ariaDescription?: string;
}

function DiagramFallback() {
  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '16 / 10',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-card)',
        borderRadius: 12,
        color: 'var(--text-faint)',
        fontSize: 14,
      }}
    >
      Loading diagram…
    </div>
  );
}

function renderDiagram(state: DiagramState) {
  const d = (state.data ?? {}) as Record<string, unknown>;
  switch (state.type) {
    case 'bigo':
      return (
        <BigODiagram
          complexity={(d.complexity as string) ?? 'O(1)'}
          n={(d.n as number) ?? 4}
        />
      );
    case 'memory':
    case 'memory-grid':
      return (
        <MemoryDiagram
          cells={(d.cells as any[]) ?? []}
        />
      );
    case 'divconq':
      return (
        <DivConqDiagram
          level={(d.level as number) ?? 0}
          groups={(d.groups as string[][]) ?? []}
          active={(d.active as number) ?? 0}
        />
      );
    case 'array':
      return (
        <ArrayDiagram
          values={(d.values as (string | number)[]) ?? []}
          highlighted={(d.highlighted as number[]) ?? []}
          pointers={(d.pointers as { index: number; label: string }[]) ?? []}
        />
      );
    case 'linkedlist':
      return (
        <LinkedListDiagram
          nodes={(d.nodes as { val: string; next: number | null }[]) ?? []}
          highlighted={(d.highlighted as number[]) ?? []}
          isDoubly={(d.isDoubly as boolean) ?? false}
          pointers={(d.pointers as { nodeIdx: number; label: string }[]) ?? []}
        />
      );
    case 'stack':
      return (
        <StackDiagram
          items={(d.items as string[]) ?? []}
          topIdx={(d.topIdx as number) ?? -1}
        />
      );
    case 'queue':
      return (
        <QueueDiagram
          items={(d.items as string[]) ?? []}
          frontIdx={(d.frontIdx as number) ?? 0}
          backIdx={(d.backIdx as number) ?? 0}
        />
      );
    case 'tree':
    case 'trie':
    case 'heap':
      return (
        <TreeDiagram
          nodes={
            (d.nodes as {
              val: string;
              left: number | null;
              right: number | null;
            }[]) ?? [
              { val: 'root', left: 1, right: 2 },
              { val: 'L', left: null, right: null },
              { val: 'R', left: null, right: null },
            ]
          }
          highlighted={(d.highlighted as number[]) ?? []}
        />
      );
    case 'graph':
      return (
        <GraphDiagram
          nodes={
            (d.nodes as { id: string; x: number; y: number }[]) ?? []
          }
          edges={
            (d.edges as {
              from: string;
              to: string;
              weight?: number;
              directed?: boolean;
            }[]) ?? []
          }
          visited={(d.visited as string[]) ?? []}
          current={(d.current as string) ?? ''}
        />
      );
    case 'callstack':
      return (
        <CallStackDiagram
          frames={
            Array.isArray(d.frames) && typeof d.frames[0] === 'object'
              ? (d.frames as { name: string; args?: string }[]).map(f => `${f.name}(${f.args ?? ''})`)
              : ((d.frames as string[]) ?? [])
          }
          activeIdx={(d.activeIdx as number) ?? (d.active as number) ?? 0}
        />
      );
    case 'bitrow':
      return (
        <BitRowDiagram
          bits={((d.bits as number[]) ?? [1, 0, 1, 1, 0, 0, 1, 0]) as (0 | 1)[]}
          highlighted={(d.highlighted as number[]) ?? []}
          label={(d.label as string) ?? (d.value !== undefined ? `val = ${d.value}` : '')}
        />
      );
    case 'dptable':
    case 'dp':
      return (
        <DPTableDiagram
          cells={((d.cells ?? d.table) as (string | number)[][]) ?? []}
          highlighted={(d.highlighted as [number, number][]) ?? []}
          rowLabels={(d.rowLabels as string[]) ?? ((d.axis as any)?.row) ?? []}
          colLabels={(d.colLabels as string[]) ?? ((d.axis as any)?.col) ?? []}
        />
      );
    case 'hashtable':
      return (
        <HashTableDiagram
          buckets={(d.buckets as { key: string; value: string }[][]) ?? []}
          highlighted={(d.highlighted as number[]) ?? []}
        />
      );
    default:
      return <IsoCanvas cols={6} rows={4} />;
  }
}

export const DiagramCanvas = memo(function DiagramCanvas({
  diagramState,
  ariaDescription,
}: DiagramCanvasProps) {
  return (
    <div
      className="diagram-canvas"
      style={{
        width: '100%',
        maxWidth: '100%',
        borderRadius: 12,
        overflow: 'hidden',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        position: 'relative',
        boxSizing: 'border-box',
      }}
    >
      {/* Screen-reader description */}
      {ariaDescription && (
        <div
          aria-live="polite"
          aria-atomic="true"
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            overflow: 'hidden',
            clip: 'rect(0,0,0,0)',
            whiteSpace: 'nowrap',
          }}
        >
          {ariaDescription}
        </div>
      )}

      <Suspense fallback={<DiagramFallback />}>
        {renderDiagram(diagramState)}
      </Suspense>
    </div>
  );
});

export default DiagramCanvas;
