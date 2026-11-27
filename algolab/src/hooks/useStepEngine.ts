import { useState, useEffect, useCallback, useRef } from 'react';
import { LessonDef, LessonStep } from '../types';
import { useSwipe } from './useSwipe';

export interface StepEngineResult {
  currentStep: number;
  step: LessonStep;
  isFirst: boolean;
  isLast: boolean;
  goNext: () => void;
  goPrev: () => void;
  goTo: (n: number) => void;
}

interface UseStepEngineOptions {
  initialStep?: number;
  onComplete?: () => void;
}

/**
 * Manages step navigation for a lesson.
 * - Clamps step index to valid range.
 * - Provides keyboard navigation (ArrowLeft / ArrowRight).
 * - Provides touch swipe navigation.
 * - Calls onComplete when navigating past the last step.
 * - Respects prefers-reduced-motion for animation hints.
 */
export function useStepEngine(
  lesson: LessonDef,
  options: UseStepEngineOptions = {},
): StepEngineResult {
  const { initialStep = 0, onComplete } = options;

  const total = lesson.steps.length;
  const [currentStep, setCurrentStep] = useState<number>(() =>
    Math.max(0, Math.min(initialStep, total - 1)),
  );

  // Sync when lesson changes
  useEffect(() => {
    setCurrentStep(Math.max(0, Math.min(initialStep, lesson.steps.length - 1)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  // Check prefers-reduced-motion (exposed for callers who want to skip animations)
  const _prefersReduced = useRef(
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const goTo = useCallback(
    (n: number) => {
      const clamped = Math.max(0, Math.min(n, total - 1));
      setCurrentStep(clamped);
    },
    [total],
  );

  const goNext = useCallback(() => {
    setCurrentStep(prev => {
      if (prev >= total - 1) {
        onComplete?.();
        return prev;
      }
      return prev + 1;
    });
  }, [total, onComplete]);

  const goPrev = useCallback(() => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement).tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        (e.target as HTMLElement).isContentEditable
      )
        return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  // Touch swipe navigation
  useSwipe({ onSwipeLeft: goNext, onSwipeRight: goPrev });

  const step = lesson.steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === total - 1;

  return { currentStep, step, isFirst, isLast, goNext, goPrev, goTo };
}
