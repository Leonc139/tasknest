# TaskNest

Aplikasi pengelola tugas dengan akun pengguna. Setiap orang punya daftar tugasnya sendiri.

🔗 **Demo:** https://tasknest-gilt.vercel.app/

## Fitur

- Daftar, masuk, dan keluar dengan akun
- Setiap pengguna hanya melihat dan mengubah tugasnya sendiri
- Tambah, centang, ubah, dan hapus tugas
- Filter berdasarkan prioritas (rendah, sedang, tinggi)
- Perubahan terasa langsung (*optimistic update*) dan dikembalikan bila gagal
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

**2. Frontend** (dari folder `frontend/react-ts`):

```bash
cp .env.example .env
npm install
npm run dev
```

Buka alamat yang tampil di terminal.

## Deploy

Proyek ini dipasang di Vercel dari satu repository. `vercel.json` mengatur cara build dan membagi alamat: `/api/*` ke Express, alamat lain ke React. Database dibuat di Turso, dan `DATABASE_URL` serta `DATABASE_TOKEN` diisi lewat *Environment Variables* di Vercel.

## Yang saya pelajari

- **Session dibanding JWT:** session disimpan di server sehingga bisa dicabut kapan saja, misalnya saat logout.
- **Keamanan dasar:** hash password, cookie `httpOnly`, dan pemeriksaan pemilik data di server, bukan hanya di tampilan.
- **Lokasi memengaruhi kecepatan:** API sempat terasa lambat karena berjalan di Amerika sementara database di Singapura. Memindahkan API ke wilayah yang sama membuatnya jauh lebih cepat.
- **Memisahkan aplikasi dari cara menjalankannya** (`app.ts` dan `index.ts`), sehingga kode yang sama bisa dipakai di laptop dan di Vercel.

## Rencana berikutnya

- Tenggat waktu dan penanda tugas yang terlambat
- Pembatasan percobaan login berulang