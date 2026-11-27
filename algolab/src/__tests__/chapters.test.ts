import { describe, it, expect } from 'vitest';
import {
  CHAPTERS,
  TOTAL_LESSONS,
  getChapter,
  getLessonMeta,
  getNextLesson,
  getPrevLesson,
  ALL_LESSON_IDS,
} from '../data/chapters';

describe('Curriculum Architecture (14 Chapters • 86 Lessons)', () => {
  it('contains exactly 14 chapters', () => {
    expect(CHAPTERS.length).toBe(14);
  });

  it('contains exactly 86 total lessons across all chapters', () => {
    expect(TOTAL_LESSONS).toBe(86);
    expect(ALL_LESSON_IDS.length).toBe(86);
  });

  it('ensures all lesson IDs are unique strings', () => {
    const idSet = new Set(ALL_LESSON_IDS);
    expect(idSet.size).toBe(86);
  });

  it('retrieves Chapter 1 Foundations correctly', () => {
    const ch = getChapter(1);
    expect(ch).toBeDefined();
    expect(ch?.title).toBe('Foundations');
    expect(ch?.lessons.length).toBe(4);
    expect(ch?.lessons[0].id).toBe('big-o-notation');
  });

  it('retrieves lesson metadata accurately', () => {
    const meta = getLessonMeta('big-o-notation');
    expect(meta).toBeDefined();
    expect(meta?.chapter.id).toBe(1);
    expect(meta?.lessonIdx).toBe(1);
    expect(meta?.totalInChapter).toBe(4);
  });

  it('handles linear next lesson transition across chapter boundaries', () => {
    // Last lesson of Ch 1 is divide-conquer -> next is arrays-intro (first of Ch 2)
    const next = getNextLesson('divide-conquer');
    expect(next).toBeDefined();
    expect(next?.id).toBe('arrays-intro');
  });

  it('handles linear prev lesson transition backwards across chapter boundaries', () => {
    // First lesson of Ch 2 is arrays-intro -> prev is divide-conquer (last of Ch 1)
    const prev = getPrevLesson('arrays-intro');
    expect(prev).toBeDefined();
    expect(prev?.id).toBe('divide-conquer');
  });

  it('returns null for next lesson on the final lesson', () => {
    const next = getNextLesson('np-completeness');
    expect(next).toBeNull();
  });

  it('returns null for prev lesson on the first lesson', () => {
    const prev = getPrevLesson('big-o-notation');
    expect(prev).toBeNull();
  });
});
