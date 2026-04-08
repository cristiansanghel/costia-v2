import { useRef, useState } from 'react';

interface Props {
  onFile: (file: File) => Promise<void>;
}

export default function FileUpload({ onFile }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [busy, setBusy] = useState(false);

  async function handleFile(file: File) {
    setBusy(true);
    setFileName(file.name);
    try {
      await onFile(file);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        style={{
          width: '100%',
          minHeight: 132,
          borderRadius: 'var(--radius-xl)',
          border: '2px dashed var(--color-border)',
          background: 'var(--color-surface-soft)',
          padding: 18,
          cursor: 'pointer'
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: 8 }}>
          {busy ? 'Procesam factura...' : 'Upload factura (PDF/JPG/PNG, max 10MB)'}
        </div>
        <div style={{ color: 'var(--color-text-soft)' }}>
          {fileName || 'Selecteaza fisierul si analizam automat costurile tale.'}
        </div>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,image/jpeg,image/png,image/webp"
        hidden
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (file) {
            await handleFile(file);
          }
        }}
      />
    </div>
  );
}
