import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  return (
    <header style={{ height: '56px', background: '#ffffff', borderBottom: '2px solid #e2ebe2', boxShadow: '0 1px 3px rgba(46,125,50,0.08)', position: 'relative', zIndex: 100, flexShrink: 0 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <img src="/costia_logo.png" alt="COSTIA" style={{ height: '40px', width: 'auto' }} />
        </Link>
        <nav style={{ display: 'flex', gap: '6px' }}>
          {[{ to: '/', label: 'Analiză' }, { to: '/rezultate', label: 'Rezultate' }, { to: '/optimizare', label: 'Optimizare' }].map(({ to, label }) => {
            const active = location.pathname === to;
            return (
              <Link key={to} to={to} style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.9rem', color: active ? '#ffffff' : '#475547', textDecoration: 'none', padding: '6px 14px', borderRadius: '9999px', background: active ? '#2e7d32' : 'transparent', transition: 'all 150ms ease' }}>
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
