import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysisStore } from '@/store/useAnalysisStore';

function fmt(n: number, d = 2) { return n.toFixed(d).replace('.', ','); }
function fmtRON(n: number) { return new Intl.NumberFormat('ro-RO', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Math.abs(n)); }

export default function ResultPage() {
  const navigate = useNavigate();
  const { result, energy_type } = useAnalysisStore();

  useEffect(() => {
    if (!result) navigate('/');
  }, [result, navigate]);

  if (!result) return null;

  const {
    effective_price_per_kwh,
    market_average_price,
    percentage_difference,
    annual_savings,
    best_offer,
    ranked_offers
  } = result;
  const isOver = (percentage_difference ?? 0) > 0;
  const pct = Math.abs(percentage_difference ?? 0).toFixed(0);

  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 16px', overflow: 'hidden' }}>
      <div style={{ width: '100%', maxWidth: '960px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', alignItems: 'start' }}>

        {/* LEFT — Main result */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="animate-fadeIn">
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-gray-900)', marginBottom: '4px' }}>
              Rezultatele Tale
            </h1>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-500)' }}>Analiză {energy_type === 'electric' ? '⚡ electricitate' : '🔥 gaz natural'}</p>
          </div>

          {/* Price comparison card */}
          <div className="animate-fadeIn" style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: '20px', border: '1px solid var(--color-gray-200)' }}>
            <Row label="Costul tău actual" value={`${fmt(effective_price_per_kwh)} RON/kWh`} bold />
            <Row label="Media Pieței" value={`${fmt(market_average_price ?? 0)} RON/kWh`} />
            <div style={{ borderTop: '1px solid var(--color-gray-100)', marginTop: '10px', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>Diferență:</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: isOver ? 'var(--color-accent)' : 'var(--color-success)' }}>
                {isOver ? `Plătești cu ${pct}% mai mult!` : `Plătești cu ${pct}% mai puțin ✓`}
              </span>
            </div>
          </div>

          {/* Savings highlight */}
          {annual_savings > 0 && (
            <div className="animate-slideUp" style={{ background: 'linear-gradient(135deg, #fff3e0, #fff8e1)', border: '2px solid var(--color-accent)', borderRadius: 'var(--radius-lg)', padding: '16px 20px', textAlign: 'center' }}>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-gray-600)', marginBottom: '4px', fontFamily: 'var(--font-display)' }}>Poți economisi aproximativ</p>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '2rem', color: 'var(--color-accent)', lineHeight: 1 }}>
                {fmtRON(annual_savings)} RON
              </p>
              <p style={{ fontSize: '0.78rem', color: 'var(--color-gray-500)', marginTop: '2px' }}>pe an față de cea mai bună ofertă</p>
            </div>
          )}

          {/* Optimizare CTA */}
          <button onClick={() => navigate('/optimizare')}
            style={{ width: '100%', padding: '14px', border: 'none', borderRadius: 'var(--radius-md)', background: 'var(--color-accent)', color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
            🚀 Optimizează pentru Mine
          </button>

          <button onClick={() => navigate('/')}
            style={{ width: '100%', padding: '10px', border: '2px solid var(--color-gray-200)', borderRadius: 'var(--radius-md)', background: 'transparent', color: 'var(--color-gray-600)', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer' }}>
            ← Analizează din nou
          </button>
        </div>

        {/* RIGHT — Offers table */}
        <div className="animate-slideUp" style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: '20px', border: '1px solid var(--color-gray-200)' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-gray-700)', marginBottom: '14px' }}>
            🏆 Top oferte disponibile
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {ranked_offers.slice(0, 6).map((offer, idx) => (
              <div key={offer.id} style={{
                display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: idx === 0 ? '#e8f5e9' : idx % 2 === 0 ? 'var(--color-gray-50)' : 'var(--color-white)',
                border: idx === 0 ? '1.5px solid var(--color-primary-light)' : '1px solid var(--color-gray-100)'
              }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.78rem', background: idx === 0 ? 'var(--color-primary)' : 'var(--color-gray-200)', color: idx === 0 ? 'white' : 'var(--color-gray-600)' }}>
                  {idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.82rem', color: idx === 0 ? 'var(--color-primary)' : 'var(--color-gray-800)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{offer.supplier_name}</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--color-gray-400)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{offer.offer_name}</p>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--color-gray-900)' }}>{fmt(offer.final_price_per_kwh, 4)} RON/kWh</p>
                  <p style={{ fontSize: '0.72rem', color: 'var(--color-gray-500)' }}>{fmtRON(offer.monthly_cost)} RON/lună</p>
                </div>
                {idx === 0 && <span style={{ background: 'var(--color-primary)', color: 'white', fontSize: '0.65rem', fontWeight: 700, padding: '2px 6px', borderRadius: 'var(--radius-full)', flexShrink: 0, fontFamily: 'var(--font-display)' }}>BEST</span>}
              </div>
            ))}
          </div>

          {best_offer && (
            <div style={{ marginTop: '14px', padding: '12px', background: '#f0fdf4', borderRadius: 'var(--radius-sm)', border: '1px solid #bbf7d0' }}>
              <p style={{ fontSize: '0.78rem', color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                💡 Schimbând la {best_offer.supplier_name} economisești <strong>{fmtRON(annual_savings)} RON/an</strong>
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

function Row({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid var(--color-gray-100)' }}>
      <span style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>{label}</span>
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: bold ? 700 : 600, fontSize: '0.95rem', color: 'var(--color-gray-900)' }}>{value}</span>
    </div>
  );
}
