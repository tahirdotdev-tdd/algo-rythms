import React, { memo } from 'react';
import type { StepTag, LessonStep } from '../../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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

          {/* Body paragraphs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {step.body.map((para, i) => (
              <p
                key={i}
                style={{
                  margin: 0,
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: 'var(--text-muted)',
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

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
