import { useEffect } from 'react';

interface KeyboardShortcutMap {
  toggleTheme?: () => void;
  openCommandPalette?: () => void;
  goNext?: () => void;
  goPrev?: () => void;
  nextLesson?: () => void;
  prevLesson?: () => void;
  closeModal?: () => void;
  /** Whether arrow keys should trigger step navigation (true when on a lesson page) */
  enableArrows?: boolean;
}

/**
 * Global keyboard shortcut handler.
 *
 * Bindings:
 *   T                  → toggleTheme
 *   / or Cmd/Ctrl+K    → openCommandPalette
 *   ArrowRight         → goNext  (only when enableArrows)
 *   ArrowLeft          → goPrev  (only when enableArrows)
 *   J                  → nextLesson
 *   K                  → prevLesson
 *   Escape             → closeModal
 */
export function useKeyboard(shortcuts: KeyboardShortcutMap) {
  const {
    toggleTheme,
    openCommandPalette,
    goNext,
    goPrev,
    nextLesson,
    prevLesson,
    closeModal,
    enableArrows = false,
  } = shortcuts;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement).tagName;
      // Don't fire shortcuts when typing in inputs / contenteditable
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        (e.target as HTMLElement).isContentEditable
      ) {
        return;
      }

      // Cmd/Ctrl+K → command palette
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openCommandPalette?.();
        return;
      }

      switch (e.key) {
        case 't':
        case 'T':
          toggleTheme?.();
          break;
        case '/':
          e.preventDefault();
          openCommandPalette?.();
          break;
        case 'ArrowRight':
          if (enableArrows) {
            e.preventDefault();
            goNext?.();
          }
          break;
        case 'ArrowLeft':
          if (enableArrows) {
            e.preventDefault();
            goPrev?.();
          }
          break;
        case 'j':
        case 'J':
          nextLesson?.();
          break;
        case 'k':
        case 'K':
          prevLesson?.();
          break;
        case 'Escape':
          closeModal?.();
          break;
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    toggleTheme,
    openCommandPalette,
    goNext,
    goPrev,
    nextLesson,
    prevLesson,
    closeModal,
    enableArrows,
  ]);
}
