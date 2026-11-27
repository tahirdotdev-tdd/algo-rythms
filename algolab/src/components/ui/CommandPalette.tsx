import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Search, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CHAPTERS } from '../../data/chapters';
import type { SearchResult } from '../../types';
import { AnimatePresence, motion } from 'framer-motion';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Build the flat search index once */
const SEARCH_INDEX: SearchResult[] = CHAPTERS.flatMap((ch) =>
  ch.lessons.map((l) => ({
    lessonId: l.id,
    lessonTitle: l.title,
    chapterId: ch.id,
    chapterTitle: ch.title,
  }))
);

function fuzzyMatch(query: string, target: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  const t = target.toLowerCase();
  let qi = 0;
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] === q[qi]) qi++;
  }
  return qi === q.length;
}

function scoreMatch(query: string, result: SearchResult): number {
  const q = query.toLowerCase();
  const title = result.lessonTitle.toLowerCase();
  const chapter = result.chapterTitle.toLowerCase();
  if (title.startsWith(q)) return 3;
  if (title.includes(q)) return 2;
  if (chapter.includes(q)) return 1;
  return 0;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results: SearchResult[] = query
    ? SEARCH_INDEX.filter(
        (r) =>
          fuzzyMatch(query, r.lessonTitle) || fuzzyMatch(query, r.chapterTitle)
      ).sort((a, b) => scoreMatch(query, b) - scoreMatch(query, a))
    : SEARCH_INDEX.slice(0, 10);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Reset activeIdx when results change
  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const goToLesson = useCallback(
    (lessonId: string) => {
      navigate(`/learn/${lessonId}`);
      onClose();
    },
    [navigate, onClose]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        if (results[activeIdx]) {
          goToLesson(results[activeIdx].lessonId);
        }
      }
    },
    [results, activeIdx, goToLesson, onClose]
  );

  // Scroll active item into view
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const item = list.children[activeIdx] as HTMLElement | undefined;
    item?.scrollIntoView({ block: 'nearest' });
  }, [activeIdx]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search lessons"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '16px',
            paddingTop: 'clamp(32px, 10vh, 90px)',
            background: 'rgba(0, 0, 0, 0.72)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -14 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            style={{
              width: '100%',
              maxWidth: 580,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 14,
              boxShadow: '0 24px 50px rgba(0,0,0,0.5)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Search input */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 16px',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <Search size={16} color="var(--text-muted)" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics, algorithms…"
                aria-label="Search topics, algorithms"
                aria-controls="palette-results"
                aria-activedescendant={
                  results[activeIdx] ? `palette-item-${results[activeIdx].lessonId}` : undefined
                }
                role="combobox"
                aria-expanded={results.length > 0}
                aria-autocomplete="list"
                style={{
                  flex: 1,
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text)',
                  fontSize: '0.95rem',
                  fontFamily: 'inherit',
                }}
              />
              <kbd
                style={{
                  fontSize: '0.65rem',
                  color: 'var(--text-faint)',
                  background: 'var(--bg-hover)',
                  border: '1px solid var(--border)',
                  borderRadius: 4,
                  padding: '2px 6px',
                  fontFamily: 'monospace',
                }}
              >
                ESC
              </kbd>
            </div>

            {/* Results */}
            <ul
              id="palette-results"
              ref={listRef}
              role="listbox"
              aria-label="Lesson results"
              style={{
                listStyle: 'none',
                margin: 0,
                padding: '8px 0',
                maxHeight: '55vh',
                overflowY: 'auto',
              }}
            >
              {results.length === 0 ? (
                <li
                  style={{
                    padding: '20px',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.875rem',
                  }}
                >
                  No lessons found for "{query}"
                </li>
              ) : (
                results.map((r, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <li
                      key={r.lessonId}
                      id={`palette-item-${r.lessonId}`}
                      role="option"
                      aria-selected={isActive}
                      onClick={() => goToLesson(r.lessonId)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '9px 16px',
                        cursor: 'pointer',
                        background: isActive ? 'var(--bg-hover)' : 'transparent',
                        transition: 'background var(--dur-fast)',
                      }}
                    >
                      <BookOpen
                        size={15}
                        color={isActive ? 'var(--coral)' : 'var(--text-faint)'}
                        aria-hidden="true"
                      />
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            fontSize: '0.875rem',
                            color: isActive ? 'var(--text)' : 'var(--text-muted)',
                            fontWeight: isActive ? 600 : 400,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {r.lessonTitle}
                        </div>
                        <div
                          style={{
                            fontSize: '0.72rem',
                            color: 'var(--text-faint)',
                            marginTop: 1,
                          }}
                        >
                          Ch.{r.chapterId} · {r.chapterTitle}
                        </div>
                      </div>
                      {isActive && (
                        <kbd
                          style={{
                            fontSize: '0.65rem',
                            color: 'var(--text-faint)',
                            background: 'var(--bg-hover)',
                            border: '1px solid var(--border)',
                            borderRadius: 4,
                            padding: '2px 5px',
                            fontFamily: 'monospace',
                          }}
                        >
                          ↵
                        </kbd>
                      )}
                    </li>
                  );
                })
              )}
            </ul>

            {/* Footer hint */}
            <div
              style={{
                padding: '8px 16px',
                borderTop: '1px solid var(--border)',
                display: 'flex',
                gap: 16,
                fontSize: '0.68rem',
                color: 'var(--text-faint)',
              }}
            >
              <span><kbd style={{ fontFamily: 'monospace' }}>↑↓</kbd> navigate</span>
              <span><kbd style={{ fontFamily: 'monospace' }}>↵</kbd> open</span>
              <span><kbd style={{ fontFamily: 'monospace' }}>Esc</kbd> close</span>
              <span style={{ marginLeft: 'auto' }}>{results.length} results</span>
            </div>

            {/* ARIA live region for announcements */}
            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}
            >
              {results.length} results {query ? `for "${query}"` : ''}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
