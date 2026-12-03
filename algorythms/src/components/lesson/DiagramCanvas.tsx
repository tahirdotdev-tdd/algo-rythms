import React, { memo, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import type { DiagramState } from '../../types';
import { Play, Pause, ZoomIn, ZoomOut, RotateCcw, MousePointerClick, X } from 'lucide-react';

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
  stepKey?: string;
  onNextStep?: () => void;
  isLast?: boolean;
}

interface InspectedItem {
  id: string;
  label: string;
  subLabel: string;
  kind: string;
  details: string[];
}

function getElementContextDetails(diagramState: DiagramState, nodeId: string, label: string, subLabel: string): string[] {
  const d = (diagramState.data ?? {}) as Record<string, unknown>;
  const details: string[] = [];

  if (diagramState.type === 'graph') {
    const edges = (d.edges as { from: string; to: string; weight?: number }[]) ?? [];
    const outgoing = edges
      .filter((e) => e.from === nodeId)
      .map((e) => (e.weight !== undefined ? `${e.to} (w:${e.weight})` : e.to));
    const incoming = edges
      .filter((e) => e.to === nodeId)
      .map((e) => (e.weight !== undefined ? `${e.from} (w:${e.weight})` : e.from));
    if (outgoing.length > 0) details.push(`Out → ${outgoing.join(', ')}`);
    if (incoming.length > 0) details.push(`In ← ${incoming.join(', ')}`);
    if (subLabel) details.push(`State: ${subLabel}`);
  } else if (diagramState.type === 'linkedlist') {
    const nodes = (d.nodes as { val: string; next: number | null }[]) ?? [];
    const idxMatch = nodeId.match(/node-(\d+)/);
    if (idxMatch) {
      const idx = Number(idxMatch[1]);
      const node = nodes[idx];
      if (node) {
        details.push(`Index ${idx}`);
        details.push(node.next !== null && nodes[node.next] ? `next → ${nodes[node.next].val} (#${node.next})` : 'next → null');
      }
    }
  } else if (diagramState.type === 'array' || diagramState.type === 'memory' || diagramState.type === 'memory-grid') {
    if (subLabel) details.push(`Index / Addr: ${subLabel}`);
    const pointers = (d.pointers as { index: number; label: string }[]) ?? [];
    const idxMatch = nodeId.match(/cube-(\d+)/);
    if (idxMatch) {
      const idx = Number(idxMatch[1]);
      const ptrs = pointers.filter((p) => p.index === idx).map((p) => p.label);
      if (ptrs.length > 0) details.push(`Pointers: ${ptrs.join(', ')}`);
    }
  } else if (diagramState.type === 'bitrow') {
    const idxMatch = nodeId.match(/bit-(\d+)/);
    if (idxMatch) {
      const bits = (d.bits as number[]) ?? [];
      const bitPos = bits.length - 1 - Number(idxMatch[1]);
      if (bitPos >= 0) details.push(`Bit 2^${bitPos} (weight ${1 << bitPos})`);
    }
  } else if (subLabel) {
    details.push(subLabel);
  }

  if (details.length === 0 && label) {
    details.push(`Type: ${diagramState.type}`);
  }
  return details;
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
  stepKey,
  onNextStep,
  isLast = false,
}: DiagramCanvasProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [inspected, setInspected] = useState<InspectedItem | null>(null);

  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const movedRef = useRef(false);

  // Clear inspected item when step changes
  useEffect(() => {
    setInspected(null);
  }, [stepKey]);

  // Stop auto-play at the last step
  useEffect(() => {
    if (isLast && isPlaying) {
      setIsPlaying(false);
    }
  }, [isLast, isPlaying]);

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying || !onNextStep || isLast) return;
    const timer = window.setInterval(() => {
      onNextStep();
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isPlaying, onNextStep, isLast]);

  const handleResetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setInspected(null);
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    movedRef.current = false;
    setIsDragging(true);
  }, [pan]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.hypot(dx, dy) > 4) {
      movedRef.current = true;
    }
    if (movedRef.current) {
      setPan({ x: dragStartRef.current.panX + dx, y: dragStartRef.current.panY + dy });
    }
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const wasClick = !movedRef.current;
    dragStartRef.current = null;
    setIsDragging(false);

    if (!wasClick) return;
    const targetEl = (e.target as Element | null)?.closest('[data-interactive="true"]');
    if (!targetEl) return;

    const nodeId = targetEl.getAttribute('data-node-id') || '';
    const label = targetEl.getAttribute('data-node-label') || nodeId;
    const subLabel = targetEl.getAttribute('data-node-sublabel') || '';
    const kind = targetEl.getAttribute('data-node-kind') || 'element';
    const details = getElementContextDetails(diagramState, nodeId, label, subLabel);

    setInspected((prev) =>
      prev?.id === nodeId ? null : { id: nodeId, label, subLabel, kind, details }
    );
  }, [diagramState]);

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
        touchAction: 'pan-y',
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

      {/* Top Interactive Toolbar (HTML overlay, outside SVG) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          padding: '8px 12px',
          borderBottom: '1px solid var(--border-soft, rgba(255,255,255,0.06))',
          background: 'var(--bg-card)',
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            fontSize: 11.5,
            color: 'var(--text-faint)',
            userSelect: 'none',
          }}
        >
          <MousePointerClick size={13} style={{ color: 'var(--coral)' }} />
          <span className="hidden sm:inline">Click any block or node to inspect · Drag to pan</span>
          <span className="sm:hidden">Tap block to inspect</span>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {onNextStep && (
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              disabled={isLast && !isPlaying}
              aria-label={isPlaying ? 'Pause auto-step' : 'Auto-play steps'}
              title={isPlaying ? 'Pause auto-play' : 'Auto-play steps'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '4px 9px',
                borderRadius: 6,
                border: '1px solid var(--border)',
                background: isPlaying ? 'rgba(239,111,85,0.16)' : 'transparent',
                color: isPlaying ? 'var(--coral)' : isLast ? 'var(--text-faint)' : 'var(--text-muted)',
                fontSize: 11.5,
                fontWeight: 600,
                cursor: isLast && !isPlaying ? 'not-allowed' : 'pointer',
              }}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
            aria-label="Zoom out diagram"
            title="Zoom out"
            style={toolbarBtnStyle}
          >
            <ZoomOut size={13} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.15).toFixed(2)))}
            aria-label="Zoom in diagram"
            title="Zoom in"
            style={toolbarBtnStyle}
          >
            <ZoomIn size={13} />
          </button>
          {(zoom !== 1 || pan.x !== 0 || pan.y !== 0 || inspected) && (
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset diagram view"
              title="Reset view"
              style={toolbarBtnStyle}
            >
              <RotateCcw size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Pan/Zoom Viewport */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartRef.current = null;
          setIsDragging(false);
        }}
        style={{
          cursor: isDragging ? 'grabbing' : 'grab',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          key={stepKey}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 160ms ease-out',
          }}
        >
          <Suspense fallback={<DiagramFallback />}>
            {renderDiagram(diagramState)}
          </Suspense>
        </div>
      </div>

      {/* Selected Element Inspector Strip (HTML, outside SVG) */}
      {inspected && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            padding: '8px 12px',
            borderTop: '1px solid var(--border)',
            background: 'rgba(239, 111, 85, 0.08)',
            fontSize: 12.5,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span
              style={{
                fontWeight: 700,
                color: 'var(--coral)',
                fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
              }}
            >
              {inspected.label || inspected.id}
            </span>
            {inspected.details.map((detail, idx) => (
              <span key={idx} style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                • {detail}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setInspected(null)}
            aria-label="Close inspector"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-faint)',
              cursor: 'pointer',
              padding: 2,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
});

const toolbarBtnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '4px 6px',
  borderRadius: 6,
  border: '1px solid var(--border)',
  background: 'transparent',
  color: 'var(--text-muted)',
  cursor: 'pointer',
};

export default DiagramCanvas;
