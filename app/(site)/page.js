import Link from 'next/link';
import { sql } from '@/lib/db';
import { CATS } from '@/lib/cats';
import { UI } from '@/lib/t';
import { isRumi } from '@/lib/lang';
import { Card, Tx, tarikh } from '@/lib/ui';
export const dynamic = 'force-dynamic';
export default async function Home() {
  const rumi = await isRumi();
  const all = await sql`select id,title,title_rumi,slug,summary,summary_rumi,image_url,category,published_at,featured from articles where status='published' order by published_at desc limit 40`;
  if (!all.length) return <p className="empty"><Tx j={UI.kosong[0]} r={UI.kosong[1]} rumi={rumi} /></p>;
  const lead = all.find((a) => a.featured) || all[0];
  const rest = all.filter((a) => a.id !== lead.id);
  const sections = CATS.map((c) => ({ c, items: rest.filter((a) => a.category === c.slug).slice(0, 3) })).filter((s) => s.items.length);
  return (
    <>
      <div className="grid">
        <section>
          <Card a={lead} big rumi={rumi} />
          <div className="two">{rest.slice(0, 2).map((a) => <Card key={a.id} a={a} rumi={rumi} />)}</div>
        </section>
        <aside>
          <h4><Tx j={UI.terkini[0]} r={UI.terkini[1]} rumi={rumi} /></h4>
          <ul>{rest.slice(2, 9).map((a) => (
            <li key={a.id}><Link href={`/berita/${a.slug}`}><Tx j={a.title} r={a.title_rumi} rumi={rumi} /></Link><span className="meta">{tarikh(a.published_at)}</span></li>
          ))}</ul>
        </aside>
      </div>
      {sections.map(({ c, items }) => (
        <section className="sec" key={c.slug}>
          <div className="hd"><h4><Tx j={c.name} r={c.rumi} rumi={rumi} /></h4><Link href={`/kategori/${c.slug}`}><Tx j={UI.lihat[0]} r={UI.lihat[1]} rumi={rumi} /></Link></div>
          <div className="cards">{items.map((a) => <Card key={a.id} a={a} rumi={rumi} />)}</div>
        </section>
      ))}
    </>
  );
}
