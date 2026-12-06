import { sql } from '@/lib/db';
export async function GET(_req, { params }) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return new Response('Not found', { status: 404 });
  const [r] = await sql`select mime, encode(data, 'base64') as b64 from images where id=${id}`;
  if (!r) return new Response('Not found', { status: 404 });
  return new Response(Buffer.from(r.b64, 'base64'), {
    headers: { 'content-type': r.mime, 'cache-control': 'public, max-age=31536000, immutable' },
  });
}
