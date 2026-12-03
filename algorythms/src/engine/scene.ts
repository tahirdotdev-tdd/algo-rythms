// Unified scene model, collision-aware pointer layout, depth sorting, and auto-fitting
import {
  projectBox,
  trimConnectorToObjects,
  computeCurvedArc,
  IsoPoint,
  ProjectedGeometry,
  BoundingBox2D,
  ISO_CONSTANTS,
  isoProject,
} from './geometry';

export type ConnectorKind =
  | 'forward'        // Singly-linked forward arrow (trimmed to boundaries)
  | 'backward'       // Arced return arrow above the row (never crossing forward)
  | 'skip'           // Arced jump over intervening blocks
  | 'pointer'        // External pointer (e.g. head, top, arr[i], left, right)
  | 'callout'        // Annotative leader line
  | 'undirected'     // Graph edge with no arrowhead
  | 'bidirectional'; // Opposing arrows (e.g. doubly-linked list)

export interface SceneObjectDef {
  id: string;
  kind?: 'block' | 'slab' | 'node';
  box: {
    col: number;
    row: number;
    level: number;
    w?: number;
    d?: number;
    h?: number;
  };
  visual?: {
    label?: string;
    subLabel?: string;
    highlight?: boolean;
    hatch?: boolean;
    isStack?: boolean; // Declared as intentional vertical stacking (e.g. stack, tower)
    isGrid?: boolean;  // Declared as intentional 2D grid (e.g. O(n^2) matrix, DP table)
    color?: string;
    colors?: {
      top?: string;
      left?: string;
      right?: string;
    };
  };
}

export interface SceneConnectorDef {
  id?: string;
  from: string;      // source objectId
  to: string;        // target objectId
  kind: ConnectorKind;
  label?: string;
  color?: string;
  dashed?: boolean;
  strokeWidth?: number;
}

export interface ScenePointerDef {
  id: string;
  targetId: string;  // target objectId
  label: string;
  color?: string;
  variant?: 'coral' | 'dark' | 'light';
  offsetY?: number;
}

export interface ScenePillDef {
  id: string;
  targetId?: string;
  text: string;
  pos?: { col: number; row: number; level?: number };
  variant?: 'coral' | 'dark' | 'light';
}

export interface SceneDef {
  objects: SceneObjectDef[];
  connectors?: SceneConnectorDef[];
  pointers?: ScenePointerDef[];
  pills?: ScenePillDef[];
  padding?: number;
}

export interface ResolvedObject {
  def: SceneObjectDef;
  geometry: ProjectedGeometry;
  depthKey: number; // For isometric back-to-front sorting
}

export interface ResolvedConnector {
  id: string;
  fromId: string;
  toId: string;
  kind: ConnectorKind;
  isCurved: boolean;
  path?: string;
  start: IsoPoint;
  end: IsoPoint;
  angleDeg: number;
  color: string;
  dashed: boolean;
  strokeWidth: number;
  hasArrowHead: boolean;
  label?: string;
}

export interface ResolvedPointer {
  id: string;
  targetId: string;
  label: string;
  labelPt: IsoPoint;
  targetPt: IsoPoint;
  arrowTail: IsoPoint;
  variant: 'coral' | 'dark' | 'light';
  bbox: BoundingBox2D;
}

export interface ResolvedPill {
  id: string;
  text: string;
  pt: IsoPoint;
  anchorPt?: IsoPoint;
  variant: 'coral' | 'dark' | 'light';
  bbox: BoundingBox2D;
}

export interface ResolvedScene {
  objects: ResolvedObject[];
  connectors: ResolvedConnector[];
  pointers: ResolvedPointer[];
  pills: ResolvedPill[];
  viewBox: {
    minX: number;
    minY: number;
    width: number;
    height: number;
    svgString: string;
  };
  objectMap: Map<string, ResolvedObject>;
}

/**
 * Builds and resolves a complete isometric scene:
 * - Computes true projected geometries for all 3D objects
 * - Sorts objects back-to-front by isometric depth
 * - Connects objects via boundary-trimmed lines or collision-free curved arcs
 * - Stacks and spaces multiple pointers to avoid label overlaps
 * - Auto-fits the complete scene bounding box to the canvas with padding
 */
