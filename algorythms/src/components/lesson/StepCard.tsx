import React, { memo } from 'react';
import type { StepTag, LessonStep } from '../../types';
import { ChevronLeft, ChevronRight, BookOpen, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Tag colour map ─────────────────────────────────────────────────────── */
const TAG_COLORS: Record<StepTag, { bg: string; text: string }> = {
  SETUP:   { bg: 'rgba(90,160,255,0.15)',  text: '#5aa0ff' },
  COMPARE: { bg: 'rgba(90,160,255,0.15)', text: '#5aa0ff' },
  SWAP:    { bg: 'rgba(255,180,50,0.15)',  text: '#f4aa20' },
  MOVE:    { bg: 'rgba(90,200,255,0.15)',  text: '#5ac8ff' },
  VISIT:   { bg: 'rgba(160,100,255,0.15)', text: '#a06cff' },
  PUSH:    { bg: 'rgba(100,220,120,0.15)', text: '#5ecf72' },
  POP:     { bg: 'rgba(255,80,80,0.15)',   text: '#ff5050' },
  FOUND:   { bg: 'rgba(239,111,85,0.15)',  text: '#ef6f55' },
  RECURSE: { bg: 'rgba(255,100,200,0.15)', text: '#ff64c8' },
  RETURN:  { bg: 'rgba(255,180,50,0.15)',  text: '#f4aa20' },
  DONE:    { bg: 'rgba(74,222,128,0.15)',  text: '#4ade80' },
  GROW:    { bg: 'rgba(100,220,120,0.15)', text: '#5ecf72' },
  INSERT:  { bg: 'rgba(100,220,120,0.15)', text: '#5ecf72' },
  DELETE:  { bg: 'rgba(255,80,80,0.15)',   text: '#ff5050' },
  MERGE:   { bg: 'rgba(90,200,255,0.15)',  text: '#5ac8ff' },
  SPLIT:   { bg: 'rgba(255,180,50,0.15)',  text: '#f4aa20' },
  HASH:    { bg: 'rgba(160,100,255,0.15)', text: '#a06cff' },
  ENQUEUE: { bg: 'rgba(90,200,255,0.15)',  text: '#5ac8ff' },
  DEQUEUE: { bg: 'rgba(255,180,50,0.15)',  text: '#f4aa20' },
  HEAPIFY: { bg: 'rgba(255,100,200,0.15)', text: '#ff64c8' },
  RELAX:   { bg: 'rgba(90,160,255,0.15)', text: '#5aa0ff' },
  DP:      { bg: 'rgba(160,100,255,0.15)', text: '#a06cff' },
  BIT:     { bg: 'rgba(100,220,120,0.15)', text: '#5ecf72' },
  INFO:    { bg: 'rgba(150,160,170,0.15)', text: '#9ba0aa' },
};

const EXTERNAL_RESOURCE_URL =
  'https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/';

function formatBodyLines(body: string[]) {
  const prose: string[] = [];
  const bullets: string[] = [];

  for (const raw of body) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('•') || line.startsWith('- ') || /^\d+\.\s/.test(line)) {
      bullets.push(line.replace(/^[•-]\s*/, ''));
    } else {
      prose.push(line);
    }
  }

  // Keep visible explanation uniform and digestible across all lessons
  const mainProse = prose.slice(0, 3);
  const keyNotes = bullets.slice(0, 4);
  return { mainProse, keyNotes };
}
interface StepCardProps {
  step: LessonStep;
  stepIndex: number;
  totalSteps: number;
  nextStepTitle?: string;
  isFirst: boolean;
  isLast: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export const StepCard = memo(function StepCard({
  step,
  stepIndex,
  totalSteps,
  nextStepTitle,
  isFirst,
  isLast,
  onPrev,
  onNext,
}: StepCardProps) {
  const tagColor = TAG_COLORS[step.tag] ?? TAG_COLORS.INFO;
  const { mainProse, keyNotes } = formatBodyLines(step.body);

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: '20px 20px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
        >
          {/* Header row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            {/* "STEP X / Y" */}
            <span
              style={{
                fontVariant: 'small-caps',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.1em',
                color: 'var(--text-faint)',
              }}
            >
              Step {stepIndex + 1} / {totalSteps}
            </span>

            {/* Tag badge */}
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                padding: '2px 8px',
                borderRadius: 999,
                background: tagColor.bg,
                color: tagColor.text,
              }}
            >
              {step.tag}
            </span>
          </div>

