import { notFound } from 'next/navigation';
import { sql } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { isRumi } from '@/lib/lang';
import { Img, Tx, kat, tarikh } from '@/lib/ui';
export const dynamic = 'force-dynamic';
async function get(slug) {
  const [a] = await sql`select * from articles where slug=${slug}`;
  if (!a || (a.status !== 'published' && !(await isAdmin()))) return null;
  return a;
}
export async function generateMetadata({ params }) {
  const a = await get((await params).slug);
  return { title: a ? (a.title || a.title_rumi) : undefined };
}
const paras = (s) => (s || '').replace(/\r\n/g, '\n').split(/\n[ \t]*\n+/).map((x) => x.trim()).filter(Boolean);
export default async function Berita({ params }) {
  const a = await get((await params).slug);
  if (!a) notFound();
  const rumi = await isRumi();
  const c = kat(a.category);
  const jp = paras(a.body), rp = paras(a.body_rumi);
  const n = Math.max(jp.length, rp.length);
  return (
    <article className="art">
      <span className="kat"><Tx j={c.name} r={c.rumi} rumi={rumi} /></span>
      <h1><Tx j={a.title} r={a.title_rumi} rumi={rumi} /></h1>
      <span className="meta">{tarikh(a.published_at)}{a.status !== 'published' ? ' · DRAF' : ''}</span>
      {a.summary || a.summary_rumi ? (
        <div className="ringkasan">
          <strong className="rk"><Tx j="ريڠکسن" r="Ringkasan" rumi={rumi} /></strong>
          <p><Tx j={a.summary} r={a.summary_rumi} rumi={rumi} /></p>
        </div>
      ) : null}
      {a.image_url ? <Img a={a} /> : null}
      <div className="body">{Array.from({ length: n }, (_, i) => <p key={i}><Tx j={jp[i]} r={rp[i]} rumi={rumi} /></p>)}</div>
    </article>
  );
}
