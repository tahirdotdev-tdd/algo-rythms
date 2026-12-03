import { useEffect, useRef } from 'react';

interface SwipeHandlers {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
}

/**
 * Detects horizontal touch swipes on a given element ref (or document if no ref given).
 */
export function useSwipe(
  handlers: SwipeHandlers,
  targetRef?: React.RefObject<HTMLElement>,
) {
  const { onSwipeLeft, onSwipeRight, threshold = 50 } = handlers;
  const startX = useRef<number>(0);
  const startY = useRef<number>(0);

  useEffect(() => {
    const el: EventTarget = targetRef?.current ?? document;

    function handleTouchStart(e: TouchEvent) {
      startX.current = e.touches[0].clientX;
      startY.current = e.touches[0].clientY;
    }

    function handleTouchEnd(e: TouchEvent) {
      const dx = e.changedTouches[0].clientX - startX.current;
      const dy = e.changedTouches[0].clientY - startY.current;

      // Only treat as horizontal swipe if horizontal delta dominates
      if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy)) return;

      if (dx < 0) {
        onSwipeLeft?.();
      } else {
        onSwipeRight?.();
      }
    }

    el.addEventListener('touchstart', handleTouchStart as EventListener, { passive: true });
    el.addEventListener('touchend', handleTouchEnd as EventListener, { passive: true });

    return () => {
      el.removeEventListener('touchstart', handleTouchStart as EventListener);
      el.removeEventListener('touchend', handleTouchEnd as EventListener);
    };
  }, [onSwipeLeft, onSwipeRight, threshold, targetRef]);
}
