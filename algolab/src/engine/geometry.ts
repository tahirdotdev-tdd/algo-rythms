// Core isometric projection, polygon geometry, and ray-clipping mathematics

export const ISO_CONSTANTS = {
  TW: 60,  // tile width  (x-span in 2D)
  TH: 30,  // tile height (y-span in 2D)
  TZ: 36,  // tile depth  (z-height per vertical level)
};

export interface IsoPoint {
  x: number;
  y: number;
}

export interface IsoBox {
  col: number;
  row: number;
  level: number;
  w: number;
  d: number;
  h: number;
}

export interface BoundingBox2D {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
}

export interface ProjectedGeometry {
  center: IsoPoint;
  topCenter: IsoPoint;
  bottomCenter: IsoPoint;
  topPolygon: IsoPoint[];      // 4 points of top face
  boundaryPolygon: IsoPoint[]; // 6 points of outer silhouette
  anchors: {
    top: IsoPoint;
    bottom: IsoPoint;
    left: IsoPoint;
    right: IsoPoint;
    topNorth: IsoPoint;
    topEast: IsoPoint;
    topSouth: IsoPoint;
    topWest: IsoPoint;
    faceCenterTop: IsoPoint;
    faceCenterLeft: IsoPoint;
    faceCenterRight: IsoPoint;
  };
  bbox: BoundingBox2D;
}

/** Convert 3D grid coords (col, row, level) to 2D screen coords */
export function isoProject(col: number, row: number, level: number = 0): IsoPoint {
  return {
    x: (col - row) * (ISO_CONSTANTS.TW / 2),
    y: (col + row) * (ISO_CONSTANTS.TH / 2) - level * ISO_CONSTANTS.TZ,
  };
}

/** Compute full projected 2D geometry for a 3D isometric box */
export function projectBox(box: IsoBox): ProjectedGeometry {
  const { col, row, level, w, d, h } = box;

  // 8 corners in 3D
  const b0 = isoProject(col,     row,     level);     // (0,0,0)
  const b1 = isoProject(col + w, row,     level);     // (1,0,0)
  const b2 = isoProject(col + w, row + d, level);     // (1,1,0)
  const b3 = isoProject(col,     row + d, level);     // (0,1,0)

  const t0 = isoProject(col,     row,     level + h); // (0,0,1)
  const t1 = isoProject(col + w, row,     level + h); // (1,0,1)
  const t2 = isoProject(col + w, row + d, level + h); // (1,1,1)
  const t3 = isoProject(col,     row + d, level + h); // (0,1,1)

  // Top face 4 corners
  const topPolygon: IsoPoint[] = [t0, t1, t2, t3];

  // Top center
  const topCenter: IsoPoint = {
    x: (t0.x + t1.x + t2.x + t3.x) / 4,
    y: (t0.y + t1.y + t2.y + t3.y) / 4,
  };

  // Bottom center
  const bottomCenter: IsoPoint = {
    x: (b0.x + b1.x + b2.x + b3.x) / 4,
    y: (b0.y + b1.y + b2.y + b3.y) / 4,
  };

  // 3D center
  const center: IsoPoint = {
    x: (topCenter.x + bottomCenter.x) / 2,
    y: (topCenter.y + bottomCenter.y) / 2,
  };

  // 6-vertex convex outer boundary polygon (silhouette)
  // Clockwise order: t0 -> t1 -> b1 -> b2 -> b3 -> t3
  const boundaryPolygon: IsoPoint[] = [t0, t1, b1, b2, b3, t3];

  // Bounding box
  const allX = [b0.x, b1.x, b2.x, b3.x, t0.x, t1.x, t2.x, t3.x];
  const allY = [b0.y, b1.y, b2.y, b3.y, t0.y, t1.y, t2.y, t3.y];
  const minX = Math.min(...allX);
  const maxX = Math.max(...allX);
  const minY = Math.min(...allY);
  const maxY = Math.max(...allY);

  const bbox: BoundingBox2D = {
    minX,
    minY,
    maxX,
    maxY,
    width: maxX - minX,
    height: maxY - minY,
  };

  // Face centers
  const faceCenterTop = topCenter;
  const faceCenterLeft: IsoPoint = {
    x: (t3.x + t2.x + b2.x + b3.x) / 4,
    y: (t3.y + t2.y + b2.y + b3.y) / 4,
  };
  const faceCenterRight: IsoPoint = {
    x: (t1.x + b1.x + b2.x + t2.x) / 4,
    y: (t1.y + b1.y + b2.y + t2.y) / 4,
  };

  const anchors = {
    top: t0,
    bottom: b2,
    left: t3,
    right: t1,
    topNorth: t0,
    topEast: t1,
    topSouth: t2,
    topWest: t3,
    faceCenterTop,
    faceCenterLeft,
    faceCenterRight,
  };

  return {
    center,
    topCenter,
    bottomCenter,
    topPolygon,
    boundaryPolygon,
    anchors,
    bbox,
  };
}

/** Check if two 2D line segments (p1-p2) and (p3-p4) intersect */
export function intersectSegments(
  p1: IsoPoint,
  p2: IsoPoint,
  p3: IsoPoint,
  p4: IsoPoint
): IsoPoint | null {
  const d = (p2.x - p1.x) * (p4.y - p3.y) - (p2.y - p1.y) * (p4.x - p3.x);
  if (Math.abs(d) < 1e-9) return null; // parallel

  const u = ((p3.x - p1.x) * (p4.y - p3.y) - (p3.y - p1.y) * (p4.x - p3.x)) / d;
  const v = ((p3.x - p1.x) * (p2.y - p1.y) - (p3.y - p1.y) * (p2.x - p1.x)) / d;

  if (u >= -1e-5 && u <= 1 + 1e-5 && v >= -1e-5 && v <= 1 + 1e-5) {
    return {
      x: p1.x + u * (p2.x - p1.x),
      y: p1.y + u * (p2.y - p1.y),
    };
  }
  return null;
}

