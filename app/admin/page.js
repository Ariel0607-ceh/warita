import Link from 'next/link';
import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { kat } from '@/lib/ui';
import { deleteArticle, logoutAction } from './actions';
import DeleteBtn from './DeleteBtn';
export const dynamic = 'force-dynamic';
export default async function Admin() {
  if (!(await isAdmin())) redirect('/admin/login');
  const rows = await sql`select id,title,title_rumi,slug,category,status,featured,published_at from articles order by published_at desc limit 200`;
  return (
    <>
      <div className="bar">
        <h1>Artikel ({rows.length})</h1>
        <div>
          <Link className="btn main" href="/admin/edit/baru">+ Artikel baharu</Link>{' '}
          <Link className="btn" href="/">Lihat laman</Link>{' '}
          <form action={logoutAction}><button className="btn">Log keluar</button></form>
        </div>
      </div>
      <div className="tbl"><table>
        <thead><tr><th>Tajuk</th><th>Kategori</th><th>Bahasa</th><th>Status</th><th></th></tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.id}>
            <td className="t" dir="auto">{r.title || r.title_rumi}{r.featured ? ' ★' : ''}</td>
            <td>{kat(r.category).rumi}</td>
            <td>{r.title ? 'J ' : ''}{r.title_rumi ? 'R' : ''}</td>
            <td>{r.status === 'published' ? 'Terbit' : 'Draf'}</td>
            <td style={{ whiteSpace: 'nowrap' }}>
              <Link className="btn" href={`/berita/${r.slug}`}>Papar</Link>{' '}
              <Link className="btn" href={`/admin/edit/${r.id}`}>Sunting</Link>{' '}
              <DeleteBtn action={deleteArticle} id={r.id} />
            </td>
          </tr>
        ))}</tbody>
      </table></div>
      {!rows.length ? <p>Belum ada artikel.</p> : null}
    </>
  );
}
