import React, { useEffect, useState } from 'react';
import {
  X,
  Folder,
  FolderOpen,
  FileText,
  CheckCircle,
  ChevronRight,
  BookOpen,
  Code2,
  Trophy,
  BarChart2
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSidebar } from '../../context/SidebarContext';
import { useProgress } from '../../context/ProgressContext';
import { CHAPTERS, TOTAL_LESSONS } from '../../data/chapters';
import ProgressBar from '../ui/ProgressBar';
import { AnimatePresence, motion } from 'framer-motion';

export default function Sidebar() {
  const { isOpen, close } = useSidebar();
  const { isComplete, completedCount } = useProgress();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine active lesson ID from URL path: /learn/:lessonId
  const activeLessonId = location.pathname.startsWith('/learn/')
    ? location.pathname.split('/learn/')[1].split('?')[0].split('/')[0]
    : null;

  // Which chapters are open
  const [openChapters, setOpenChapters] = useState<Set<number>>(() => {
    const initial = new Set<number>();
    if (activeLessonId) {
      for (const ch of CHAPTERS) {
        if (ch.lessons.some((l) => l.id === activeLessonId)) {
          initial.add(ch.id);
          break;
        }
      }
    } else {
      initial.add(1); // Default open Chapter 1
    }
    return initial;
  });

  // Keep active lesson chapter open on route change
  useEffect(() => {
    if (activeLessonId) {
      for (const ch of CHAPTERS) {
        if (ch.lessons.some((l) => l.id === activeLessonId)) {
          setOpenChapters((prev) => new Set(prev).add(ch.id));
          break;
        }
      }
    }
  }, [activeLessonId]);

  const toggleChapter = (id: number) => {
    setOpenChapters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Close on Escape key (mobile)
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, close]);

  // Lock body scroll when open on mobile
  useEffect(() => {
    const isDesktop = window.innerWidth >= 1024;
    if (isOpen && !isDesktop) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const progressValue = TOTAL_LESSONS > 0 ? completedCount / TOTAL_LESSONS : 0;

  const panelContent = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px 10px',
          borderBottom: '1px solid var(--border)',
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text)' }}>
            Course
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)', marginTop: 1 }}>
            {TOTAL_LESSONS} lessons
          </div>
        </div>
        {/* X close – shown on mobile */}
        <button
          onClick={close}
          aria-label="Close sidebar"
          className="sidebar-close-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 6,
            borderRadius: 7,
            border: 'none',
            background: 'transparent',
            color: 'var(--text-muted)',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Mobile-only Navigation Shortcuts */}
      <div className="md:hidden flex flex-col gap-1 p-2 border-b border-token">
        {[
          { label: 'Learn', path: '/', icon: <BookOpen size={15} /> },
          { label: 'Implementations', path: '/code', icon: <Code2 size={15} /> },
          { label: 'Cheat Sheet', path: '/cheatsheet', icon: <FileText size={15} /> },
          { label: 'Achievements', path: '/achievements', icon: <Trophy size={15} /> },
          { label: 'Complexity Charts', path: '/complexity', icon: <BarChart2 size={15} /> },
        ].map((item) => (
          <button
            key={item.path}
            onClick={() => {
              navigate(item.path);
              close();
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 10px',
              borderRadius: 6,
              background: location.pathname === item.path ? 'var(--coral-soft)' : 'transparent',
              color: location.pathname === item.path ? 'var(--coral)' : 'var(--text-muted)',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.82rem',
              fontWeight: 600,
              textAlign: 'left',
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Chapter list */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '8px 0',
        }}
      >
        {CHAPTERS.map((ch) => {
          const chOpen = openChapters.has(ch.id);
          const completedInChapter = ch.lessons.filter((l) => isComplete(l.id)).length;

          return (
            <div key={ch.id} style={{ marginBottom: 2 }}>
              {/* Chapter row */}
              <button
                onClick={() => toggleChapter(ch.id)}
                aria-expanded={chOpen}
                aria-controls={`chapter-lessons-${ch.id}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  width: '100%',
                  padding: '8px 14px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  textAlign: 'left',
                  color: 'var(--text)',
                }}
              >
                {/* Folder icon */}
                <span style={{ color: 'var(--coral)', flexShrink: 0 }}>
                  {chOpen
                    ? <FolderOpen size={15} aria-hidden="true" />
                    : <Folder size={15} aria-hidden="true" />}
                </span>

                {/* Chapter number badge */}
                <span
                  style={{
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    color: 'var(--text-faint)',
                    minWidth: 16,
                  }}
                >
                  {String(ch.id).padStart(2, '0')}
                </span>

                {/* Chapter title */}
                <span style={{ fontSize: '0.82rem', fontWeight: 600, flex: 1 }}>
                  {ch.title}
                </span>

                {/* Count */}
                <span style={{ fontSize: '0.68rem', color: 'var(--text-faint)', flexShrink: 0 }}>
                  {completedInChapter}/{ch.lessons.length}
                </span>

                {/* Chevron */}
                <ChevronRight
                  size={13}
                  aria-hidden="true"
                  style={{
                    color: 'var(--text-faint)',
                    transform: chOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                    flexShrink: 0,
                  }}
                />
              </button>

              {/* Animated Lesson list accordion */}
              <AnimatePresence initial={false}>
                {chOpen && (
                  <motion.ul
                    id={`chapter-lessons-${ch.id}`}
                    role="list"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: 'easeInOut' }}
                    style={{ listStyle: 'none', margin: 0, padding: '2px 0 6px', overflow: 'hidden' }}
                  >
                    {ch.lessons.map((lesson) => {
                      const isActive = lesson.id === activeLessonId;
                      const done = isComplete(lesson.id);
                      return (
                        <li key={lesson.id}>
                          <button
                            onClick={() => {
                              navigate(`/learn/${lesson.id}`);
                              if (window.innerWidth < 1024) close();
                            }}
                            aria-current={isActive ? 'page' : undefined}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                              padding: '6px 14px 6px 36px',
                              border: 'none',
                              cursor: 'pointer',
                              fontFamily: 'inherit',
                              textAlign: 'left',
                              borderRadius: 7,
                              margin: '1px 6px',
                              width: 'calc(100% - 12px)',
                              background: isActive ? 'var(--coral-soft)' : 'transparent',
                              color: isActive ? 'var(--coral)' : 'var(--text-muted)',
                              transition: 'background var(--dur-fast), color var(--dur-fast)',
                            }}
                          >
                            {done ? (
                              <CheckCircle
                                size={13}
                                aria-hidden="true"
                                style={{ color: 'var(--coral)', flexShrink: 0 }}
                              />
                            ) : (
                              <FileText
                                size={13}
                                aria-hidden="true"
                                style={{
                                  color: isActive ? 'var(--coral)' : 'var(--text-faint)',
                                  flexShrink: 0,
                                }}
                              />
                            )}

                            <span
                              style={{
                                fontSize: '0.8rem',
                                fontWeight: isActive ? 600 : 400,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {lesson.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Pinned footer */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid var(--border)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            marginBottom: 6,
          }}
        >
          <span>Progress</span>
          <span style={{ fontWeight: 600 }}>
            {completedCount} / {TOTAL_LESSONS}
          </span>
        </div>
        <ProgressBar value={progressValue} />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop: fixed left panel */}
      <aside
        aria-label="Course navigation"
        className="hidden lg:flex flex-col sidebar-desktop"
        style={{
          position: 'fixed',
          top: 52, // header height
          left: 0,
          bottom: 0,
          width: 280,
          background: 'var(--bg-card)',
          borderRight: '1px solid var(--border)',
          overflowY: 'auto',
          zIndex: 20,
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform var(--dur-std) var(--ease-out)',
        }}
      >
        {panelContent}
      </aside>

      {/* Mobile: animated drawer with backdrop (zIndex 90/91 ensures clean layering over header) */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="lg:hidden"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
            }}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={close}
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.65)',
                backdropFilter: 'blur(4px)',
                WebkitBackdropFilter: 'blur(4px)',
                zIndex: 90,
              }}
            />
            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              role="dialog"
              aria-label="Course navigation"
              aria-modal="true"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                bottom: 0,
                width: 290,
                maxWidth: '85vw',
                background: 'var(--bg-card)',
                borderRight: '1px solid var(--border)',
                overflowY: 'auto',
                boxShadow: '4px 0 24px rgba(0,0,0,0.4)',
                zIndex: 91,
              }}
            >
              {panelContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1023px) {
          .sidebar-desktop { display: none !important; }
        }
        @media (min-width: 1024px) {
          .sidebar-close-btn { display: none !important; }
          .sidebar-drawer    { display: none !important; }
        }
      `}</style>
    </>
  );
}
