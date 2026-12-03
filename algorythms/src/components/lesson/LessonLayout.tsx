import React, { memo } from 'react';
import type { LessonDef } from '../../types';
import { getChapter, getNextLesson } from '../../data/chapters';
import DiagramCanvas from './DiagramCanvas';
import StepStepper from './StepStepper';
import StepCard from './StepCard';
import PseudocodeCard from './PseudocodeCard';
import InsightCard from './InsightCard';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface LessonLayoutProps {
  lesson: LessonDef;
  currentStep: number;
  onGoTo: (step: number) => void;
  onGoPrev: () => void;
  onGoNext: () => void;
  onFinish?: () => void;
  isCompleted?: boolean;
}

export const LessonLayout = memo(function LessonLayout({
  lesson,
  currentStep,
  onGoTo,
  onGoPrev,
  onGoNext,
  onFinish,
  isCompleted = false,
}: LessonLayoutProps) {
  const chapter = getChapter(lesson.chapterId);
  const step = lesson.steps[currentStep] ?? lesson.steps[0];
  const isFirst = currentStep === 0;
  const isLast = currentStep === lesson.steps.length - 1;
  const nextStepTitle = !isLast ? lesson.steps[currentStep + 1]?.title : undefined;

  const chapterNumStr = String(lesson.chapterId).padStart(2, '0');

  return (
    <div
      className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 pt-4 flex flex-col gap-5"
      style={{
        paddingBottom: 'calc(100px + env(safe-area-inset-bottom, 20px))',
      }}
    >
      {/* Screen reader live announcement of step changes (Accessibility) */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        Step {currentStep + 1} of {lesson.steps.length}: {step.title}
      </div>
      {/* ── Top Header Bar ────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {/* Chapter badge & Lesson counter */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.04em',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                background: 'rgba(239,111,85,0.12)',
                color: 'var(--coral)',
                padding: '2px 8px',
                borderRadius: 4,
                fontFamily: 'var(--font-mono, monospace)',
                fontWeight: 700,
              }}
            >
              {chapterNumStr} {chapter?.title ?? 'Chapter'}
            </span>
            <span style={{ color: 'var(--text-faint)' }}>•</span>
            <span style={{ color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              LESSON {lesson.lessonIdx} OF {lesson.totalInChapter}
            </span>
            {isCompleted && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  color: '#4ade80',
                  fontSize: 11,
                  background: 'rgba(74,222,128,0.12)',
                  padding: '2px 8px',
                  borderRadius: 999,
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={12} />
                Completed
              </span>
            )}
          </div>

          {/* Large Bold Lesson Title */}
          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(22px, 3.5vw, 30px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
              lineHeight: 1.15,
            }}
          >
            {lesson.title}
          </h1>
        </div>

        {/* Small Isometric Thumbnail Icon on desktop */}
        <div
          className="hidden sm:flex"
          style={{
            width: 44,
            height: 44,
            borderRadius: 10,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-card)',
            flexShrink: 0,
          }}
          title="Isometric interactive diagram"
        >
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
            <polygon points="14,4 24,10 14,16 4,10" fill="var(--iso-top, #f0ece4)" stroke="var(--border)" strokeWidth="0.75" />
            <polygon points="4,10 14,16 14,24 4,18" fill="url(#hatch-red)" stroke="var(--border)" strokeWidth="0.75" />
            <polygon points="14,16 24,10 24,18 14,24" fill="var(--iso-right, #c0b5a6)" stroke="var(--border)" strokeWidth="0.75" />
          </svg>
        </div>
      </motion.div>

      {/* ── Main Two-Column Layout (Desktop) / Vertical Stack (Mobile) ── */}
      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start w-full"
      >
        {/* LEFT COLUMN: Diagram Canvas + Stepper (7 cols on desktop) */}
        <div
          className="lg:col-span-7 flex flex-col gap-5 w-full min-w-0"
        >
          {/* Big Diagram Canvas */}
          <DiagramCanvas
            key={lesson.id}
            stepKey={`${lesson.id}-${currentStep}`}
            diagramState={step.diagramState}
            ariaDescription={`${lesson.title}, Step ${currentStep + 1}: ${step.title}. ${step.body[0] ?? ''}`}
            onNextStep={onGoNext}
            isLast={isLast}
          />

          {/* HTML Result & Caption Strip (Strict Contract: Fixed pixel HTML, never inside SVG) */}
          {(() => {
            const resultItems = (step.insightValues || []).filter(
              (v) =>
                v.highlight ||
                v.label.toLowerCase().includes('result') ||
                v.label.toLowerCase().includes('time') ||
                v.label.toLowerCase().includes('space') ||
                v.label.toLowerCase().includes('single number')
            );
            if (resultItems.length === 0) return null;
            return (
              <div
                className="result-strip"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  alignItems: 'center',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  padding: '10px 16px',
                  boxSizing: 'border-box',
                }}
              >
                {resultItems.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '8px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: 600,
                        color: 'var(--text-faint, #8c8f9e)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.label}:
                    </span>
                    <span
                      style={{
                        fontSize: '16px',
                        fontWeight: 700,
                        color: item.highlight ? 'var(--coral, #ef6f55)' : 'var(--text, #f0efed)',
                        fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* IN THIS LESSON Stepper beneath diagram */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: '16px',
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--text-faint)',
                letterSpacing: '0.08em',
                marginBottom: 10,
                textTransform: 'uppercase',
              }}
            >
              IN THIS LESSON
            </div>
            <StepStepper
              steps={lesson.steps}
              currentStep={currentStep}
              onGoTo={onGoTo}
              onGoPrev={onGoPrev}
              onGoNext={onGoNext}
              isFirst={isFirst}
              isLast={isLast}
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Stacked Cards (5 cols on desktop) */}
        <div
          className="lg:col-span-5 flex flex-col gap-4 w-full min-w-0"
        >
          {/* Card 1: Step Card */}
          <StepCard
            step={step}
            stepIndex={currentStep}
            totalSteps={lesson.steps.length}
            nextStepTitle={nextStepTitle}
            isFirst={isFirst}
            isLast={isLast}
            onPrev={onGoPrev}
            onNext={isLast ? (onFinish ?? onGoNext) : onGoNext}
          />

          {/* Card 2: Pseudocode Card */}
          {lesson.pseudocode && lesson.pseudocode.length > 0 && (
            <PseudocodeCard
              lines={lesson.pseudocode}
              highlightedLines={step.pseudoLines}
            />
          )}

          {/* Card 3: Insight Card */}
          {step.insightValues && step.insightValues.length > 0 && (
            <InsightCard
              label={lesson.insightLabel ?? 'State & Insights'}
              values={step.insightValues}
            />
          )}
        </div>
      </div>

      {/* ── Sticky Mobile Bottom Navigation Bar (ONLY visible on mobile, HIDDEN on desktop) ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 flex lg:hidden items-center gap-3"
        style={{
          background: 'var(--bg-card)',
          borderTop: '1px solid var(--border)',
          padding: '10px 16px',
          paddingBottom: 'max(12px, env(safe-area-inset-bottom))',
          boxShadow: '0 -4px 20px rgba(0,0,0,0.3)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      >
        <button
          onClick={onGoPrev}
          disabled={isFirst}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
            padding: '10px 16px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--bg-hover)',
            color: isFirst ? 'var(--text-faint)' : 'var(--text)',
            cursor: isFirst ? 'not-allowed' : 'pointer',
            fontSize: 14,
            fontWeight: 600,
            flexShrink: 0,
          }}
          aria-label="Previous step"
        >
          <ChevronLeft size={16} />
          Back
        </button>

        <button
          onClick={isLast ? (onFinish ?? onGoNext) : onGoNext}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            padding: '10px 18px',
            borderRadius: 8,
            border: 'none',
            background: 'var(--coral)',
            color: '#fff',
            cursor: 'pointer',
            fontSize: 14,
            fontWeight: 700,
            boxShadow: '0 0 12px var(--coral-glow)',
            minWidth: 0,
          }}
          aria-label={isLast ? 'Finish lesson' : `Next: ${nextStepTitle ?? 'Step'}`}
        >
          {isLast ? (
            'Finish Lesson'
          ) : (
            <>
              <span className="truncate">{nextStepTitle ? `Next: ${nextStepTitle}` : 'Next'}</span>
              <ChevronRight size={16} style={{ flexShrink: 0 }} />
            </>
          )}
        </button>
      </div>
    </div>
  );
});

export default LessonLayout;
