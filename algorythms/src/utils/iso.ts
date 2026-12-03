// Isometric projection helpers
// Grid coordinate system: (col, row, level)
// Origin is at the front-bottom corner of the grid
// Tile width/height constants

export const ISO = {
  TW: 60,  // tile width  (x-span in 2D)
  TH: 30,  // tile height (y-span in 2D)
  TZ: 36,  // tile depth  (z-height per level)
};

export interface IsoPoint {
  x: number;
  y: number;
}

/** Convert 3D grid coords to 2D screen coords (isometric projection) */
export function iso(col: number, row: number, level: number = 0): IsoPoint {
  return {
    x: (col - row) * (ISO.TW / 2),
    y: (col + row) * (ISO.TH / 2) - level * ISO.TZ,
  };
}

/** Build a hex string of isometric polygon points for a face */
export function isoPoints(...pts: IsoPoint[]): string {
  return pts.map(p => `${p.x},${p.y}`).join(' ');
}

/**
 * Returns the three faces (top, left, right) of an isometric block
 * at grid position (col, row) at given level, spanning (w, d, h) tiles.
 * Colors follow: top face = lightest, left = mid, right = darkest
 */
export interface BlockFaces {
  top:   string;  // polygon points
  left:  string;
  right: string;
}

export function blockFaces(
  col: number,
  row: number,
  level: number = 0,
  w: number = 1,
  d: number = 1,
  h: number = 1,
): BlockFaces {
  // 8 corners of the block
  const c = (dc: number, dr: number, dl: number) => iso(col + dc * w, row + dr * d, level + dl * h);

  // Top face (z+1 level)
  const top = isoPoints(
    c(0, 0, 1),
    c(1, 0, 1),
    c(1, 1, 1),
    c(0, 1, 1),
  );

  // Left face (row side)
  const left = isoPoints(
    c(0, 1, 0),
    c(0, 1, 1),
    c(1, 1, 1),
    c(1, 1, 0),
  );

  // Right face (col side)
  const right = isoPoints(
    c(1, 0, 0),
    c(1, 0, 1),
    c(1, 1, 1),
    c(1, 1, 0),
  );

  return { top, left, right };
}

/**
 * Returns SVG path string for a diamond-shaped isometric floor tile at (col, row)
 */
export function floorTile(col: number, row: number): string {
  const a = iso(col,     row,     0);
  const b = iso(col + 1, row,     0);
  const c = iso(col + 1, row + 1, 0);
  const d = iso(col,     row + 1, 0);
  return `M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y} L ${d.x} ${d.y} Z`;
}

/**
 * Compute bounding box of an array of IsoPoints
 */
export function boundingBox(points: IsoPoint[]): {
  minX: number; minY: number; maxX: number; maxY: number;
  width: number; height: number;
} {
  const xs = points.map(p => p.x);
  const ys = points.map(p => p.y);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);
  return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY };
}

/**
 * Generate a grid of floor tiles and return their path string
 */
export function isoGrid(cols: number, rows: number): string {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => floorTile(c, r)).join(' ')
  ).join(' ');
}

/**
 * Compute the center point of a block's top face (for label placement)
 */
export function blockTopCenter(col: number, row: number, level: number = 0): IsoPoint {
  const tl = iso(col,     row,     level + 1);
  const tr = iso(col + 1, row,     level + 1);
  const br = iso(col + 1, row + 1, level + 1);
  const bl = iso(col,     row + 1, level + 1);
  return {
    x: (tl.x + tr.x + br.x + bl.x) / 4,
    y: (tl.y + tr.y + br.y + bl.y) / 4,
  };
}

/**
 * Compute the center of a block's left face (for side label)
 */
export function blockLeftCenter(col: number, row: number, level: number = 0): IsoPoint {
  const tl = iso(col,     row + 1, level);
  const tr = iso(col + 1, row + 1, level);
  const bl = iso(col,     row + 1, level + 1);
  const br = iso(col + 1, row + 1, level + 1);
  return {
    x: (tl.x + tr.x + br.x + bl.x) / 4,
    y: (tl.y + tr.y + br.y + bl.y) / 4,
  };
}

/**
 * Interpolate between two IsoPoints (for smooth animations)
 */
export function lerp(a: IsoPoint, b: IsoPoint, t: number): IsoPoint {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}
