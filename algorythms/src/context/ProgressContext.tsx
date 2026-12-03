import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { ProgressState } from '../types';
import { loadProgress, saveProgress, markLessonComplete, updateStreak } from '../utils/progress';

interface ProgressContextValue {
  progress:           ProgressState;
  completeLesson:     (lessonId: string) => void;
  setLastLesson:      (lessonId: string, step: number) => void;
  addAchievement:     (id: string) => void;
  isComplete:         (lessonId: string) => boolean;
  completedCount:     number;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => {
    const p = loadProgress();
    return updateStreak(p);
  });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const completeLesson = useCallback((lessonId: string) => {
    setProgress(prev => markLessonComplete(prev, lessonId));
  }, []);

  const setLastLesson = useCallback((lessonId: string, step: number) => {
    setProgress(prev => ({ ...prev, lastLesson: lessonId, lastStep: step }));
  }, []);

  const addAchievement = useCallback((id: string) => {
    setProgress(prev => {
      if (prev.achievements.includes(id)) return prev;
      return { ...prev, achievements: [...prev.achievements, id] };
    });
  }, []);

  const isComplete = useCallback((lessonId: string) =>
    progress.completedLessons.has(lessonId), [progress.completedLessons]);

  const completedCount = progress.completedLessons.size;

  return (
    <ProgressContext.Provider value={{
      progress, completeLesson, setLastLesson, addAchievement, isComplete, completedCount,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
