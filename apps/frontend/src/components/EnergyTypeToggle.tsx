interface Props {
  value: 'electric' | 'gas';
  onChange: (value: 'electric' | 'gas') => void;
}

export default function EnergyTypeToggle({ value, onChange }: Props) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <button
        type="button"
        onClick={() => onChange('electric')}
        style={{
          padding: '14px 16px',
          borderRadius: 'var(--radius-lg)',
          border: value === 'electric' ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
          background: value === 'electric' ? 'rgba(26, 95, 63, 0.08)' : '#fff',
          fontWeight: 700,
          cursor: 'pointer'
        }}
      >
        ⚡ Electricitate
      </button>
      <button
        type="button"
        onClick={() => onChange('gas')}
        style={{
          padding: '14px 16px',
          borderRadius: 'var(--radius-lg)',
          border: value === 'gas' ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
          background: value === 'gas' ? 'rgba(249, 115, 22, 0.08)' : '#fff',
          fontWeight: 700,
          cursor: 'pointer'
        }}
      >
        🔥 Gaze Naturale
      </button>
    </div>
  );
}
