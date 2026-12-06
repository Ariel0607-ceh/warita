'use client';
import { useEffect } from 'react';
export default function ThemeToggle() {
  useEffect(() => { try { const v = localStorage.getItem('tema'); if (v) document.documentElement.setAttribute('data-theme', v); } catch (e) {} }, []);
  const flip = () => {
    const r = document.documentElement;
    const n = getComputedStyle(r).colorScheme === 'dark' ? 'light' : 'dark';
    r.setAttribute('data-theme', n);
    try { localStorage.setItem('tema', n); } catch (e) {}
  };
  return <button type="button" onClick={flip} aria-label="Tukar tema">تيما</button>;
}
