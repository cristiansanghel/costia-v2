import type { CSSProperties, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  style?: CSSProperties;
}

export default function Card({ children, style }: Props) {
  return (
    <section
      className="animate-slideUp"
      style={{
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid rgba(216, 226, 234, 0.9)',
        boxShadow: 'var(--shadow-md)',
        padding: 24,
        ...style
      }}
    >
      {children}
    </section>
  );
}
