import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysisStore } from '@/store/useAnalysisStore';
import { analyzeManual } from '@/services/api';

export default function InputPage() {
  const navigate = useNavigate();
  const { energy_type, setInput, setResult, setLoading, setError, isLoading, error } = useAnalysisStore();
  const [kwh, setKwh] = useState('');
  const [ron, setRon] = useState('');
  const [fileLoading, setFileLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  async function handleSubmit() {
    const k = Number(kwh);
    const r = Number(ron);
    if (!k || !r) { setError('Introduceti valori valide.'); return; }
    setLoading(true); setError(null);
    try {
      const res = await analyzeManual({ energy_type, consumption_kwh: k, total_cost: r });
      const data = (res as any).data ?? res;
      setResult(data as any);
      navigate('/rezultate');
    } catch (e: any) {
      setError(e?.message ?? 'Eroare.');
    } finally { setLoading(false); }
  }
  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    setFileName(file.name); setFileLoading(true); setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/invoices/upload-and-analyze', { method: 'POST', body: formData, credentials: 'include' });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message ?? 'Eroare');
      const data = json?.analysis ?? json?.data ?? json;
      setResult(data);
      navigate('/rezultate');
    } catch (e: any) {
      setError(e?.message ?? 'Eroare upload.');
    } finally { setFileLoading(false); }
  }

  return (
    <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'16px 24px' }}>
      <div style={{ width:'100%', maxWidth:'960px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'32px', alignItems:'center' }}>

        <div>
          <h1 style={{ fontSize:'2.2rem', fontFamily:'Outfit,sans-serif', fontWeight:800, lineHeight:1.2, marginBottom:12 }}>
            Plate?ti prea mult<br/><span style={{color:'#2e7d32'}}>la energie?</span>
          </h1>
          <p style={{ fontSize:'0.95rem', color:'#607060', marginBottom:20 }}>
            Compara instant costul tau cu media pie?ei ?i cu cele mai bune oferte din România.
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {[['?','Analiza electricitate ?i gaz'],['??','Compara?ie cu 10+ furnizori'],['??','Economii calculate instant']].map(([i,t])=>(
              <div key={t} style={{display:'flex',alignItems:'center',gap:8}}>
                <span>{i}</span><span style={{fontSize:'0.9rem',color:'#334033'}}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background:'#fff', borderRadius:16, boxShadow:'0 8px 32px rgba(46,125,50,0.14)', padding:28, border:'1px solid #e2ebe2' }}>
          
          <div style={{ display:'flex', background:'#f1f5f1', borderRadius:8, padding:3, gap:3, marginBottom:18 }}>
            {(['electric','gas'] as const).map(t=>(
              <button key={t} onClick={()=>setInput({energy_type:t})} type="button"
                style={{ flex:1, padding:10, border:'none', borderRadius:6, cursor:'pointer', fontFamily:'Outfit,sans-serif', fontWeight:600, fontSize:'0.9rem', background: energy_type===t?'#fff':'transparent', color: energy_type===t?'#2e7d32':'#607060', boxShadow: energy_type===t?'0 1px 3px rgba(0,0,0,0.1)':'none' }}>
                {t==='electric'?'? Electricitate':'?? Gaz Natural'}
              </button>
            ))}
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:16 }}>
            <div>
              <label style={{ display:'block', fontFamily:'Outfit,sans-serif', fontWeight:600, fontSize:'0.8rem', color:'#475547', marginBottom:6 }}>Consum lunar (kWh)</label>
              <input
                type="number"
                value={kwh}
                onChange={e => setKwh(e.target.value)}
                placeholder="200"
                style={{ width:'100%', padding:'11px 13px', border:'1.5px solid #e2ebe2', borderRadius:8, fontFamily:'Outfit,sans-serif', fontWeight:600, fontSize:'1rem', color:'#0f170f', background:'#fff' }}
              />
            </div>
            <div>
              <label style={{ display:'block', fontFamily:'Outfit,sans-serif', fontWeight:600, fontSize:'0.8rem', color:'#475547', marginBottom:6 }}>Cost total (RON)</label>
              <input
                type="number"
                value={ron}
                onChange={e => setRon(e.target.value)}
                placeholder="250"
                style={{ width:'100%', padding:'11px 13px', border:'1.5px solid #e2ebe2', borderRadius:8, fontFamily:'Outfit,sans-serif', fontWeight:600, fontSize:'1rem', color:'#0f170f', background:'#fff' }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading || fileLoading}
            style={{ width:'100%', padding:14, border:'none', borderRadius:12, background: isLoading?'#c8d8c8':'#2e7d32', color:'#fff', fontFamily:'Outfit,sans-serif', fontWeight:700, fontSize:'1rem', cursor: isLoading?'wait':'pointer', marginBottom:14, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
            {isLoading ? 'Se calculeaza...' : '?? Calculeaza Economiile'}
          </button>

          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
            <span style={{ flex:1, height:1, background:'#e2ebe2', display:'block' }}/>
            <span style={{ fontSize:'0.78rem', color:'#94a894' }}>sau încarca factura</span>
            <span style={{ flex:1, height:1, background:'#e2ebe2', display:'block' }}/>
          </div>

          <label style={{ display:'block', cursor: fileLoading?'wait':'pointer' }}>
            <input type="file" accept="application/pdf,image/jpeg,image/png" onChange={handleFile} style={{ display:'none' }} disabled={fileLoading} />
            <div style={{ border:'2px dashed #c8d8c8', borderRadius:12, padding:16, textAlign:'center', background:'#f8faf8' }}>
              {fileLoading ? <span style={{fontSize:'0.85rem',color:'#607060'}}>Se proceseaza...</span>
              : fileName ? <><span style={{fontSize:'1.1rem'}}>??</span><br/><span style={{fontSize:'0.82rem',color:'#2e7d32',fontWeight:600}}>{fileName}</span></>
              : <><span style={{fontSize:'1.2rem'}}>??</span><br/><span style={{fontSize:'0.85rem',color:'#334033',fontWeight:600}}>Click sau trage factura aici</span><br/><span style={{fontSize:'0.75rem',color:'#94a894'}}>PDF, JPG, PNG — max 10MB</span></>}
            </div>
          </label>

          {error && (
            <div style={{ marginTop:10, background:'#fef2f2', border:'1px solid #fecaca', borderRadius:8, padding:'10px 12px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={{ fontSize:'0.82rem', color:'#c62828' }}>{error}</span>
              <button onClick={()=>setError(null)} style={{ background:'none', border:'none', cursor:'pointer', color:'#c62828', fontSize:'1rem' }}>?</button>
            </div>
          )}

          <p style={{ textAlign:'center', fontSize:'0.72rem', color:'#94a894', marginTop:10 }}>?? Datele tale sunt 100% confiden?iale</p>
        </div>
      </div>
    </div>
  );
}


