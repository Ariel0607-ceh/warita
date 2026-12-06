import Link from 'next/link';
import { CATS } from './cats';
export const num = (s) => String(s).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
export const tarikh = (d) => { const x = new Date(d); return num(`${x.getDate()}/${x.getMonth() + 1}/${x.getFullYear()}`); };
export const kat = (s) => CATS.find((c) => c.slug === s) || { name: s, rumi: s };
// Jawi; jika mod Rumi hidup, Rumi dipaparkan di bawahnya. Jika Jawi kosong, guna Rumi sahaja.
export function Tx({ j, r, rumi }) {
  if (!j) return r ? <span lang="ms" className="rm only"><bdi dir="ltr">{r}</bdi></span> : null;
  return <>{j}{rumi && r ? <small className="rm" lang="ms"><bdi dir="ltr">{r}</bdi></small> : null}</>;
}
export function Img({ a }) {
  return a.image_url
    ? <img className="img" src={a.image_url} alt="" style={{ objectFit: 'cover', width: '100%' }} />
    : <div className={`img c-${a.category}`} />;
}
export function Card({ a, big, rumi }) {
  const c = kat(a.category);
  return (
    <Link href={`/berita/${a.slug}`} className={big ? 'card lead' : 'card'}>
      <Img a={a} />
      <span className="kat"><Tx j={c.name} r={c.rumi} rumi={rumi} /></span>
      {big
        ? <h2><Tx j={a.title} r={a.title_rumi} rumi={rumi} /></h2>
        : <h3><Tx j={a.title} r={a.title_rumi} rumi={rumi} /></h3>}
      {big && (a.summary || a.summary_rumi) ? <p><Tx j={a.summary} r={a.summary_rumi} rumi={rumi} /></p> : null}
      <span className="meta">{tarikh(a.published_at)}</span>
    </Link>
  );
}
