interface Props {
  message: string;
  onDismiss?: () => void;
}

export default function ErrorMessage({ message, onDismiss }: Props) {
  return (
    <div
      style={{
        padding: '12px 14px',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(209, 67, 67, 0.1)',
        border: '1px solid rgba(209, 67, 67, 0.2)',
        color: 'var(--color-danger)',
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12
      }}
    >
      <span>{message}</span>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          style={{ border: 0, background: 'transparent', color: 'inherit', cursor: 'pointer' }}
        >
          Inchide
        </button>
      ) : null}
    </div>
  );
}
