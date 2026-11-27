import React from 'react';

type ButtonVariant = 'coral' | 'ghost' | 'icon';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  'aria-label'?: string;
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: '6px 14px', fontSize: '0.8rem' },
  md: { padding: '10px 20px', fontSize: '0.9rem' },
  lg: { padding: '13px 26px', fontSize: '1rem' },
};

const iconSizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: '5px', width: 28, height: 28 },
  md: { padding: '7px', width: 34, height: 34 },
  lg: { padding: '9px', width: 42, height: 42 },
};

export default function Button({
  variant = 'ghost',
  size = 'md',
  icon,
  children,
  style,
  className,
  disabled,
  ...rest
}: ButtonProps) {
  const isIcon = variant === 'icon';

  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    fontWeight: 600,
    border: 'none',
    borderRadius: isIcon ? '8px' : '8px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'background var(--dur-fast), color var(--dur-fast), box-shadow var(--dur-fast), transform var(--dur-fast)',
    fontFamily: 'inherit',
    ...(isIcon ? iconSizeStyles[size] : sizeStyles[size]),
  };

  const variantStyle: React.CSSProperties =
    variant === 'coral'
      ? { background: 'var(--coral)', color: '#fff' }
      : variant === 'icon'
      ? { background: 'transparent', color: 'var(--text-muted)', border: 'none' }
      : { background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)' };

  return (
    <button
      className={`btn-${variant === 'coral' ? 'coral' : 'ghost'}${className ? ` ${className}` : ''}`}
      style={{ ...baseStyle, ...variantStyle, ...style }}
      disabled={disabled}
      {...rest}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </button>
  );
}
