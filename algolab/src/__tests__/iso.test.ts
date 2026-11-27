import { describe, it, expect } from 'vitest';
import {
  iso,
  blockFaces,
  floorTile,
  boundingBox,
  isoGrid,
  blockTopCenter,
  blockLeftCenter,
  lerp,
  ISO,
} from '../utils/iso';

describe('Isometric Projection Helper Math', () => {
  it('projects origin (0,0,0) to screen origin (0,0)', () => {
    const pt = iso(0, 0, 0);
    expect(pt.x).toBe(0);
    expect(pt.y).toBe(0);
  });

  it('moves right and down along the column axis (1,0,0)', () => {
    const pt = iso(1, 0, 0);
    expect(pt.x).toBe(ISO.TW / 2);
    expect(pt.y).toBe(ISO.TH / 2);
  });

  it('moves left and down along the row axis (0,1,0)', () => {
    const pt = iso(0, 1, 0);
    expect(pt.x).toBe(-ISO.TW / 2);
    expect(pt.y).toBe(ISO.TH / 2);
  });

  it('moves upward in 2D screen space as level (Z) increases', () => {
    const level0 = iso(0, 0, 0);
    const level1 = iso(0, 0, 1);
    expect(level1.x).toBe(level0.x);
    expect(level1.y).toBe(level0.y - ISO.TZ);
  });

  it('computes correct block faces (top, left, right) polygon points', () => {
    const faces = blockFaces(1, 1, 0, 1, 1, 1);
    expect(faces.top).toBeTruthy();
    expect(faces.left).toBeTruthy();
    expect(faces.right).toBeTruthy();
    expect(faces.top.split(' ').length).toBe(4);
    expect(faces.left.split(' ').length).toBe(4);
    expect(faces.right.split(' ').length).toBe(4);
  });

  it('calculates accurate bounding box of 3D points', () => {
    const pts = [
      { x: -50, y: 10 },
      { x: 100, y: 80 },
      { x: 20, y: -40 },
    ];
    const bbox = boundingBox(pts);
    expect(bbox.minX).toBe(-50);
    expect(bbox.maxX).toBe(100);
    expect(bbox.minY).toBe(-40);
    expect(bbox.maxY).toBe(80);
    expect(bbox.width).toBe(150);
    expect(bbox.height).toBe(120);
  });

  it('interpolates between two isometric points linearly', () => {
    const p1 = { x: 0, y: 0 };
    const p2 = { x: 100, y: 200 };
    const mid = lerp(p1, p2, 0.5);
    expect(mid.x).toBe(50);
    expect(mid.y).toBe(100);
  });

  it('computes block top center for label callouts', () => {
    const center = blockTopCenter(0, 0, 0);
    expect(typeof center.x).toBe('number');
    expect(typeof center.y).toBe('number');
  });

  it('generates closed path SVG for diamond floor tile', () => {
    const tile = floorTile(0, 0);
    expect(tile.startsWith('M')).toBe(true);
    expect(tile.endsWith('Z')).toBe(true);
  });
});
