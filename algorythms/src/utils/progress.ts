import { ProgressState } from '../types';

const STORAGE_KEY = 'algolab_progress';

function defaultProgress(): ProgressState {
  return {
    completedLessons: new Set(),
    lastLesson:       undefined,
    lastStep:         undefined,
    streakDays:       0,
    lastVisitDate:    undefined,
    achievements:     [],
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return {
      ...defaultProgress(),
      ...parsed,
      completedLessons: new Set<string>(parsed.completedLessons ?? []),
      achievements:     parsed.achievements ?? [],
    };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    const serialized = {
      ...state,
      completedLessons: Array.from(state.completedLessons),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
  } catch {
    // Silently ignore quota errors
  }
}

export function markLessonComplete(state: ProgressState, lessonId: string): ProgressState {
  const next = {
    ...state,
    completedLessons: new Set(state.completedLessons),
  };
  next.completedLessons.add(lessonId);
  return next;
}

export function updateStreak(state: ProgressState): ProgressState {
  const today = new Date().toDateString();
  if (state.lastVisitDate === today) return state;

  const yesterday = new Date(Date.now() - 86_400_000).toDateString();
  const streakDays = state.lastVisitDate === yesterday ? state.streakDays + 1 : 1;

  return { ...state, streakDays, lastVisitDate: today };
}

export function getCompletedForChapter(
  state: ProgressState,
  chapterLessonIds: string[],
): number {
  return chapterLessonIds.filter(id => state.completedLessons.has(id)).length;
}
