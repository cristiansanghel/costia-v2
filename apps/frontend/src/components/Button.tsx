import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
}

const backgrounds: Record<Variant, string> = {
  primary: 'var(--color-primary)',
  accent: 'var(--color-accent)',
  secondary: 'var(--color-secondary)',
  ghost: 'transparent'
};

const colors: Record<Variant, string> = {
  primary: '#fff',
  accent: '#fff',
  secondary: '#fff',
  ghost: 'var(--color-text)'
};

const borders: Record<Variant, string> = {
  primary: '1px solid transparent',
  accent: '1px solid transparent',
  secondary: '1px solid transparent',
  ghost: '1px solid var(--color-border)'
};

const paddings: Record<Size, string> = {
  sm: '10px 14px',
  md: '12px 18px',
  lg: '15px 20px'
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth,
  loading,
  disabled,
  style,
  ...props
}: Props) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      style={{
        border: borders[variant],
        background: backgrounds[variant],
        color: colors[variant],
        borderRadius: 'var(--radius-md)',
        padding: paddings[size],
        fontWeight: 700,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        width: fullWidth ? '100%' : undefined,
        boxShadow: variant === 'ghost' ? 'none' : 'var(--shadow-sm)',
        transition: 'transform var(--transition-fast), opacity var(--transition-fast)',
        opacity: disabled || loading ? 0.7 : 1,
        ...style
      }}
    >
      {loading ? 'Se incarca...' : children}
    </button>
  );
}
