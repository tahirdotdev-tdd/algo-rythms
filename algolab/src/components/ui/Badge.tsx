import React from 'react';

type BadgeVariant = 'coral' | 'dark' | 'chapter' | 'tag';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  style?: React.CSSProperties;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  coral: {
    background: 'var(--coral)',
    color: '#fff',
  },
  dark: {
    background: 'var(--bg-overlay)',
    color: 'var(--text-muted)',
    border: '1px solid var(--border)',
  },
  chapter: {
    background: 'var(--coral-soft)',
    color: 'var(--coral)',
    border: '1px solid rgba(239,111,85,0.3)',
  },
  tag: {
    background: 'var(--bg-hover)',
    color: 'var(--text-muted)',
    border: '1px solid var(--border-soft)',
  },
};

export default function Badge({ children, variant = 'dark', className, style }: BadgeProps) {
  return (
    <span
      className={`pill${className ? ` ${className}` : ''}`}
      style={{ ...variantStyles[variant], ...style }}
    >
      {children}
    </span>
  );
}
