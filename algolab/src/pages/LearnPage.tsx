import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { LessonDef } from '../types';
import { useProgress } from '../context/ProgressContext';
import { useStepEngine } from '../hooks/useStepEngine';
import { useKeyboard } from '../hooks/useKeyboard';
import { getNextLesson, getPrevLesson } from '../data/chapters';
import LessonLayout from '../components/lesson/LessonLayout';

// Dynamically import all lesson files
const lessonModules = import.meta.glob<{ default: LessonDef }>('../lessons/*.ts');

export const LearnPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isComplete, completeLesson, setLastLesson } = useProgress();

  const [lesson, setLesson] = useState<LessonDef | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Read initial step from query parameter ?step=N (1-based from URL, converted to 0-based)
  const stepQuery = searchParams.get('step');
  const initialStep = stepQuery ? Math.max(0, parseInt(stepQuery, 10) - 1) : 0;

  // Load lesson definition
  useEffect(() => {
    if (!lessonId) return;

    let mounted = true;
    setLoading(true);
    setError(null);

    const modulePath = `../lessons/${lessonId}.ts`;
    const loader = lessonModules[modulePath];

    if (!loader) {
      setError(`Lesson "${lessonId}" not found.`);
      setLoading(false);
      return;
    }

    loader()
      .then((mod) => {
        if (!mounted) return;
        setLesson(mod.default);
        setLoading(false);

        // Update document title and description
        document.title = `${mod.default.title} — Algorythms`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute('content', `Learn ${mod.default.title} with step-by-step interactive isometric diagrams in Algorythms.`);
        }
      })
      .catch((err) => {
        if (!mounted) return;
        console.error('Failed to load lesson:', err);
        setError('Failed to load lesson content.');
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [lessonId]);

  // Step engine hook
  const handleComplete = () => {
    if (!lesson) return;
    completeLesson(lesson.id);
  };

  const engine = useStepEngine(lesson ?? {
    id: '',
    chapterId: 1,
    lessonIdx: 1,
    totalInChapter: 1,
    title: '',
    pseudocode: [],
    steps: [],
  }, {
    initialStep,
    onComplete: handleComplete,
  });

  // Keep URL query param in sync with current step (1-based in URL for friendly links)
  useEffect(() => {
    if (!lesson) return;
    const urlStep = engine.currentStep + 1;
    setSearchParams({ step: String(urlStep) }, { replace: true });
    setLastLesson(lesson.id, engine.currentStep);
  }, [engine.currentStep, lesson?.id]);

  // Next / Prev lesson navigation for keyboard shortcuts
  const nextLesson = useMemo(() => lessonId ? getNextLesson(lessonId) : null, [lessonId]);
  const prevLesson = useMemo(() => lessonId ? getPrevLesson(lessonId) : null, [lessonId]);

  useKeyboard({
    enableArrows: true,
    goNext: engine.goNext,
    goPrev: engine.goPrev,
    nextLesson: () => {
      if (nextLesson) navigate(`/learn/${nextLesson.id}`);
    },
    prevLesson: () => {
      if (prevLesson) navigate(`/learn/${prevLesson.id}`);
    },
  });

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          gap: 16,
          color: 'var(--text-muted)',
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            border: '3px solid var(--border)',
            borderTopColor: 'var(--coral)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
          }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <span>Loading lesson walkthrough…</span>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div
        style={{
          maxWidth: 600,
          margin: '80px auto',
          padding: 32,
          textAlign: 'center',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 16,
        }}
      >
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)' }}>
          {error ?? 'Lesson Not Found'}
        </h2>
        <p style={{ color: 'var(--text-muted)', margin: '16px 0 24px' }}>
          We could not load this algorithm lesson. Please return to the course overview.
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn-coral"
          style={{ display: 'inline-flex' }}
        >
          Back to Course Overview
        </button>
      </div>
    );
  }

  const handleFinish = () => {
    completeLesson(lesson.id);
    if (nextLesson) {
      navigate(`/learn/${nextLesson.id}`);
    }
  };

  return (
    <LessonLayout
      lesson={lesson}
      currentStep={engine.currentStep}
      onGoTo={engine.goTo}
      onGoPrev={engine.goPrev}
      onGoNext={engine.goNext}
      onFinish={handleFinish}
      isCompleted={isComplete(lesson.id)}
    />
  );
};

export default LearnPage;