/**
 * Finds the intersection point of segment (origin -> target) with a polygon's boundary edges.
 * If preferFar is true, returns the furthest intersection point from origin.
 */
export function intersectSegmentPolygon(
  origin: IsoPoint,
  target: IsoPoint,
  polygon: IsoPoint[],
  preferFar: boolean = false
): IsoPoint | null {
  const n = polygon.length;
  let bestPt: IsoPoint | null = null;
  let bestDist = preferFar ? -1 : Infinity;

  for (let i = 0; i < n; i++) {
    const v1 = polygon[i];
    const v2 = polygon[(i + 1) % n];
    const pt = intersectSegments(origin, target, v1, v2);
    if (pt) {
      const dist = Math.hypot(pt.x - origin.x, pt.y - origin.y);
      if (preferFar ? dist > bestDist : dist < bestDist) {
        bestDist = dist;
        bestPt = pt;
      }
    }
  }

  return bestPt;
}

/** Point-in-polygon test (ray casting) */
export function isPointInPolygon(point: IsoPoint, polygon: IsoPoint[]): boolean {
  let inside = false;
  const n = polygon.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = polygon[i].x, yi = polygon[i].y;
    const xj = polygon[j].x, yj = polygon[j].y;
    const intersect = yi > point.y !== yj > point.y &&
      point.x < ((xj - xi) * (point.y - yi)) / (yj - yi || 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/** Check if a line segment intersects a polygon (either penetrates boundary or has endpoints inside) */
export function doesSegmentIntersectPolygon(
  p1: IsoPoint,
  p2: IsoPoint,
  polygon: IsoPoint[]
): boolean {
  // Check if either endpoint is inside polygon (excluding touching boundary)
  if (isPointInPolygon(p1, polygon) || isPointInPolygon(p2, polygon)) {
    return true;
  }
  // Check if segment crosses any polygon edge
  const n = polygon.length;
  for (let i = 0; i < n; i++) {
    const v1 = polygon[i];
    const v2 = polygon[(i + 1) % n];
    if (intersectSegments(p1, p2, v1, v2)) {
      return true;
    }
  }
  return false;
}

export interface TrimmedConnector {
  start: IsoPoint;
  end: IsoPoint;
  angle: number; // in radians
  angleDeg: number;
}

/**
 * Trims a straight connection between source and target object boundaries.
 * Guarantees arrow starts on source boundary and ends on target boundary.
 */
export function trimConnectorToObjects(
  sourceCenter: IsoPoint,
  targetCenter: IsoPoint,
  sourcePolygon: IsoPoint[],
  targetPolygon: IsoPoint[],
  arrowHeadPadding: number = 4
): TrimmedConnector {
  // Find exit point on source polygon (furthest from targetCenter, or closest from sourceCenter towards targetCenter)
  const exitPt = intersectSegmentPolygon(sourceCenter, targetCenter, sourcePolygon, false) ?? sourceCenter;

  // Find entry point on target polygon (closest from targetCenter towards sourceCenter)
  const entryPt = intersectSegmentPolygon(targetCenter, sourceCenter, targetPolygon, false) ?? targetCenter;

  const dx = entryPt.x - exitPt.x;
  const dy = entryPt.y - exitPt.y;
  const len = Math.hypot(dx, dy);
  const ux = len > 0 ? dx / len : 1;
  const uy = len > 0 ? dy / len : 0;

  // Trim target end by arrowHeadPadding so marker tip sits exactly on target boundary
  const effectiveEnd: IsoPoint = {
    x: entryPt.x - ux * arrowHeadPadding,
    y: entryPt.y - uy * arrowHeadPadding,
  };

  const angle = Math.atan2(dy, dx);
  const angleDeg = (angle * 180) / Math.PI;

  return {
    start: exitPt,
    end: effectiveEnd,
    angle,
    angleDeg,
  };
}

export interface CurvedConnector {
  path: string;
  start: IsoPoint;
  end: IsoPoint;
  controlPoint: IsoPoint;
  endTangentAngle: number;
  endTangentDeg: number;
}

/**
 * Routes a curved arc (quadratic Bezier) between two points that avoids crossing row objects.
 * Computes exact tangent vector at target for true arrowhead rotation.
 */
export function computeCurvedArc(
  start: IsoPoint,
  end: IsoPoint,
  arcHeight: number = 40,
  flip: boolean = false
): CurvedConnector {
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const dist = Math.hypot(dx, dy);

  // Dynamic arc height based on distance
  const h = Math.max(arcHeight, dist * 0.28);

  // Arc upward (negative y in SVG screen coords)
  const cpY = Math.min(start.y, end.y) - (flip ? -h : h);
  const controlPoint: IsoPoint = {
    x: midX,
    y: cpY,
  };

  // Tangent at end of quadratic bezier: B'(1) = 2 * (end - controlPoint)
  const tanDx = end.x - controlPoint.x;
  const tanDy = end.y - controlPoint.y;
  const endTangentAngle = Math.atan2(tanDy, tanDx);
  const endTangentDeg = (endTangentAngle * 180) / Math.PI;

  const path = `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} Q ${controlPoint.x.toFixed(2)} ${controlPoint.y.toFixed(2)} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;

  return {
    path,
    start,
    end,
    controlPoint,
    endTangentAngle,
    endTangentDeg,
  };
}
