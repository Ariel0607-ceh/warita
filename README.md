# Warita (وريتا)

Laman berita Jawi — Next.js + Neon + Vercel.

1. Neon: cipta projek, buka SQL Editor, jalankan `schema.sql`.
2. Salin `.env.example` ke `.env.local`, isi `DATABASE_URL`, `ADMIN_PASSWORD`, `SESSION_SECRET` (`openssl rand -hex 32`).
3. `npm install && npm run dev` → laman di http://localhost:3000, admin di /admin.
4. Push ke GitHub → import di Vercel → letak 3 env var yang sama → Deploy.

Kategori diubah di `lib/cats.js`.

## Jawi / Rumi
- Admin: setiap artikel ada tab Jawi dan Rumi. Boleh isi satu atau dua-dua.
- Pembaca: butang "جاوي | Rumi" di atas. Mod Rumi memaparkan Rumi di bawah Jawi (termasuk menu dan tajuk bahagian). Pilihan disimpan dalam kuki `bhs`.
- Pangkalan data sedia ada: jalankan semula `schema.sql` di Neon untuk menambah lajur Rumi.

## Gambar
Admin muat naik gambar terus dalam penyunting artikel. Gambar dikecilkan (maks 1200px, JPEG) di pelayar, disimpan dalam jadual `images` di Neon dan disajikan di `/img/<id>`.

## Tukar Rumi -> Jawi (pilihan)
Lihat `jawi-helper/README.md`. Pembantu berjalan di komputer anda sahaja.
