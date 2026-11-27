import { describe, it, expect } from 'vitest';
import { resolveDiagramState } from '../engine/resolveState';
import { doesSegmentIntersectPolygon, intersectSegments, isPointInPolygon, IsoPoint } from '../engine/geometry';
import { LessonDef } from '../types';

// Load all 86 lessons
const lessonModules = import.meta.glob<{ default: LessonDef }>('../lessons/*.ts', { eager: true });

function distToSegment(p: IsoPoint, a: IsoPoint, b: IsoPoint): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

function minDistanceToPolygon(point: IsoPoint, polygon: IsoPoint[]): number {
  if (isPointInPolygon(point, polygon)) return 0;
  let minDist = Infinity;
  const n = polygon.length;
  for (let i = 0; i < n; i++) {
    const v1 = polygon[i];
    const v2 = polygon[(i + 1) % n];
    const d = distToSegment(point, v1, v2);
    if (d < minDist) minDist = d;
  }
  return minDist;
}

function doBoxesOverlap(b1: { minX: number; maxX: number; minY: number; maxY: number }, b2: { minX: number; maxX: number; minY: number; maxY: number }): boolean {
  return !(b1.maxX <= b2.minX || b1.minX >= b2.maxX || b1.maxY <= b2.minY || b1.minY >= b2.maxY);
}

describe('Engine Gate: Geometry, Arrow Anchors, Routing & Non-Overlap', () => {
  it('loads all lessons and verifies every step of every lesson', () => {
    const lessonEntries = Object.entries(lessonModules);
    expect(lessonEntries.length).toBeGreaterThan(0);

    let totalScenesChecked = 0;
    let totalConnectorsChecked = 0;
    let totalPointersChecked = 0;

    for (const [path, mod] of lessonEntries) {
      const lesson = mod.default;
      expect(lesson).toBeDefined();
      expect(lesson.steps.length).toBeGreaterThan(0);

      for (let sIdx = 0; sIdx < lesson.steps.length; sIdx++) {
        const step = lesson.steps[sIdx];
        if (!step.diagramState) continue;

        const scene = resolveDiagramState(step.diagramState);
        if (!scene) continue;

        totalScenesChecked++;

        // ── 1. Assert: Every arrow endpoint is within 2px of its source and target anchors ──
        for (const conn of scene.connectors) {
          totalConnectorsChecked++;
          const fromObj = scene.objectMap.get(conn.fromId);
          const toObj = scene.objectMap.get(conn.toId);

          expect(fromObj, `From object ${conn.fromId} must exist in scene`).toBeDefined();
          expect(toObj, `To object ${conn.toId} must exist in scene`).toBeDefined();

          if (fromObj && toObj) {
            if (!conn.isCurved) {
              // Start point must be within 2px of source boundary polygon
              const startDist = minDistanceToPolygon(conn.start, fromObj.geometry.boundaryPolygon);
              expect(
                startDist,
                `Connector ${conn.id} in ${lesson.id} step ${sIdx} start must be within 2px of source boundary`
              ).toBeLessThanOrEqual(2.0);

              // End point (with arrowhead margin 5px) must be within 7px of target boundary polygon
              const endDist = minDistanceToPolygon(conn.end, toObj.geometry.boundaryPolygon);
              expect(
                endDist,
                `Connector ${conn.id} in ${lesson.id} step ${sIdx} end must be within 7px of target boundary`
              ).toBeLessThanOrEqual(7.0);
            } else {
              // Curved arc endpoints must be anchored on objects
              const startDist = minDistanceToPolygon(conn.start, fromObj.geometry.boundaryPolygon);
              const endDist = minDistanceToPolygon(conn.end, toObj.geometry.boundaryPolygon);
              expect(startDist).toBeLessThanOrEqual(5.0);
              expect(endDist).toBeLessThanOrEqual(5.0);
            }

            // ── 2. Assert: No arrow crosses an unrelated object ──
            if (!conn.isCurved) {
              for (const [objId, otherObj] of scene.objectMap.entries()) {
                if (objId === conn.fromId || objId === conn.toId) continue;
                if (otherObj.def.kind === 'slab') continue; // Slabs sit under elements

                const crosses = doesSegmentIntersectPolygon(
                  conn.start,
                  conn.end,
                  otherObj.geometry.boundaryPolygon
                );
                expect(
                  crosses,
                  `Arrow ${conn.id} in ${lesson.id} step ${sIdx} must not cross unrelated object ${objId}`
                ).toBe(false);
              }
            }
          }
        }

        // ── 3. Assert: No two labels or pointer pills intersect ──
        const allLabels = [
          ...scene.pointers.map((p) => ({ id: p.id, bbox: p.bbox })),
          ...scene.pills.map((pl) => ({ id: pl.id, bbox: pl.bbox })),
        ];

        for (let i = 0; i < allLabels.length; i++) {
          totalPointersChecked++;
          for (let j = i + 1; j < allLabels.length; j++) {
            const overlap = doBoxesOverlap(allLabels[i].bbox, allLabels[j].bbox);
            expect(
              overlap,
              `Labels ${allLabels[i].id} and ${allLabels[j].id} in ${lesson.id} step ${sIdx} must not overlap`
            ).toBe(false);
          }
        }
      }
    }

    console.log(`Gate passed: Checked ${totalScenesChecked} scenes, ${totalConnectorsChecked} connectors, ${totalPointersChecked} labels.`);
    expect(totalScenesChecked).toBeGreaterThan(0);
  });
});
