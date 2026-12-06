import { cookies } from 'next/headers';
// true = papar Rumi di bawah Jawi
export async function isRumi() { return (await cookies()).get('bhs')?.value === 'rumi'; }
