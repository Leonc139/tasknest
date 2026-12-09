# TaskNest

Aplikasi pengelola tugas dengan akun pengguna. Setiap orang punya daftar tugasnya sendiri.

🔗 **Demo:** https://tasknest-gilt.vercel.app/

## Fitur

- Daftar, masuk, dan keluar dengan akun
- Setiap pengguna hanya melihat dan mengubah tugasnya sendiri
- Tambah, centang, ubah, dan hapus tugas (hapus meminta konfirmasi dulu)
- **Tenggat waktu** dengan kalender pilih tanggal, dan penanda merah untuk tugas yang terlambat
- **Ringkasan** jumlah tugas hari ini, terlambat, dan selesai
- **Pencarian** judul, filter prioritas, dan pengurutan (terbaru, tenggat terdekat, prioritas)
- Perubahan terasa langsung (*optimistic update*) dan dikembalikan bila gagal
- Percobaan login yang gagal berulang dibatasi sementara
- Tampilan rapi di layar HP

## Teknologi

| Bagian | Yang dipakai |
|---|---|
| Frontend | React 19, TypeScript, TanStack Query, Zustand, React Hook Form, Zod, React Router, Tailwind CSS |
| Backend | Express 5, Zod |
| Database | SQLite lewat libSQL ([Turso](https://turso.tech)) |
| Deploy | Vercel |

## Arsitektur

```
Browser → Vercel (React + API Express) → Turso (database)
```

- Login memakai **session** yang disimpan di database. Browser hanya memegang kode acak di cookie `httpOnly`, bukan data pengguna.
- Password disimpan sebagai **hash** (scrypt dengan salt acak), tidak pernah sebagai teks asli.
- Server memeriksa pemilik setiap tugas. Pengguna lain mendapat `404` untuk tugas yang bukan miliknya.
- Percobaan login yang gagal dicatat di database, sehingga pembatasannya tetap berlaku di lingkungan serverless.
- Frontend dan API berada di satu alamat, sehingga cookie login terkirim otomatis tanpa pengaturan CORS khusus.

## Struktur folder

```
api/                  pintu masuk API untuk Vercel
frontend/react-ts/    aplikasi React
server/               API Express
vercel.json           pengaturan deploy
```

## Menjalankan di laptop

Butuh Node.js 22 atau lebih baru.

**1. Server** (dari folder `server`):

```bash
cp .env.example .env
npm install
npm run dev
```

Server berjalan di http://localhost:3002. Dengan pengaturan contoh, database disimpan di file lokal `data.db` dan tabelnya dibuat otomatis.

Untuk menguji dengan database Turso, buat database **terpisah** untuk pengembangan (misalnya `tasknest-dev`) dan isi `DATABASE_URL` serta `DATABASE_TOKEN` di `server/.env`. Jangan memakai database yang sama dengan situs online, supaya data asli tidak ikut berubah saat mencoba fitur.

**2. Frontend** (dari folder `frontend/react-ts`):

```bash
cp .env.example .env
npm install
npm run dev
```

Buka alamat yang tampil di terminal.

## Deploy

Proyek ini dipasang di Vercel dari satu repository. `vercel.json` mengatur cara build dan membagi alamat: `/api/*` ke Express, alamat lain ke React. Database dibuat di Turso, dan `DATABASE_URL` serta `DATABASE_TOKEN` diisi lewat *Environment Variables* di Vercel. Situs online memakai database produksi yang nilainya disimpan di Vercel; file `.env` di laptop tidak ikut diunggah.

## Yang saya pelajari

- **Session dibanding JWT:** session disimpan di server sehingga bisa dicabut kapan saja, misalnya saat logout.
- **Keamanan dasar:** hash password, cookie `httpOnly`, pembatasan percobaan login, dan pemeriksaan pemilik data di server, bukan hanya di tampilan.
- **Lokasi memengaruhi kecepatan:** API sempat terasa lambat karena berjalan di Amerika sementara database di Singapura. Memindahkan API ke wilayah yang sama membuatnya jauh lebih cepat.
- **Memisahkan aplikasi dari cara menjalankannya** (`app.ts` dan `index.ts`), sehingga kode yang sama bisa dipakai di laptop dan di Vercel.
- **Data turunan:** angka ringkasan, hasil pencarian, dan urutan dihitung dari satu daftar tugas, bukan disimpan terpisah, sehingga selalu sinkron.
- **Memisahkan data pengembangan dan produksi:** dua database dengan pengaturan masing-masing, supaya percobaan di laptop tidak menyentuh data pengguna sebenarnya.

## Rencana berikutnya

- Tes otomatis untuk fungsi tenggat dan pengurutan
- Kategori atau proyek untuk mengelompokkan tugas
- Screenshot tampilan aplikasi