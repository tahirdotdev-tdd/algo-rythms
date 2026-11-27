import React, { memo } from 'react';
import { Activity } from 'lucide-react';
import { InsightValue } from '../../types';

interface InsightCardProps {
  label?: string;
  values?: InsightValue[];
  className?: string;
}

export const InsightCard = memo(function InsightCard({
  label = 'State & Insights',
  values = [],
  className,
}: InsightCardProps) {
  if (!values || values.length === 0) return null;

  return (
    <div
      className={className}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: '16px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          color: 'var(--text-muted)',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        <Activity size={15} style={{ color: 'var(--coral)' }} />
        <span>{label}</span>
      </div>

      {/* Insight Table */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          background: 'rgba(0,0,0,0.15)',
          borderRadius: 8,
          padding: '8px 12px',
        }}
      >
        {values.map((v, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '4px 0',
              borderBottom: idx < values.length - 1 ? '1px solid var(--border-soft)' : 'none',
              fontSize: 13,
            }}
          >
            <span style={{ color: 'var(--text-muted)' }}>{v.label}</span>
            <span
              style={{
                fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)',
                fontWeight: 600,
                color: v.highlight ? 'var(--coral)' : 'var(--text)',
                background: v.highlight ? 'rgba(239,111,85,0.15)' : 'transparent',
                padding: v.highlight ? '2px 6px' : '0',
                borderRadius: 4,
              }}
            >
              {v.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default InsightCard;
