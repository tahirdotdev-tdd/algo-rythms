import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CHAPTERS, TOTAL_LESSONS, getLessonMeta } from '../data/chapters';
import { useProgress } from '../context/ProgressContext';
import ProgressBar from '../components/ui/ProgressBar';
import {
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Command,
  SunMoon,
  MoveRight,
  FolderOpen
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { progress, isComplete, completedCount } = useProgress();

  const progressPercent = TOTAL_LESSONS > 0 ? Math.round((completedCount / TOTAL_LESSONS) * 100) : 0;

  // Last visited lesson
  const lastLessonId = progress.lastLesson;
  const lastLessonMeta = lastLessonId ? getLessonMeta(lastLessonId) : null;
  const lastLessonTitle = lastLessonMeta
    ? lastLessonMeta.chapter.lessons.find((l) => l.id === lastLessonId)?.title
    : null;

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '36px 20px 100px',
        display: 'flex',
        flexDirection: 'column',
        gap: 36,
      }}
    >
      {/* ── Hero Banner ────────────────────────────────────────────────── */}
      <div
        style={{
          background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(239,111,85,0.06) 100%)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: '40px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--coral)',
            }}
          >
            <Sparkles size={16} />
            <span>Interactive Visual Masterclass</span>
          </div>
        </div>

        <div>
          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(28px, 5vw, 42px)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: 'var(--text)',
              lineHeight: 1.15,
            }}
          >
            Master Data Structures & Algorithms
          </h1>
          <p
            style={{
              margin: '12px 0 0',
              fontSize: 'clamp(15px, 2vw, 17px)',
              color: 'var(--text-muted)',
              maxWidth: 700,
              lineHeight: 1.6,
            }}
          >
            86 bite-sized interactive lessons driven by hand-crafted animated isometric diagrams. Step through memory allocations, pointer operations, recursion trees, and graphs visually.
          </p>
        </div>

        {/* Global Progress & Quick Action */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            paddingTop: 12,
            borderTop: '1px solid var(--border-soft)',
          }}
        >
          <div style={{ flex: '1 1 300px', maxWidth: 450 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 13,
                marginBottom: 6,
              }}
            >
              <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                Course Progress
              </span>
              <span style={{ color: 'var(--coral)', fontWeight: 700 }}>
                {completedCount} of {TOTAL_LESSONS} completed ({progressPercent}%)
              </span>
            </div>
            <ProgressBar value={completedCount / TOTAL_LESSONS} />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            {lastLessonId ? (
              <button
                onClick={() => navigate(`/learn/${lastLessonId}?step=${(progress.lastStep ?? 0) + 1}`)}
                className="btn-coral"
              >
                <span>Continue: {lastLessonTitle ?? 'Resume Lesson'}</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={() => navigate('/learn/big-o-notation')}
                className="btn-coral"
              >
                <span>Start First Lesson</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Keyboard Shortcuts Hint ───────────────────────────────────── */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 16,
          background: 'var(--bg-card)',
          border: '1px solid var(--border-soft)',
          borderRadius: 12,
          padding: '12px 20px',
          fontSize: 12,
          color: 'var(--text-muted)',
          alignItems: 'center',
        }}
      >
        <span style={{ fontWeight: 600, color: 'var(--text)' }}>Keyboard Tips:</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <kbd style={{ background: 'var(--bg-overlay)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)' }}>← / →</kbd> Next/Back Step
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <kbd style={{ background: 'var(--bg-overlay)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)' }}>J / K</kbd> Next/Prev Lesson
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <kbd style={{ background: 'var(--bg-overlay)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)' }}>⌘K / /</kbd> Fuzzy Search
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <kbd style={{ background: 'var(--bg-overlay)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)' }}>T</kbd> Toggle Theme
        </span>
      </div>

      {/* ── Chapters Grid ─────────────────────────────────────────────── */}
      <div>
        <h2
          style={{
            fontSize: 20,
            fontWeight: 800,
            color: 'var(--text)',
            marginBottom: 20,
            letterSpacing: '-0.02em',
          }}
        >
          Curriculum Overview (14 Chapters • 86 Lessons)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHAPTERS.map((ch) => {
            const completedInChapter = ch.lessons.filter((l) => isComplete(l.id)).length;
            const chPercent = Math.round((completedInChapter / ch.lessons.length) * 100);

            return (
              <div
                key={ch.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  transition: 'border-color var(--dur-fast), transform var(--dur-fast)',
                }}
                className="hover:border-zinc-500 hover:-translate-y-0.5"
              >
                {/* Chapter header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono, monospace)',
                        fontSize: 12,
                        fontWeight: 700,
                        color: 'var(--coral)',
                        background: 'rgba(239,111,85,0.12)',
                        padding: '2px 6px',
                        borderRadius: 4,
                      }}
                    >
                      {String(ch.id).padStart(2, '0')}
                    </span>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: 16,
                        fontWeight: 700,
                        color: 'var(--text)',
                      }}
                    >
                      {ch.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: completedInChapter === ch.lessons.length && completedInChapter > 0 ? '#4ade80' : 'var(--text-faint)',
                    }}
                  >
                    {completedInChapter}/{ch.lessons.length}
                  </span>
                </div>

                {/* Progress bar */}
                <ProgressBar value={completedInChapter / ch.lessons.length} />

                {/* Lesson rows */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
                  {ch.lessons.map((lesson) => {
                    const done = isComplete(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => navigate(`/learn/${lesson.id}`)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '6px 8px',
                          borderRadius: 6,
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-muted)',
                          fontSize: 13,
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'background var(--dur-fast), color var(--dur-fast)',
                        }}
                        className="hover:bg-zinc-800/40 hover:text-white"
                      >
                        <span className="truncate">{lesson.title}</span>
                        {done ? (
                          <CheckCircle2 size={14} style={{ color: '#4ade80', flexShrink: 0 }} />
                        ) : (
                          <MoveRight size={13} style={{ color: 'var(--text-faint)', flexShrink: 0 }} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
