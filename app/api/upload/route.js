import { sql } from '@/lib/db';
import { isAdmin } from '@/lib/auth';
export async function POST(req) {
  if (!(await isAdmin())) return Response.json({ error: 'Tidak dibenarkan' }, { status: 401 });
  const mime = req.headers.get('content-type') || '';
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) return Response.json({ error: 'Format tidak disokong' }, { status: 415 });
  const buf = Buffer.from(await req.arrayBuffer());
  if (!buf.length || buf.length > 3_000_000) return Response.json({ error: 'Saiz tidak sesuai (maks 3MB)' }, { status: 413 });
  const [r] = await sql`insert into images (mime, data) values (${mime}, decode(${buf.toString('base64')}, 'base64')) returning id`;
  return Response.json({ url: `/img/${r.id}` });
}