          {/* Title */}
          <h3
            style={{
              margin: 0,
              fontSize: 18,
              fontWeight: 800,
              color: 'var(--text)',
              lineHeight: 1.3,
              wordBreak: 'break-word',
            }}
          >
            {step.title}
          </h3>

          {/* Body paragraphs (uniform, human-readable rhythm) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 112 }}>
            {mainProse.map((para, i) => (
              <p
                key={i}
                style={{
                  margin: 0,
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: i === 0 ? 'var(--text)' : 'var(--text-muted)',
                  fontWeight: i === 0 ? 500 : 400,
                }}
              >
                {para}
              </p>
            ))}

            {keyNotes.length > 0 && (
              <ul
                style={{
                  margin: '2px 0 0',
                  padding: '10px 12px',
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  background: 'rgba(239, 111, 85, 0.06)',
                  border: '1px solid var(--border-soft, rgba(255,255,255,0.06))',
                  borderRadius: 8,
                }}
              >
                {keyNotes.map((note, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      fontSize: 13.5,
                      lineHeight: 1.55,
                      color: 'var(--text-muted)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: 'var(--coral)',
                        marginTop: 7,
                        flexShrink: 0,
                      }}
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Consistent External Resource Link (same URL for every lesson) */}
      <a
        href={EXTERNAL_RESOURCE_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '9px 12px',
          borderRadius: 8,
          border: '1px solid var(--border)',
          background: 'var(--bg-hover, rgba(255,255,255,0.03))',
          color: 'var(--text-muted)',
          textDecoration: 'none',
          fontSize: 12.5,
          fontWeight: 600,
          transition: 'border-color var(--dur-fast), color var(--dur-fast)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <BookOpen size={14} style={{ color: 'var(--coral)', flexShrink: 0 }} />
          <span>Read full DSA detail &amp; reference</span>
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            color: 'var(--coral)',
            fontSize: 11.5,
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          GeeksforGeeks
          <ExternalLink size={12} />
        </span>
      </a>

      {/* Action buttons (Hidden on mobile where sticky bottom bar handles it; shown on lg screens) */}
      <div
        className="hidden lg:flex"
        style={{
          gap: 8,
          marginTop: 6,
          paddingTop: 12,
          borderTop: '1px solid var(--border-soft)',
        }}
      >
        {/* Back (ghost) */}
        <button
          onClick={onPrev}
          disabled={isFirst}
          aria-label="Go to previous step"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '8px 14px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'transparent',
            color: isFirst ? 'var(--text-faint)' : 'var(--text-muted)',
            cursor: isFirst ? 'not-allowed' : 'pointer',
            fontSize: 13,
            fontWeight: 500,
            transition: 'color var(--dur-fast), border-color var(--dur-fast)',
            flexShrink: 0,
          }}
        >
          <ChevronLeft size={15} />
          Back
        </button>

        {/* Next / Finish (coral) */}
        <button
          onClick={onNext}
          aria-label={isLast ? 'Finish lesson' : `Go to next step: ${nextStepTitle}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '8px 16px',
            borderRadius: 8,
            border: 'none',
            background: 'var(--coral)',
            color: '#fff',
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
            flex: 1,
            justifyContent: 'center',
            transition: 'background var(--dur-fast), opacity var(--dur-fast)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
          onMouseEnter={e =>
            ((e.currentTarget as HTMLButtonElement).style.background =
              'var(--coral-dark)')
          }
          onMouseLeave={e =>
            ((e.currentTarget as HTMLButtonElement).style.background =
              'var(--coral)')
          }
        >
          {isLast ? (
            'Finish Lesson'
          ) : (
            <>
              <span className="truncate" style={{ maxWidth: '100%' }}>
                {nextStepTitle ? `Next: ${nextStepTitle}` : 'Next'}
              </span>
              <ChevronRight size={15} style={{ flexShrink: 0 }} />
            </>
          )}
        </button>
      </div>
    </div>
  );
});

export default StepCard;
