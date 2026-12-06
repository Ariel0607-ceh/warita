'use server';
import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { isAdmin, login, logout } from '@/lib/auth';
async function guard() { if (!(await isAdmin())) redirect('/admin/login'); }
export async function loginAction(fd) {
  redirect((await login(String(fd.get('pw') || ''))) ? '/admin' : '/admin/login?salah=1');
}
export async function logoutAction() { await logout(); redirect('/admin/login'); }
export async function saveArticle(fd) {
  await guard();
  const f = (k) => String(fd.get(k) || '').trim();
  const raw = (k) => String(fd.get(k) || '');
  const id = f('id');
  if (!f('title') && !f('title_rumi')) redirect(`/admin/edit/${id || 'baru'}?kosong=1`);
  const status = f('status') === 'published' ? 'published' : 'draft';
  const slug = (f('slug') || f('title_rumi') || 'berita-' + Date.now()).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'berita-' + Date.now();
  const featured = fd.get('featured') === 'on';
  if (id) {
    await sql`update articles set title=${f('title')}, title_rumi=${f('title_rumi')}, slug=${slug}, summary=${f('summary')}, summary_rumi=${f('summary_rumi')},
      body=${raw('body')}, body_rumi=${raw('body_rumi')}, image_url=${f('image_url')}, category=${f('category')}, featured=${featured},
      published_at = case when ${status}::text='published' and status<>'published' then now() else published_at end, status=${status} where id=${id}`;
  } else {
    await sql`insert into articles (title,title_rumi,slug,summary,summary_rumi,body,body_rumi,image_url,category,status,featured)
      values (${f('title')},${f('title_rumi')},${slug},${f('summary')},${f('summary_rumi')},${raw('body')},${raw('body_rumi')},${f('image_url')},${f('category')},${status},${featured})`;
  }
  redirect('/admin');
}
export async function deleteArticle(fd) {
  await guard();
  await sql`delete from articles where id=${String(fd.get('id'))}`;
  redirect('/admin');
}
