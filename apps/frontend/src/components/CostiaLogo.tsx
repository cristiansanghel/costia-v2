export default function CostiaLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #2d8a5e 0%, #1e3a5f 100%)',
          display: 'grid',
          placeItems: 'center',
          color: '#fff',
          fontWeight: 800
        }}
      >
        C
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '0.04em' }}>COSTIA</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-soft)' }}>Platforma de Optimizare Energetica</div>
      </div>
    </div>
  );
}