export function buildScene(sceneDef: SceneDef): ResolvedScene {
  const { objects: objDefs, connectors: connDefs = [], pointers: ptrDefs = [], pills: pillDefs = [], padding = 34 } = sceneDef;

  // 1. Resolve objects & geometry with strict ID deduplication
  const seenIds = new Set<string>();
  const sanitizedObjDefs = objDefs.map((def, i) => {
    let id = def.id;
    if (seenIds.has(id)) {
      id = `${id}-dup${i}`;
    }
    seenIds.add(id);
    return { ...def, id };
  });

  const objects: ResolvedObject[] = sanitizedObjDefs.map((def) => {
    const w = def.box.w ?? 1;
    const d = def.box.d ?? 1;
    const h = def.box.h ?? 1;
    const geometry = projectBox({
      col: def.box.col,
      row: def.box.row,
      level: def.box.level,
      w,
      d,
      h,
    });
    // In isometric projection, elements with smaller (col + row) are in the back.
    // Level elevation also factors in.
    const depthKey = def.box.col + def.box.row + (def.box.level * 0.001);
    return {
      def,
      geometry,
      depthKey,
    };
  });

  // Sort back-to-front (depthKey ascending)
  objects.sort((a, b) => a.depthKey - b.depthKey);

  const objectMap = new Map<string, ResolvedObject>();
  for (const obj of objects) {
    objectMap.set(obj.def.id, obj);
  }

  // 2. Resolve connectors
  const connectors: ResolvedConnector[] = [];

  for (let idx = 0; idx < connDefs.length; idx++) {
    const cDef = connDefs[idx];
    const fromObj = objectMap.get(cDef.from);
    const toObj = objectMap.get(cDef.to);
    if (!fromObj || !toObj) continue;

    const id = cDef.id ?? `conn-${cDef.from}-${cDef.to}-${idx}`;
    const color = cDef.color ?? 'var(--coral, #ef6f55)';
    const dashed = cDef.dashed ?? false;
    const strokeWidth = cDef.strokeWidth ?? 1.5;

    if (cDef.kind === 'backward' || cDef.kind === 'skip') {
      // Curved arc above the objects with dynamic clearance based on span distance
      const startPt = fromObj.geometry.topCenter;
      const endPt = toObj.geometry.topCenter;
      const dist = Math.hypot(endPt.x - startPt.x, endPt.y - startPt.y);
      const arcHeight = Math.max(48, dist * 0.35);
      const arc = computeCurvedArc(startPt, endPt, arcHeight, false);

      connectors.push({
        id,
        fromId: cDef.from,
        toId: cDef.to,
        kind: cDef.kind,
        isCurved: true,
        path: arc.path,
        start: arc.start,
        end: arc.end,
        angleDeg: arc.endTangentDeg,
        color,
        dashed,
        strokeWidth,
        hasArrowHead: true,
        label: cDef.label,
      });
    } else if (cDef.kind === 'bidirectional') {
      // Two opposing arrows offset laterally by 4px
      const trimmedForward = trimConnectorToObjects(
        fromObj.geometry.center,
        toObj.geometry.center,
        fromObj.geometry.boundaryPolygon,
        toObj.geometry.boundaryPolygon,
        5
      );
      const trimmedBackward = trimConnectorToObjects(
        toObj.geometry.center,
        fromObj.geometry.center,
        toObj.geometry.boundaryPolygon,
        fromObj.geometry.boundaryPolygon,
        5
      );

      // Lateral normal vector
      const dx = trimmedForward.end.x - trimmedForward.start.x;
      const dy = trimmedForward.end.y - trimmedForward.start.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len * 4;
      const ny = dx / len * 4;

      connectors.push({
        id: `${id}-fwd`,
        fromId: cDef.from,
        toId: cDef.to,
        kind: 'forward',
        isCurved: false,
        start: { x: trimmedForward.start.x + nx, y: trimmedForward.start.y + ny },
        end: { x: trimmedForward.end.x + nx, y: trimmedForward.end.y + ny },
        angleDeg: trimmedForward.angleDeg,
        color,
        dashed,
        strokeWidth: 1.25,
        hasArrowHead: true,
      });

      connectors.push({
        id: `${id}-back`,
        fromId: cDef.to,
        toId: cDef.from,
        kind: 'forward',
        isCurved: false,
        start: { x: trimmedBackward.start.x - nx, y: trimmedBackward.start.y - ny },
        end: { x: trimmedBackward.end.x - nx, y: trimmedBackward.end.y - ny },
        angleDeg: trimmedBackward.angleDeg,
        color: '#7ec8a4', // distinct secondary color for reverse pointer
        dashed,
        strokeWidth: 1.25,
        hasArrowHead: true,
      });
    } else {
      // Straight trimmed connector ('forward' or 'undirected')
      const hasArrow = cDef.kind !== 'undirected';
      const trimmed = trimConnectorToObjects(
        fromObj.geometry.center,
        toObj.geometry.center,
        fromObj.geometry.boundaryPolygon,
        toObj.geometry.boundaryPolygon,
        hasArrow ? 5 : 0
      );

      connectors.push({
        id,
        fromId: cDef.from,
        toId: cDef.to,
        kind: cDef.kind,
        isCurved: false,
        start: trimmed.start,
        end: trimmed.end,
        angleDeg: trimmed.angleDeg,
        color,
        dashed,
        strokeWidth,
        hasArrowHead: hasArrow,
        label: cDef.label,
      });
    }
  }

  // 3. Resolve pointers with collision detection & automatic vertical stacking
  // Compute initial placement for all pointers
  const resolvedPointers: ResolvedPointer[] = [];

  for (let idx = 0; idx < ptrDefs.length; idx++) {
    const p = ptrDefs[idx];
    const targetObj = objectMap.get(p.targetId);
    if (!targetObj) continue;

    const topPt = targetObj.geometry.topCenter;
    const charW = 7;
    const pillW = p.label.length * charW + 16;
    const pillH = 20;

    let baseOffset = 58 + (p.offsetY ?? 0);

    const makePtr = (offset: number): ResolvedPointer => {
      const labelPt: IsoPoint = {
        x: topPt.x,
        y: topPt.y - offset,
      };
      const arrowTail: IsoPoint = {
        x: labelPt.x,
        y: labelPt.y + 10,
      };
      const targetPt: IsoPoint = {
        x: topPt.x,
        y: topPt.y - 3,
      };
      const bbox: BoundingBox2D = {
        minX: labelPt.x - pillW / 2,
        maxX: labelPt.x + pillW / 2,
        minY: labelPt.y - pillH / 2,
        maxY: labelPt.y + pillH / 2,
        width: pillW,
        height: pillH,
      };
      return {
        id: p.id,
        targetId: p.targetId,
        label: p.label,
        labelPt,
        targetPt,
        arrowTail,
        variant: p.variant ?? 'coral',
        bbox,
      };
    };

    let candidate = makePtr(baseOffset);

    // Collision check against already placed pointers
    let hasOverlap = true;
    let attempts = 0;
    while (hasOverlap && attempts < 5) {
      hasOverlap = false;
      for (const existing of resolvedPointers) {
        // Check if bounding boxes overlap with 4px margin
        const overlaps = !(
          candidate.bbox.maxX + 4 <= existing.bbox.minX ||
          candidate.bbox.minX >= existing.bbox.maxX + 4 ||
          candidate.bbox.maxY + 4 <= existing.bbox.minY ||
          candidate.bbox.minY >= existing.bbox.maxY + 4
        );
        if (overlaps) {
          hasOverlap = true;
          // Elevate candidate higher than the existing pointer
          baseOffset += 26;
          candidate = makePtr(baseOffset);
          break;
        }
      }
      attempts++;
    }

    resolvedPointers.push(candidate);
  }

  const pointers = resolvedPointers;

  // 4. Resolve Pills & Annotations
  const pills: ResolvedPill[] = [];
  for (const pillDef of pillDefs) {
    let pt: IsoPoint;
    let anchorPt: IsoPoint | undefined;

    if (pillDef.targetId && objectMap.has(pillDef.targetId)) {
      const obj = objectMap.get(pillDef.targetId)!;
      anchorPt = obj.geometry.topCenter;
      pt = { x: anchorPt.x + 70, y: anchorPt.y - 35 };
    } else if (pillDef.pos) {
      pt = isoProject(pillDef.pos.col, pillDef.pos.row, pillDef.pos.level ?? 0);
    } else {
      pt = { x: 0, y: -40 };
    }

    const pillW = pillDef.text.length * 6.5 + 20;
    const pillH = 22;
    const bbox: BoundingBox2D = {
      minX: pt.x - pillW / 2,
      maxX: pt.x + pillW / 2,
      minY: pt.y - pillH / 2,
      maxY: pt.y + pillH / 2,
      width: pillW,
      height: pillH,
    };

    pills.push({
      id: pillDef.id,
      text: pillDef.text,
      pt,
      anchorPt,
      variant: pillDef.variant ?? 'dark',
      bbox,
    });
  }

  // 5. Compute global bounding box auto-fit
  const allX: number[] = [];
  const allY: number[] = [];

  // Include object bounding boxes
  for (const obj of objects) {
    allX.push(obj.geometry.bbox.minX, obj.geometry.bbox.maxX);
    allY.push(obj.geometry.bbox.minY, obj.geometry.bbox.maxY);
  }

  // Include connectors (and curve control points)
  for (const c of connectors) {
    allX.push(c.start.x, c.end.x);
    allY.push(c.start.y, c.end.y);
  }

  // Include pointers
  for (const p of pointers) {
    allX.push(p.bbox.minX, p.bbox.maxX);
    allY.push(p.bbox.minY, p.bbox.maxY);
  }

  // Include pills
  for (const pl of pills) {
    allX.push(pl.bbox.minX, pl.bbox.maxX);
    allY.push(pl.bbox.minY, pl.bbox.maxY);
  }

  if (allX.length === 0) {
    allX.push(-100, 100);
    allY.push(-60, 60);
  }

  const rawMinX = Math.min(...allX);
  const rawMaxX = Math.max(...allX);
  const rawMinY = Math.min(...allY);
  const rawMaxY = Math.max(...allY);

  const minX = Math.floor(rawMinX - padding);
  const minY = Math.floor(rawMinY - padding);
  const width = Math.ceil(rawMaxX - rawMinX + padding * 2);
  const height = Math.ceil(rawMaxY - rawMinY + padding * 2);

  const viewBox = {
    minX,
    minY,
    width,
    height,
    svgString: `${minX} ${minY} ${width} ${height}`,
  };

  return {
    objects,
    connectors,
    pointers,
    pills,
    viewBox,
    objectMap,
  };
}
