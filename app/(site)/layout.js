import Link from 'next/link';
import { CATS } from '@/lib/cats';
import { Tx, num } from '@/lib/ui';
import { UI } from '@/lib/t';
import { isRumi } from '@/lib/lang';
import ThemeToggle from '../ThemeToggle';
import LangToggle from '../LangToggle';
const HARI = ['احد', 'اثنين', 'ثلاث', 'رابو', 'خميس', 'جمعة', 'سبتو'];
const HARI_R = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
const BULAN = ['جانواري', 'فيبرواري', 'مچ', 'اڤريل', 'مي', 'جون', 'جولاي', 'اوݢوس', 'سيڤتيمبر', 'اوکتوبر', 'نوۏيمبر', 'ديسيمبر'];
const BULAN_R = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
export default async function SiteLayout({ children }) {
  const d = new Date();
  const rumi = await isRumi();
  return (
    <>
      <div className="wrap top">
        <span>
          {HARI[d.getDay()]}، {num(d.getDate())} {BULAN[d.getMonth()]} {num(d.getFullYear())}
          {rumi ? <small className="rm" lang="ms"><bdi dir="ltr">{HARI_R[d.getDay()]}, {d.getDate()} {BULAN_R[d.getMonth()]} {d.getFullYear()}</bdi></small> : null}
        </span>
        <div><LangToggle rumi={rumi} /><ThemeToggle /></div>
      </div>
      <header className="mast">
        <Link href="/"><Tx j="واريتا" r="Warita" rumi={rumi} /></Link>
        <p><Tx j="تينتا ڤوساک، بريتا سماس" r="Tinta pusaka, berita semasa" rumi={rumi} /></p>
      </header>
      <nav><ul>
        <li><Link href="/"><Tx j={UI.semua[0]} r={UI.semua[1]} rumi={rumi} /></Link></li>
        {CATS.map((c) => <li key={c.slug}><Link href={`/kategori/${c.slug}`}><Tx j={c.name} r={c.rumi} rumi={rumi} /></Link></li>)}
      </ul></nav>
      <main className="wrap">{children}</main>
      <footer><div className="wrap"><span>
        <Link href="/admin" className="sym" aria-label="Admin">©</Link> {num(d.getFullYear())} واريتا
        {rumi ? <small className="rm" lang="ms"><bdi dir="ltr">© {d.getFullYear()} Warita</bdi></small> : null}
      </span>
      <span><Tx j="دسلڠݢاراکن اوليه حارس نوفل" r="Diselenggarakan oleh Haris Naufal" rumi={rumi} /></span></div></footer>
    </>
  );
}
