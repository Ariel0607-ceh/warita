'use client';
import { useState } from 'react';
import Link from 'next/link';
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1200 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  x.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((r) => c.toBlob(r, 'image/jpeg', 0.75));
}
function ImagePicker({ initial }) {
  const [url, setUrl] = useState(initial);
  const [msg, setMsg] = useState('');
  async function pick(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setMsg('Memuat naik…');
    try {
      const blob = await shrink(f);
      const r = await fetch('/api/upload', { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: blob });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Gagal');
      setUrl(j.url); setMsg('Siap. Tekan Simpan untuk menyimpan artikel.');
    } catch (err) { setMsg('Gagal: ' + err.message); }
    e.target.value = '';
  }
  return (
    <>
      <label htmlFor="img_file">Gambar (pilihan)</label>
      {url ? <img src={url} alt="" style={{ maxWidth: 280, width: '100%', borderRadius: 6, display: 'block', marginBottom: 8 }} /> : null}
      <input id="img_file" type="file" accept="image/*" onChange={pick} />
      <input type="hidden" name="image_url" value={url} />
      <p className="hint">{msg} {url ? <button type="button" className="btn" onClick={() => setUrl('')}>Buang gambar</button> : null}</p>
    </>
  );
}
export default function EditForm({ a, action, cats, err }) {
  const [tab, setTab] = useState('jawi');
  const [conv, setConv] = useState('');
  const J = tab === 'jawi';
  async function tukar() {
    const get = (id) => document.getElementById(id);
    const pairs = [['title_rumi', 'title'], ['summary_rumi', 'summary'], ['body_rumi', 'body']];
    if (!pairs.some(([r]) => get(r).value.trim())) { setConv('Isi tab Rumi dahulu.'); return; }
    if (pairs.some(([, j]) => get(j).value.trim()) && !confirm('Ganti teks Jawi sedia ada dengan hasil tukaran?')) return;
    setConv('Menukar… (mungkin ambil masa)');
    try {
      for (const [r, j] of pairs) {
        const text = get(r).value;
        if (!text.trim()) continue;
        const res = await fetch('http://127.0.0.1:8765/convert', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
        const d = await res.json();
        if (!res.ok) throw new Error(d.error || 'Gagal');
        get(j).value = d.jawi;
      }
      setConv('Siap. Semak tab Jawi dan betulkan jika perlu.');
      setTab('jawi');
    } catch (e) {
      setConv(e instanceof TypeError ? 'Pembantu tidak dijumpai. Jalankan jawi_helper.py di komputer ini.' : 'Gagal: ' + e.message);
    }
  }
  const tabBtn = (k, label) => (
    <button type="button" role="tab" aria-selected={tab === k} className={'btn' + (tab === k ? ' main' : '')} onClick={() => setTab(k)}>{label}</button>
  );
  return (
    <form action={action}>
      <div className="bar"><h1>{a.id ? 'Sunting artikel' : 'Artikel baharu'}</h1><Link className="btn" href="/admin">Kembali</Link></div>
      {err ? <p className="err">Isi sekurang-kurangnya satu tajuk (Jawi atau Rumi).</p> : null}
      <input type="hidden" name="id" value={a.id || ''} />
      <div className="tabs" role="tablist">{tabBtn('jawi', 'Jawi')} {tabBtn('rumi', 'Rumi')}</div>
      <p><button type="button" className="btn" onClick={tukar}>Tukar Rumi → Jawi (auto)</button> <span className="hint">{conv}</span></p>
      <p className="hint"><a href="https://www.ejawimakmur.my/" target="_blank" rel="noopener noreferrer">Buka eJawiMakmur ↗</a> (salin Rumi, tampal, salin Jawi)</p>
      <p className="hint">Boleh isi satu bahasa sahaja. Jika dua-dua diisi, pembaca boleh papar Rumi di bawah Jawi. Bilangan perenggan Rumi dan Jawi hendaklah sama.</p>
      <div hidden={!J}>
        <label htmlFor="title">Tajuk (Jawi)</label>
        <input id="title" name="title" className="jw" dir="rtl" lang="ms-Arab" defaultValue={a.title} />
        <label htmlFor="summary">Ringkasan (Jawi)</label>
        <textarea id="summary" name="summary" className="jw" dir="rtl" lang="ms-Arab" rows={3} defaultValue={a.summary} />
        <label htmlFor="body">Isi berita (Jawi)</label>
        <textarea id="body" name="body" className="jw" dir="rtl" lang="ms-Arab" rows={16} defaultValue={a.body} />
      </div>
      <div hidden={J}>
        <label htmlFor="title_rumi">Tajuk (Rumi)</label>
        <input id="title_rumi" name="title_rumi" lang="ms" defaultValue={a.title_rumi} />
        <label htmlFor="summary_rumi">Ringkasan (Rumi)</label>
        <textarea id="summary_rumi" name="summary_rumi" lang="ms" rows={3} defaultValue={a.summary_rumi} />
        <label htmlFor="body_rumi">Isi berita (Rumi)</label>
        <textarea id="body_rumi" name="body_rumi" lang="ms" rows={16} defaultValue={a.body_rumi} />
      </div>
      <p className="hint">Tinggalkan satu baris kosong untuk jarak antara perenggan. Enter sekali = baris baharu dalam perenggan yang sama.</p>
      <label htmlFor="slug">Pautan (Rumi, cth: kabinet-bincang-bantuan)</label>
      <input id="slug" name="slug" defaultValue={a.slug} placeholder="dijana automatik jika kosong" />
      <ImagePicker initial={a.image_url || ''} />
      <label htmlFor="category">Kategori</label>
      <select id="category" name="category" defaultValue={a.category || 'nasional'}>
        {cats.map((c) => <option key={c.slug} value={c.slug}>{c.rumi}</option>)}
      </select>
      <label htmlFor="status">Status</label>
      <select id="status" name="status" defaultValue={a.status || 'draft'}>
        <option value="draft">Draf</option><option value="published">Terbit</option>
      </select>
      <label className="chk"><input type="checkbox" name="featured" defaultChecked={a.featured} /> Berita utama (muka depan)</label>
      <p><button className="btn main">Simpan</button></p>
    </form>
  );
}
