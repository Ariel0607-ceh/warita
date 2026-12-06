import crypto from 'crypto';
import { cookies } from 'next/headers';
const sign = (v) => crypto.createHmac('sha256', process.env.SESSION_SECRET).update(v).digest('hex');
export async function login(pw) {
  if (!pw || pw !== process.env.ADMIN_PASSWORD) return false;
  const exp = String(Date.now() + 7 * 864e5);
  (await cookies()).set('warita', `${exp}.${sign(exp)}`, {
    httpOnly: true, sameSite: 'lax', path: '/', maxAge: 604800,
    secure: process.env.NODE_ENV === 'production',
  });
  return true;
}
export async function logout() { (await cookies()).delete('warita'); }
export async function isAdmin() {
  const v = (await cookies()).get('warita')?.value;
  if (!v) return false;
  const [exp, h] = v.split('.');
  const good = sign(exp);
  return Number(exp) > Date.now() && !!h && h.length === good.length &&
    crypto.timingSafeEqual(Buffer.from(h), Buffer.from(good));
}
