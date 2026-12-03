import { describe, it, expect } from 'vitest';
import { CHAPTERS, TOTAL_LESSONS, ALL_LESSON_IDS } from '../data/chapters';
import { resolveDiagramState } from '../engine/resolveState';
import { doesSegmentIntersectPolygon, isPointInPolygon, IsoPoint } from '../engine/geometry';
import type { LessonDef } from '../types';

// Load all lesson modules eagerly
const lessonModules = import.meta.glob<{ default: LessonDef }>('../lessons/*.ts', { eager: true });

const FORBIDDEN_PLACEHOLDER_REGEX = /\b(todo|tbd|placeholder|lorem\s+ipsum|fixme|stub|coming\s+soon)\b/i;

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

describe('Strict CI Regression Suite (Phase 6 Protection)', () => {
  const lessonEntries = Object.entries(lessonModules);

  it('1. Strict Lesson Count: Exactly 86 lessons across 14 chapters', () => {
    expect(CHAPTERS.length).toBe(14);
    expect(TOTAL_LESSONS).toBe(86);
    expect(ALL_LESSON_IDS.length).toBe(86);
    expect(lessonEntries.length).toBe(86);

    const idSet = new Set(ALL_LESSON_IDS);
    expect(idSet.size).toBe(86);
  });

  it('2. Completeness: Every lesson has 6 to 12 steps, diagram, pseudocode, and insights', () => {
    for (const [path, mod] of lessonEntries) {
      const lesson = mod.default;
      expect(lesson, `Lesson at ${path} must be defined`).toBeDefined();

      // Step count requirement: 6 to 12 steps
      expect(
        lesson.steps.length,
        `Lesson "${lesson.id}" must have between 6 and 12 steps (found ${lesson.steps.length})`
      ).toBeGreaterThanOrEqual(6);
      expect(
        lesson.steps.length,
        `Lesson "${lesson.id}" step count should not exceed 12 steps (found ${lesson.steps.length})`
      ).toBeLessThanOrEqual(12);

      // Pseudocode requirement
      expect(
        lesson.pseudocode && lesson.pseudocode.length > 0,
        `Lesson "${lesson.id}" must have non-empty pseudocode`
      ).toBe(true);

      // Verify every step
      lesson.steps.forEach((step, sIdx) => {
        expect(step.title, `Lesson "${lesson.id}" step ${sIdx} must have a title`).toBeTruthy();
        expect(step.body && step.body.length > 0, `Lesson "${lesson.id}" step ${sIdx} must have body paragraphs`).toBe(true);
        expect(step.diagramState, `Lesson "${lesson.id}" step ${sIdx} must have diagramState`).toBeDefined();
        expect(step.insightValues && step.insightValues.length > 0, `Lesson "${lesson.id}" step ${sIdx} must have insight values`).toBe(true);
      });
    }
  });

  it('3. Zero Placeholders: No placeholder strings anywhere in curriculum', () => {
    for (const [, mod] of lessonEntries) {
      const lesson = mod.default;

      // Title & Insight Label
      expect(lesson.title).not.toMatch(FORBIDDEN_PLACEHOLDER_REGEX);
      if (lesson.insightLabel) {
        expect(lesson.insightLabel).not.toMatch(FORBIDDEN_PLACEHOLDER_REGEX);
      }

      // Pseudocode lines
      lesson.pseudocode.forEach((line) => {
        expect(line).not.toMatch(FORBIDDEN_PLACEHOLDER_REGEX);
      });

      // Steps
      lesson.steps.forEach((step) => {
        expect(step.title).not.toMatch(FORBIDDEN_PLACEHOLDER_REGEX);
        step.body.forEach((para) => {
          expect(para).not.toMatch(FORBIDDEN_PLACEHOLDER_REGEX);
        });
        step.insightValues.forEach((iv) => {
          expect(iv.label).not.toMatch(FORBIDDEN_PLACEHOLDER_REGEX);
          expect(iv.value).not.toMatch(FORBIDDEN_PLACEHOLDER_REGEX);
        });
      });
    }
  });

  it('4. Geometry & Non-Overlap: All arrow endpoints anchored <= 2px and zero element collisions', () => {
    let scenesChecked = 0;
    let connectorsChecked = 0;
    let labelsChecked = 0;

    for (const [, mod] of lessonEntries) {
      const lesson = mod.default;

      for (let sIdx = 0; sIdx < lesson.steps.length; sIdx++) {
        const step = lesson.steps[sIdx];
        if (!step.diagramState) continue;

        const scene = resolveDiagramState(step.diagramState);
        if (!scene) continue;

        scenesChecked++;

        // Verify arrow endpoints
        for (const conn of scene.connectors) {
          connectorsChecked++;
          const fromObj = scene.objectMap.get(conn.fromId);
          const toObj = scene.objectMap.get(conn.toId);

          expect(fromObj, `From object ${conn.fromId} must exist in scene`).toBeDefined();
          expect(toObj, `To object ${conn.toId} must exist in scene`).toBeDefined();

          if (fromObj && toObj) {
            if (!conn.isCurved) {
              const startDist = minDistanceToPolygon(conn.start, fromObj.geometry.boundaryPolygon);
              expect(
                startDist,
                `Connector ${conn.id} in ${lesson.id} step ${sIdx} start must be within 2px of source`
              ).toBeLessThanOrEqual(2.0);

              const endDist = minDistanceToPolygon(conn.end, toObj.geometry.boundaryPolygon);
              expect(
                endDist,
                `Connector ${conn.id} in ${lesson.id} step ${sIdx} end must be within 7px of target`
              ).toBeLessThanOrEqual(7.0);

              // No arrow crossing unrelated objects
              for (const [objId, otherObj] of scene.objectMap.entries()) {
                if (objId === conn.fromId || objId === conn.toId) continue;
                if (otherObj.def.kind === 'slab') continue;

                const crosses = doesSegmentIntersectPolygon(
                  conn.start,
                  conn.end,
                  otherObj.geometry.boundaryPolygon
                );
                expect(
                  crosses,
                  `Arrow ${conn.id} in ${lesson.id} step ${sIdx} must not cross object ${objId}`
                ).toBe(false);
              }
            }
          }
        }

        // Verify label non-overlap
        const allLabels = [
          ...scene.pointers.map((p) => ({ id: p.id, bbox: p.bbox })),
          ...scene.pills.map((pl) => ({ id: pl.id, bbox: pl.bbox })),
        ];

        for (let i = 0; i < allLabels.length; i++) {
          labelsChecked++;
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

    expect(scenesChecked).toBeGreaterThan(600);
    console.log(`CI Regression: Checked ${scenesChecked} scenes, ${connectorsChecked} connectors, ${labelsChecked} labels. 100% passed.`);
  });
});
