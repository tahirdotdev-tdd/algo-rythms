import { describe, it, expect, beforeEach } from 'vitest';
import {
  loadProgress,
  saveProgress,
  markLessonComplete,
  updateStreak,
  getCompletedForChapter,
} from '../utils/progress';

// In-memory mock for localStorage in Node test runner
const store: Record<string, string> = {};
const mockLocalStorage = {
  getItem: (key: string) => store[key] ?? null,
  setItem: (key: string, val: string) => { store[key] = val; },
  clear: () => {
    for (const key in store) delete store[key];
  },
};

(globalThis as any).localStorage = mockLocalStorage;

describe('Progress Engine & LocalStorage Resilience', () => {
  beforeEach(() => {
    mockLocalStorage.clear();
  });

  it('loads default progress state when storage is empty', () => {
    const p = loadProgress();
    expect(p.completedLessons.size).toBe(0);
    expect(p.streakDays).toBe(0);
    expect(p.achievements).toEqual([]);
  });

  it('persists and recovers completed lessons Set', () => {
    let p = loadProgress();
    p = markLessonComplete(p, 'big-o-notation');
    p = markLessonComplete(p, 'memory-pointers');
    saveProgress(p);

    const reloaded = loadProgress();
    expect(reloaded.completedLessons.has('big-o-notation')).toBe(true);
    expect(reloaded.completedLessons.has('memory-pointers')).toBe(true);
    expect(reloaded.completedLessons.size).toBe(2);
  });

  it('correctly calculates completed count per chapter', () => {
    const chapterLessons = ['lesson-1', 'lesson-2', 'lesson-3'];
    let p = loadProgress();
    p = markLessonComplete(p, 'lesson-1');
    p = markLessonComplete(p, 'lesson-3');

    const count = getCompletedForChapter(p, chapterLessons);
    expect(count).toBe(2);
  });

  it('increments streak on consecutive days', () => {
    const yesterday = new Date(Date.now() - 86_400_000).toDateString();
    let p = loadProgress();
    p.lastVisitDate = yesterday;
    p.streakDays = 2;

    const updated = updateStreak(p);
    expect(updated.streakDays).toBe(3);
    expect(updated.lastVisitDate).toBe(new Date().toDateString());
  });

  it('maintains streak on multiple visits on the same day', () => {
    const today = new Date().toDateString();
    let p = loadProgress();
    p.lastVisitDate = today;
    p.streakDays = 5;

    const updated = updateStreak(p);
    expect(updated.streakDays).toBe(5);
  });
});
