import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { trimConnectorToObjects, IsoPoint } from '../../engine/geometry';

interface GraphNode {
  id: string;
  x: number;
  y: number;
}

interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
  directed?: boolean;
}

interface GraphDiagramProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  visited?: string[];
  current?: string;
  className?: string;
  style?: React.CSSProperties;
}

const NODE_R = 15;

/** Convert a circular node to an 8-point polygon for exact ray-clipping */
function circleToPolygon(center: IsoPoint, radius: number): IsoPoint[] {
  const pts: IsoPoint[] = [];
  const segments = 12;
  for (let i = 0; i < segments; i++) {
    const angle = (i * 2 * Math.PI) / segments;
    pts.push({
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius,
    });
  }
  return pts;
}

export const GraphDiagram: React.FC<GraphDiagramProps> = ({
  nodes,
  edges,
  visited = [],
  current = '',
  className,
  style,
}) => {
  if (nodes.length === 0) return <svg width="100" height="60" />;

  const nodeMap = useMemo(() => new Map<string, GraphNode>(nodes.map((n) => [n.id, n])), [nodes]);

  // Trimmed connectors with collision-free weight label positions
  const connectors = useMemo(() => {
    const placedWeights: { x: number; y: number }[] = [];
    return edges.map((e, idx) => {
      const src = nodeMap.get(e.from);
      const dst = nodeMap.get(e.to);
      if (!src || !dst) return null;

      const srcCenter = { x: src.x, y: src.y };
      const dstCenter = { x: dst.x, y: dst.y };
      const srcPoly = circleToPolygon(srcCenter, NODE_R);
      const dstPoly = circleToPolygon(dstCenter, NODE_R);

      const hasArrow = e.directed !== false;
      const trimmed = trimConnectorToObjects(srcCenter, dstCenter, srcPoly, dstPoly, hasArrow ? 5 : 0);

      const isVisitedEdge = visited.includes(e.from) && visited.includes(e.to);
      const color = isVisitedEdge ? '#7ec8a4' : 'var(--iso-edge, rgba(100,100,120,0.6))';

      const dx = trimmed.end.x - trimmed.start.x;
      const dy = trimmed.end.y - trimmed.start.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;

      let midX = (trimmed.start.x + trimmed.end.x) / 2 + nx * 9;
      let midY = (trimmed.start.y + trimmed.end.y) / 2 + ny * 9;

      if (e.weight !== undefined) {
        const candidates = [0.5, 0.35, 0.65, 0.25, 0.75];
        for (const t of candidates) {
          const cx = trimmed.start.x + dx * t + nx * 9;
          const cy = trimmed.start.y + dy * t + ny * 9;
          const collides = placedWeights.some((p) => Math.abs(p.x - cx) < 16 && Math.abs(p.y - cy) < 14);
          if (!collides) {
            midX = cx;
            midY = cy;
            break;
          }
        }
        placedWeights.push({ x: midX, y: midY });
      }

      return {
        id: `graph-edge-${e.from}-${e.to}-${idx}`,
        from: e.from,
        to: e.to,
        start: trimmed.start,
        end: trimmed.end,
        angleDeg: trimmed.angleDeg,
        hasArrow,
        color,
        weight: e.weight,
        midX,
        midY,
      };
    }).filter(Boolean);
  }, [edges, nodeMap, visited]);

  // Auto-fit bounding box
  const viewBox = useMemo(() => {
    const xs = nodes.map((n) => n.x);
    const ys = nodes.map((n) => n.y);
    const minX = Math.min(...xs) - 45;
    const minY = Math.min(...ys) - 45;
    const maxX = Math.max(...xs) + 45;
    const maxY = Math.max(...ys) + 45;
    return `${minX} ${minY} ${maxX - minX} ${maxY - minY}`;
  }, [nodes]);

  return (
    <svg
      viewBox={viewBox}
      width="100%"
      className={className}
      style={{ overflow: 'visible', width: '100%', height: 'auto', maxHeight: '480px', ...style }}
      aria-hidden="true"
    >
      <defs>
        <filter id="graph-glow-filter" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feFlood floodColor="#ef6f55" floodOpacity="0.6" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Edges Layer (Trimmed directly to node borders) */}
      <g id="graph-edges">
        {connectors.map((c) => {
          if (!c) return null;
          return (
            <g key={c.id}>
              <line
                x1={c.start.x}
                y1={c.start.y}
                x2={c.end.x}
                y2={c.end.y}
                stroke={c.color}
                strokeWidth={1.5}
                strokeLinecap="round"
              />
              {c.hasArrow && (
                <polygon
                  points="-6,-3 0,0 -6,3"
                  transform={`translate(${c.end.x}, ${c.end.y}) rotate(${c.angleDeg})`}
                  fill={c.color}
                />
              )}
              {c.weight !== undefined && (
                <text
                  x={c.midX}
                  y={c.midY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="'JetBrains Mono', monospace"
                  fill="var(--text-muted, #9ba0aa)"
                  style={{ userSelect: 'none' }}
                >
                  {c.weight}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* Nodes Layer */}
      <g id="graph-nodes">
        {nodes.map((node, i) => {
          const isVisited = visited.includes(node.id);
          const isCurrent = node.id === current;

          const fillColor = isCurrent
            ? '#d84315'
            : isVisited
            ? '#7ec8a4'
            : 'var(--iso-top, #e8dcc8)';

          const strokeColor = isCurrent
            ? '#bf360c'
            : isVisited
            ? '#5fab87'
            : 'var(--iso-stroke, rgba(0,0,0,0.2))';

          // Contrast: deep coral => white (5.2:1); cream & green => dark espresso (8+:1)
          const textColor = isCurrent ? '#ffffff' : '#1a1714';

          return (
            <motion.g
              key={node.id}
              data-interactive="true"
              data-node-id={node.id}
              data-node-label={node.id}
              data-node-sublabel={isCurrent ? 'current' : isVisited ? 'visited' : 'unvisited'}
              data-node-kind="graph-node"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{
                scale: isCurrent ? 1.15 : 1,
                opacity: 1,
              }}
              whileHover={{ scale: isCurrent ? 1.2 : 1.08 }}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 22,
                delay: i * 0.03,
              }}
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center center',
                cursor: 'pointer',
              }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={NODE_R}
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={isCurrent ? 2 : 1.5}
                filter={isCurrent ? 'url(#graph-glow-filter)' : undefined}
              />
              <text
                x={node.x}
                y={node.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="'JetBrains Mono', monospace"
                fill={textColor}
                style={{ userSelect: 'none', pointerEvents: 'none' }}
              >
                {node.id}
              </text>
            </motion.g>
          );
        })}
      </g>
    </svg>
  );
};

export default React.memo(GraphDiagram);
