import React, { memo } from 'react';
import { Code2 } from 'lucide-react';

interface PseudocodeCardProps {
  lines: string[];
  highlightedLines?: number[]; // 1-based line numbers
  className?: string;
}

export const PseudocodeCard = memo(function PseudocodeCard({
  lines,
  highlightedLines = [],
  className,
}: PseudocodeCardProps) {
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
        <Code2 size={15} style={{ color: 'var(--coral)' }} />
        <span>Pseudocode</span>
      </div>

      {/* Code Container */}
      <div
        style={{
          fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)',
          fontSize: 12,
          lineHeight: '1.7',
          overflowX: 'auto',
          borderRadius: 8,
          background: 'rgba(0,0,0,0.15)',
          padding: '8px 0',
        }}
      >
        {lines.map((line, idx) => {
          const lineNum = idx + 1;
          const isHighlighted = highlightedLines.includes(lineNum);

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                padding: '1px 12px',
                background: isHighlighted ? 'rgba(239,111,85,0.18)' : 'transparent',
                borderLeft: isHighlighted ? '3px solid var(--coral)' : '3px solid transparent',
                transition: 'background 0.25s ease, border-color 0.25s ease',
              }}
            >
              {/* Line number */}
              <span
                style={{
                  minWidth: 28,
                  userSelect: 'none',
                  color: isHighlighted ? 'var(--coral)' : 'var(--text-faint)',
                  fontSize: 11,
                  textAlign: 'right',
                  paddingRight: 12,
                }}
              >
                {lineNum}
              </span>

              {/* Code line */}
              <span
                style={{
                  whiteSpace: 'pre',
                  color: isHighlighted ? 'var(--text)' : 'var(--text-muted)',
                  fontWeight: isHighlighted ? 600 : 400,
                }}
              >
                {line}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default PseudocodeCard;
