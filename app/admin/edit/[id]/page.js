import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
import { CATS } from '@/lib/cats';
import { saveArticle } from '../../actions';
import EditForm from '../../EditForm';
export const dynamic = 'force-dynamic';
export default async function Edit({ params, searchParams }) {
  if (!(await isAdmin())) redirect('/admin/login');
  const { id } = await params;
  const sp = await searchParams;
  const a = id === 'baru' ? {} : (await sql`select * from articles where id=${id}`)[0] || {};
  return <EditForm a={a} action={saveArticle} cats={CATS} err={!!sp?.kosong} />;
}
