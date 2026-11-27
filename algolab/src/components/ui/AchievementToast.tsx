import React, { useEffect, useRef } from 'react';
import { Trophy } from 'lucide-react';

interface AchievementToastProps {
  title: string;
  description?: string;
  icon?: string;
  onDismiss?: () => void;
  /** Auto-dismiss delay in ms (default 3000) */
  duration?: number;
}

export default function AchievementToast({
  title,
  description,
  icon,
  onDismiss,
  duration = 3000,
}: AchievementToastProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      onDismiss?.();
    }, duration);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [duration, onDismiss]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 18px',
        background: 'var(--bg-overlay)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        animation: 'toastSlideIn 0.3s var(--ease-spring)',
        maxWidth: '340px',
      }}
    >
      {/* Icon */}
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: 'var(--coral-soft)',
          color: 'var(--coral)',
          flexShrink: 0,
          fontSize: '1.1rem',
        }}
      >
        {icon ? icon : <Trophy size={18} />}
      </span>

      {/* Text */}
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: '0.78rem',
            fontWeight: 600,
            color: 'var(--coral)',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            marginBottom: 2,
          }}
        >
          Achievement Unlocked
        </div>
        <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text)' }}>{title}</div>
        {description && (
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
            {description}
          </div>
        )}
      </div>

      {/* Dismiss */}
      <button
        onClick={onDismiss}
        aria-label="Dismiss achievement notification"
        style={{
          marginLeft: 'auto',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text-faint)',
          padding: '2px',
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      <style>{`
        @keyframes toastSlideIn {
          from { transform: translateY(16px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}
