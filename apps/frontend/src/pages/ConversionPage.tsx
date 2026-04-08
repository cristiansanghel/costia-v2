import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LeadSchema, type LeadInput } from '@costia/types';
import { submitLead } from '@/services/api';
import { useAnalysisStore } from '@/store/useAnalysisStore';

type ServiceType = 'mandat' | 'consultanta' | 'oferta';

const SERVICES = [
  { id: 'mandat' as ServiceType, icon: '📋', title: 'Mandat De Optim', desc: 'Negociem și schimbăm furnizorul pentru tine.', badge: 'Popular' },
  { id: 'consultanta' as ServiceType, icon: '👤', title: 'Consultanță Gratuită', desc: 'Discută cu un expert energetic.' },
  { id: 'oferta' as ServiceType, icon: '📄', title: 'Ofertă Personalizată', desc: 'Primești o ofertă dedicată.' },
];

export default function ConversionPage() {
  const navigate = useNavigate();
  const { result } = useAnalysisStore();
  const [selected, setSelected] = useState<ServiceType>('mandat');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit() {
    const payload = { name: name.trim(), email: email.trim(), phone: phone.trim(), service_type: selected };
    const parsed = LeadSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.errors.forEach(e => { errs[e.path[0] as string] = e.message; });
      setErrors(errs); return;
    }
    setErrors({}); setLoading(true); setApiError('');
    try {
      await submitLead(payload as LeadInput);
      setSuccess(true);
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Eroare la trimitere.');
    } finally { setLoading(false); }
  }

  const fmtRON = (n: number) => new Intl.NumberFormat('ro-RO', { minimumFractionDigits: 0 }).format(Math.abs(n));

  if (success) return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="animate-fadeIn" style={{ textAlign: 'center', maxWidth: 420, padding: '32px 24px', background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
        <div style={{ fontSize: '3rem', marginBottom: 12 }}>✅</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--color-primary)', marginBottom: 10 }}>Cerere înregistrată!</h2>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)', marginBottom: 20, lineHeight: 1.6 }}>Te contactăm în cel mult <strong>24 de ore</strong>.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 20 }}>
          {['Fără Cost Inițial', 'Plătești din Economii', '100% Confidențial'].map(t => (
            <span key={t} style={{ fontSize: '0.72rem', background: '#e8f5e9', color: 'var(--color-primary)', padding: '3px 8px', borderRadius: 'var(--radius-full)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{t}</span>
          ))}
        </div>
        <button onClick={() => navigate('/')} style={{ padding: '10px 24px', border: '2px solid var(--color-primary)', borderRadius: 'var(--radius-md)', background: 'transparent', color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontWeight: 600, cursor: 'pointer', fontSize: '0.875rem' }}>
          ← Înapoi la analiză
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 16px', overflow: 'hidden' }}>
      <div style={{ width: '100%', maxWidth: '960px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'center' }}>

        {/* LEFT — Info + savings recap */}
        <div className="animate-fadeIn">
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 800, color: 'var(--color-gray-900)', marginBottom: 10, lineHeight: 1.2 }}>
            Optimizează Costurile<br /><span style={{ color: 'var(--color-primary)' }}>Tale de Energie!</span>
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-gray-500)', marginBottom: 20, lineHeight: 1.6 }}>
            Lasă-ne să negociem pentru tine<br />cele mai bune tarife!
          </p>

          {result && result.annual_savings > 0 && (
            <div style={{ background: 'linear-gradient(135deg, #e8f5e9, #f1f8e9)', border: '2px solid var(--color-primary-light)', borderRadius: 'var(--radius-lg)', padding: '16px 20px', marginBottom: 20 }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-primary-dark)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>Economii estimate pentru tine:</p>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.8rem', color: 'var(--color-primary)', lineHeight: 1.1 }}>
                {fmtRON(result.annual_savings)} RON/an
              </p>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { icon: '💸', text: 'Fără cost inițial — plătești doar din economii' },
              { icon: '🤝', text: 'Negociem noi cu furnizorii pentru tine' },
              { icon: '📱', text: 'Monitorizare continuă 12 luni' },
              { icon: '🔒', text: '100% confidențial și securizat' },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '1rem' }}>{icon}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-gray-600)' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Form */}
        <div className="animate-slideUp" style={{ background: 'var(--color-white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', padding: '22px', border: '1px solid var(--color-gray-200)' }}>

          {/* Service selector */}
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--color-gray-700)', marginBottom: 10 }}>Alege serviciul dorit:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
            {SERVICES.map(s => (
              <button key={s.id} type="button" onClick={() => setSelected(s.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: `2px solid ${selected === s.id ? 'var(--color-primary)' : 'var(--color-gray-200)'}`,
                  background: selected === s.id ? '#f0fdf4' : 'var(--color-white)',
                  cursor: 'pointer', textAlign: 'left', position: 'relative', transition: 'all var(--transition-fast)'
                }}>
                <span style={{ fontSize: '1.1rem' }}>{s.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.85rem', color: selected === s.id ? 'var(--color-primary)' : 'var(--color-gray-800)' }}>{s.title}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)', marginTop: 1 }}>{s.desc}</p>
                </div>
                {s.badge && <span style={{ background: 'var(--color-accent)', color: 'white', fontSize: '0.65rem', fontWeight: 700, padding: '2px 7px', borderRadius: 'var(--radius-full)', fontFamily: 'var(--font-display)' }}>{s.badge}</span>}
                {selected === s.id && <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--color-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', flexShrink: 0 }}>✓</span>}
              </button>
            ))}
          </div>

          {/* Form fields */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: 10 }}>
            <Field label="Nume complet" value={name} onChange={setName} placeholder="Ion Popescu" error={errors.name} />
            <Field label="Telefon" value={phone} onChange={setPhone} placeholder="07XX XXX XXX" type="tel" error={errors.phone} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <Field label="Email" value={email} onChange={setEmail} placeholder="ion@email.ro" type="email" error={errors.email} />
          </div>

          {apiError && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--radius-sm)', padding: '8px 12px', marginBottom: 10 }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-error)' }}>{apiError}</span>
            </div>
          )}

          <button type="button" onClick={handleSubmit} disabled={loading}
            style={{ width: '100%', padding: '13px', border: 'none', borderRadius: 'var(--radius-md)', background: 'var(--color-secondary)', color: 'white', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', cursor: loading ? 'wait' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            {loading ? <><span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />Se trimite...</> : 'Continuă →'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text', error }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; error?: string }) {
  return (
    <div>
      <label style={{ display: 'block', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.78rem', color: 'var(--color-gray-600)', marginBottom: 4 }}>{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', padding: '9px 11px', border: `1.5px solid ${error ? 'var(--color-error)' : 'var(--color-gray-200)'}`, borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--color-gray-900)' }} />
      {error && <p style={{ fontSize: '0.72rem', color: 'var(--color-error)', marginTop: 3 }}>{error}</p>}
    </div>
  );
}
