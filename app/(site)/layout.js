import Link from 'next/link';
import { CATS } from '@/lib/cats';
import { Tx, num } from '@/lib/ui';
import { UI } from '@/lib/t';
import { isRumi } from '@/lib/lang';
import ThemeToggle from '../ThemeToggle';
import LangToggle from '../LangToggle';
const HARI = ['احد', 'اسنين', 'ثلاثاء', 'رابو', 'خميس', 'جمعة', 'سبتو'];
const HARI_R = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
const BULAN = ['جانواري', 'فيبواري', 'مرت', 'ابريل', 'مي', 'جون', 'جولاي', 'اوݢوس', 'سيڤتيمبر', 'اوكتوبر', 'نوۏيمبر', 'ديسيمبر'];
const BULAN_R = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
export default async function SiteLayout({ children }) {
  const d = new Date();
  const rumi = await isRumi();
  return (
    <>
      <div className="wrap top">
        <span>
          {HARI[d.getDay()]}، {num(d.getDate())} {BULAN[d.getMonth()]} {num(d.getFullYear())}
          {rumi ? <small className="rm" dir="ltr" lang="ms">{HARI_R[d.getDay()]}, {d.getDate()} {BULAN_R[d.getMonth()]} {d.getFullYear()}</small> : null}
        </span>
        <div><LangToggle rumi={rumi} /><ThemeToggle /></div>
      </div>
      <header className="mast"><Link href="/">وريتا</Link><p>Warita · berita dalam tulisan Jawi</p></header>
      <nav><ul>
        <li><Link href="/"><Tx j={UI.semua[0]} r={UI.semua[1]} rumi={rumi} /></Link></li>
        {CATS.map((c) => <li key={c.slug}><Link href={`/kategori/${c.slug}`}><Tx j={c.name} r={c.rumi} rumi={rumi} /></Link></li>)}
      </ul></nav>
      <main className="wrap">{children}</main>
      <footer><div className="wrap"><span>© {num(d.getFullYear())} وريتا</span><span>Warita</span></div></footer>
    </>
  );
}
