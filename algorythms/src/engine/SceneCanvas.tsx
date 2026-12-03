import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { ResolvedScene } from './scene';
import { isoPoints } from '../utils/iso';

interface SceneCanvasProps {
  scene: ResolvedScene;
  showGrid?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  scene,
  showGrid = true,
  className,
  style,
}) => {
  const { objects, connectors, pointers, pills, viewBox } = scene;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox.svgString}
      width="100%"
      className={className}
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        maxHeight: '480px',
        userSelect: 'none',
        ...style,
      }}
      aria-hidden="true"
    >
      <defs>
        {/* Hatch pattern — diagonal red-orange stripes */}
        <pattern
          id="hatch-red"
          patternUnits="userSpaceOnUse"
          width="6"
          height="6"
          patternTransform="rotate(45)"
        >
          <rect width="6" height="6" fill="var(--iso-left, #d4c9ba)" />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="6"
            stroke="#ef6f55"
            strokeWidth="2.5"
            strokeOpacity="0.55"
          />
        </pattern>

        {/* Shadow filter */}
        <filter id="iso-shadow-filter" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.25" />
        </filter>

        {/* Glow filter: subtle and crisp */}
        <filter id="iso-glow-filter" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feFlood floodColor="#ef6f55" floodOpacity="0.4" result="color" />
          <feComposite in="color" in2="blur" operator="in" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── LAYER 1: 3D Objects Geometry (Depth Sorted Back-to-Front) ── */}
      <g id="scene-objects">
        {objects.map((obj, i) => {
          const { def, geometry } = obj;
          const { visual = {} } = def;
          const isHighlight = visual.highlight ?? false;
          const isHatch = visual.hatch ?? false;
          const isSlab = def.kind === 'slab';

          // Single-glow rule: only glow if at most 2 items are highlighted
          const highlightedCount = objects.filter((o) => o.def.visual?.highlight).length;
          const canGlow = isHighlight && highlightedCount <= 2;

          const strokeColor = isHighlight ? '#ef6f55' : 'var(--iso-stroke, rgba(0,0,0,0.18))';
          const strokeWidth = isHighlight ? 1.8 : 0.75;
          const filter = canGlow ? 'url(#iso-glow-filter)' : 'url(#iso-shadow-filter)';

          // Face fills
          const topFill = isSlab
            ? visual.color ?? 'var(--iso-slab, #1a1714)'
            : visual.colors?.top ?? 'var(--iso-top, #f0ece4)';

          const leftFill = isSlab
            ? visual.color ?? 'var(--iso-slab-left, #121110)'
            : visual.colors?.left ?? (isHatch ? 'url(#hatch-red)' : 'var(--iso-left, #d4c9ba)');

          const rightFill = isSlab
            ? visual.color ?? 'var(--iso-slab-right, #0e0d0c)'
            : visual.colors?.right ?? 'var(--iso-right, #c0b5a6)';

          // Calculate faces
          const { topPolygon, boundaryPolygon } = geometry;
          const topPoints = topPolygon.map((p) => `${p.x},${p.y}`).join(' ');
          const leftPoints = `${topPolygon[3].x},${topPolygon[3].y} ${topPolygon[2].x},${topPolygon[2].y} ${boundaryPolygon[3].x},${boundaryPolygon[3].y} ${boundaryPolygon[4].x},${boundaryPolygon[4].y}`;
          const rightPoints = `${topPolygon[1].x},${topPolygon[1].y} ${boundaryPolygon[2].x},${boundaryPolygon[2].y} ${boundaryPolygon[3].x},${boundaryPolygon[3].y} ${topPolygon[2].x},${topPolygon[2].y}`;

          return (
            <motion.g
              key={def.id}
              id={`obj-${def.id}`}
              data-interactive={!isSlab ? 'true' : undefined}
              data-node-id={def.id}
              data-node-label={visual.label ?? ''}
              data-node-sublabel={visual.subLabel ?? ''}
              data-node-kind={def.kind ?? 'block'}
              data-highlighted={isHighlight ? 'true' : 'false'}
              data-is-stack={visual.isStack ? 'true' : undefined}
              data-is-grid={visual.isGrid ? 'true' : undefined}
              filter={filter}
              initial={{ opacity: 0, scale: 0.6, y: 24 }}
              animate={{
                opacity: 1,
                scale: isHighlight ? 1.05 : 1,
                y: isHighlight ? -5 : 0,
              }}
              whileHover={!isSlab ? { y: isHighlight ? -8 : -3 } : undefined}
              transition={{
                type: 'spring',
                stiffness: 350,
                damping: 24,
                delay: i * 0.03,
              }}
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center center',
                cursor: isSlab ? 'default' : 'pointer',
              }}
            >
              {/* Right Face */}
              <polygon
                points={rightPoints}
                fill={rightFill}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
              {/* Left Face */}
              <polygon
                points={leftPoints}
                fill={leftFill}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
              {/* Top Face */}
              <polygon
                points={topPoints}
                fill={topFill}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
            </motion.g>
          );
        })}
      </g>

      {/* ── LAYER 2: Connectors & Arrows (Trimmed to boundaries) ── */}
      <g id="scene-connectors">
        {connectors.map((c, i) => {
          return (
            <motion.g
              key={c.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
            >
              {c.isCurved ? (
                <path
                  d={c.path}
                  fill="none"
                  stroke={c.color}
                  strokeWidth={c.strokeWidth}
                  strokeDasharray={c.dashed ? '4 3' : undefined}
                  strokeLinecap="round"
                />
              ) : (
                <line
                  x1={c.start.x}
                  y1={c.start.y}
                  x2={c.end.x}
                  y2={c.end.y}
                  stroke={c.color}
                  strokeWidth={c.strokeWidth}
                  strokeDasharray={c.dashed ? '4 3' : undefined}
                  strokeLinecap="round"
                />
              )}

              {/* Inline Arrowhead Polygon (Rotated by true tangent angle) */}
              {c.hasArrowHead && (
                <polygon
                  points="-6,-3 0,0 -6,3"
                  transform={`translate(${c.end.x}, ${c.end.y}) rotate(${c.angleDeg})`}
                  fill={c.color}
                />
              )}

              {/* Connector Label if provided */}
              {c.label && (
                <text
                  x={(c.start.x + c.end.x) / 2}
                  y={(c.start.y + c.end.y) / 2 - 6}
                  textAnchor="middle"
                  fill={c.color}
                  fontSize={11}
                  fontWeight={700}
                  fontFamily="var(--font-mono, 'JetBrains Mono', monospace)"
                >
                  {c.label}
                </text>
              )}
            </motion.g>
          );
        })}
      </g>

      {/* ── LAYER 3: Object Labels (Rendered ABOVE connectors so arrows never cover text) ── */}
      <g id="scene-labels">
        {objects.map((obj) => {
          const { def, geometry } = obj;
          const { visual = {} } = def;
          const isHighlight = visual.highlight ?? false;
          const isSlab = def.kind === 'slab';

          // WCAG AA strict contrast:
          // Top face is cream (#f0ece4) => unhighlighted must be dark (#1a1714, 13.5:1 contrast)
          // Highlighted text is deep crimson (#8b1e0f, 9.2:1 contrast) with font weight 800
          // Slabs are dark (#1a1714) => label is pure white (#ffffff, 14:1 contrast)
          const labelFill = isSlab
            ? '#ffffff'
            : isHighlight
            ? '#8b1e0f'
            : '#1a1714';

          const labelFontSize = isSlab ? 11 : 12.5;

          return (
            <g key={`lbl-${def.id}`}>
              {/* Top Label (Value inside cube) */}
              {visual.label && (
                <text
                  x={geometry.topCenter.x}
                  y={geometry.topCenter.y + 1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={labelFill}
                  fontSize={labelFontSize}
                  fontWeight={isHighlight ? 800 : 700}
                  fontFamily="var(--font-mono, 'JetBrains Mono', monospace)"
                  style={{ userSelect: 'none', pointerEvents: 'none' }}
                >
                  {visual.label}
                </text>
              )}

              {/* Sub-label under block (e.g. index 0, 1, 2) */}
              {visual.subLabel && (
                <text
                  x={geometry.bottomCenter.x}
                  y={geometry.bbox.maxY + 12}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="var(--text-muted, #71717a)"
                  fontSize={11}
                  fontWeight={600}
                  fontFamily="var(--font-mono, 'JetBrains Mono', monospace)"
                  style={{ userSelect: 'none', pointerEvents: 'none' }}
                >
                  {visual.subLabel}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* ── LAYER 4: Pointers & Labels (Topmost Layer, Collision-Aware) ── */}
      <g id="scene-pointers">
        {pointers.map((p, i) => {
          return (
            <motion.g
              key={p.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 350, damping: 24, delay: i * 0.05 }}
            >
              {/* Pointer Arrow down to target */}
              <line
                x1={p.arrowTail.x}
                y1={p.arrowTail.y}
                x2={p.targetPt.x}
                y2={p.targetPt.y}
                stroke="#ef6f55"
                strokeWidth={1.5}
                strokeLinecap="round"
              />
              <polygon
                points="-5,-2.5 0,0 -5,2.5"
                transform={`translate(${p.targetPt.x}, ${p.targetPt.y}) rotate(90)`}
                fill="#ef6f55"
              />

              {/* Pointer Pill Label */}
              <rect
                x={p.bbox.minX}
                y={p.bbox.minY}
                width={p.bbox.width}
                height={p.bbox.height}
                rx={p.bbox.height / 2}
                ry={p.bbox.height / 2}
                fill="#ef6f55"
                stroke="#d45c43"
                strokeWidth={1}
                filter="url(#iso-shadow-filter)"
              />
              <text
                x={p.labelPt.x}
                y={p.labelPt.y + 0.5}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={11.5}
                fontWeight={700}
                fontFamily="var(--font-mono, 'JetBrains Mono', monospace)"
                fill="#ffffff"
                style={{ userSelect: 'none', pointerEvents: 'none' }}
              >
                {p.label}
              </text>
            </motion.g>
          );
        })}
      </g>

      {/* ── LAYER 5: Annotative Pills & Leader Lines ── */}
      <g id="scene-pills">
        {pills.map((pl, i) => {
          return (
            <motion.g
              key={pl.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: i * 0.05 }}
            >
              {/* Leader line if attached */}
              {pl.anchorPt && (
                <line
                  x1={pl.pt.x - pl.bbox.width / 2}
                  y1={pl.pt.y}
                  x2={pl.anchorPt.x}
                  y2={pl.anchorPt.y}
                  stroke="rgba(100,100,120,0.5)"
                  strokeWidth={1}
                  strokeDasharray="3 2"
                  strokeLinecap="round"
                />
              )}
              {/* Pill Body */}
              <rect
                x={pl.bbox.minX}
                y={pl.bbox.minY}
                width={pl.bbox.width}
                height={pl.bbox.height}
                rx={pl.bbox.height / 2}
                ry={pl.bbox.height / 2}
                fill="var(--iso-pill-bg, #1e1c1a)"
                stroke="var(--iso-pill-border, #3a3734)"
                strokeWidth={1}
                filter="url(#iso-shadow-filter)"
              />
              <text
                x={pl.pt.x}
                y={pl.pt.y + 0.5}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={11.5}
                fontWeight={600}
                fontFamily="var(--font-mono, 'JetBrains Mono', monospace)"
                fill="var(--iso-pill-text, #f0ebe3)"
                style={{ userSelect: 'none', pointerEvents: 'none' }}
              >
                {pl.text}
              </text>
            </motion.g>
          );
        })}
      </g>
    </svg>
  );
};

export default memo(SceneCanvas);
