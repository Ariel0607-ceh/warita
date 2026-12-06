import { notFound } from 'next/navigation';
import { sql } from '@/lib/db';
import { CATS } from '@/lib/cats';
import { UI } from '@/lib/t';
import { isRumi } from '@/lib/lang';
import { Card, Tx } from '@/lib/ui';
export const dynamic = 'force-dynamic';
export default async function Kategori({ params }) {
  const { slug } = await params;
  const c = CATS.find((x) => x.slug === slug);
  if (!c) notFound();
  const rumi = await isRumi();
  const items = await sql`select id,title,title_rumi,slug,summary,summary_rumi,image_url,category,published_at from articles where status='published' and category=${slug} order by published_at desc limit 60`;
  return (
    <section className="sec">
      <div className="hd"><h4><Tx j={c.name} r={c.rumi} rumi={rumi} /></h4></div>
      {items.length
        ? <div className="cards">{items.map((a) => <Card key={a.id} a={a} rumi={rumi} />)}</div>
        : <p className="empty"><Tx j={UI.kosong[0]} r={UI.kosong[1]} rumi={rumi} /></p>}
    </section>
  );
}
