'use client';
import { useRouter } from 'next/navigation';
export default function LangToggle({ rumi }) {
  const router = useRouter();
  const set = (v) => { document.cookie = `bhs=${v};path=/;max-age=31536000;samesite=lax`; router.refresh(); };
  return (
    <span className="seg" role="group" aria-label="Bahasa">
      <button type="button" aria-pressed={!rumi} onClick={() => set('jawi')}>جاوي</button>
      <button type="button" aria-pressed={rumi} onClick={() => set('rumi')}>Rumi</button>
    </span>
  );
}
