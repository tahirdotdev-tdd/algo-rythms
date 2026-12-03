import React, { memo } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import type { LessonStep } from '../../types';

interface StepStepperProps {
  steps: LessonStep[];
  currentStep: number;
  onGoTo: (n: number) => void;
  onGoPrev: () => void;
  onGoNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

const MOBILE_WINDOW = 5; // show at most 5 steps on mobile

export const StepStepper = memo(function StepStepper({
  steps,
  currentStep,
  onGoTo,
  onGoPrev,
  onGoNext,
  isFirst,
  isLast,
}: StepStepperProps) {
  const total = steps.length;

  // On mobile, show 5 steps centered around current
  function getVisibleRange(): [number, number] {
    const half = Math.floor(MOBILE_WINDOW / 2);
    let start = Math.max(0, currentStep - half);
    let end = Math.min(total - 1, start + MOBILE_WINDOW - 1);
    start = Math.max(0, end - MOBILE_WINDOW + 1);
    return [start, end];
  }

  const [mobileStart, mobileEnd] = getVisibleRange();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        userSelect: 'none',
        width: '100%',
      }}
    >
      {/* "Step X of Y" label */}
      <div
        style={{
          textAlign: 'center',
          fontSize: 11,
          color: 'var(--text-muted)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          fontWeight: 700,
        }}
      >
        Step {currentStep + 1} of {total}
      </div>

      {/* Stepper row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          width: '100%',
        }}
      >
        {/* Prev chevron */}
        <button
          onClick={onGoPrev}
          disabled={isFirst}
          aria-label="Previous step"
          style={{
            background: 'none',
            border: 'none',
            cursor: isFirst ? 'not-allowed' : 'pointer',
            color: isFirst ? 'var(--text-faint)' : 'var(--text-muted)',
            padding: 6,
            flexShrink: 0,
            zIndex: 2,
            transition: 'color var(--dur-fast)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronLeft size={18} />
        </button>

        {/* Steps row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            minWidth: 0,
            maxWidth: 560,
            overflow: 'hidden',
          }}
        >
          {steps.map((step, idx) => {
            const isActive = idx === currentStep;
            const isComplete = idx < currentStep;
            const isMobileHidden = idx < mobileStart || idx > mobileEnd;

            return (
              <React.Fragment key={step.id}>
                {/* Step node */}
                <div
                  className={`flex flex-col items-center flex-1 min-w-0 ${isMobileHidden ? 'hidden sm:flex' : 'flex'}`}
                  style={{ minWidth: 0 }}
                >
                  <button
                    onClick={() => onGoTo(idx)}
                    aria-label={`Go to step ${idx + 1}: ${step.title}`}
                    aria-current={isActive ? 'step' : undefined}
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: '50%',
                      border: isActive
                        ? '2px solid var(--coral)'
                        : isComplete
                        ? '2px solid var(--coral)'
                        : '2px solid var(--border)',
                      background: isActive
                        ? 'var(--coral)'
                        : 'transparent',
                      color: isActive
                        ? '#fff'
                        : isComplete
                        ? 'var(--coral)'
                        : 'var(--text-faint)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 11,
                      fontWeight: 700,
                      transition: 'all 0.25s ease',
                      flexShrink: 0,
                      transform: isActive ? 'scale(1.1)' : 'scale(1)',
                      boxShadow: isActive ? '0 0 10px var(--coral-glow)' : 'none',
                    }}
                  >
                    {isComplete ? (
                      <Check size={12} strokeWidth={3} />
                    ) : (
                      idx + 1
                    )}
                  </button>

                  {/* Step title below circle: shown only on tablet/desktop, cleanly truncated with no overlap */}
                  <div
                    className="hidden sm:block"
                    style={{
                      marginTop: 4,
                      fontSize: 10,
                      color: isActive ? 'var(--text)' : 'var(--text-faint)',
                      textAlign: 'center',
                      width: '100%',
                      maxWidth: 'clamp(44px, 7vw, 68px)',
                      padding: '0 2px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      fontWeight: isActive ? 700 : 400,
                      transition: 'color var(--dur-std)',
                    }}
                    title={step.title}
                  >
                    {step.title}
                  </div>
                </div>

                {/* Connector line between steps */}
                {idx < total - 1 && (
                  <div
                    className={`h-[2px] flex-1 max-w-[28px] sm:max-w-[42px] ${
                      isMobileHidden || idx + 1 > mobileEnd ? 'hidden sm:block' : 'block'
                    }`}
                    style={{
                      background: idx < currentStep ? 'var(--coral)' : 'var(--border)',
                      transition: 'background 0.3s ease',
                      flexShrink: 1,
                      margin: '0 2px',
                      minWidth: 4,
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Next chevron */}
        <button
          onClick={onGoNext}
          disabled={isLast}
          aria-label="Next step"
          style={{
            background: 'none',
            border: 'none',
            cursor: isLast ? 'not-allowed' : 'pointer',
            color: isLast ? 'var(--text-faint)' : 'var(--text-muted)',
            padding: 6,
            flexShrink: 0,
            zIndex: 2,
            transition: 'color var(--dur-fast)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Mobile active step title indicator */}
      <div
        className="sm:hidden text-center text-xs font-semibold text-coral truncate px-2"
        style={{ marginTop: 2 }}
      >
        {steps[currentStep]?.title}
      </div>
    </div>
  );
});

export default StepStepper;
