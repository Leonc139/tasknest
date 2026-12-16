# TaskNest

Aplikasi pengelola tugas dengan akun pengguna. Setiap orang punya daftar tugasnya sendiri.

🔗 **Demo:** https://tasknest-gilt.vercel.app/

## Fitur

**Tugas**
- Tambah, centang, ubah, dan hapus tugas. Tugas yang baru dihapus bisa **diurungkan** selama 5 detik
- **Subtugas** (langkah) pada setiap tugas: tambah, centang, dan hapus dari halaman detail, dengan **cincin progres** di kartu
- **Catatan**, **prioritas**, dan **tenggat waktu** dengan kalender pilih tanggal
- Kartu tugas yang ringkas: prioritas dengan bendera berwarna, kategori, dan tenggat yang mudah dibaca ("Hari ini", "Besok", "Terlambat 2 hari")
- **Ringkasan** jumlah tugas hari ini, terlambat, dan selesai
- **Pencarian**, filter status, serta filter lanjutan (kategori, prioritas, pengurutan) dengan tombol reset
- Hapus semua tugas yang selesai sekaligus, dengan konfirmasi

**Kategori**
- Buatan sendiri, berlaku per pengguna, dipilih lewat *combobox* yang bisa dicari dan dipakai dengan keyboard
- Nama baru bisa diketik langsung di form tugas, dan baru dibuat saat tugas disimpan
- Bisa diubah nama atau dihapus (tugas di dalamnya tidak ikut terhapus)

**Akun**
- Daftar, masuk, dan keluar
- **Ganti password**, yang sekaligus mengeluarkan sesi di perangkat lain
- **Hapus akun** beserta seluruh datanya, dengan konfirmasi password
- Percobaan login yang gagal berulang dibatasi sementara

**Tampilan dan pengalaman**
- Perubahan terasa langsung (*optimistic update*) dan dikembalikan bila gagal
- Pemberitahuan singkat (*toast*) saat data disimpan, dihapus, atau gagal diproses
- Rapi di layar HP maupun laptop, dengan **mode gelap** yang diingat browser
- Identitas visual sendiri: palet netral hangat, aksen indigo, dan huruf Plus Jakarta Sans yang dipasang dari server sendiri
- **Bisa dipasang sebagai aplikasi (PWA)**. Kerangka halaman tetap terbuka tanpa internet, sedangkan data tugas butuh koneksi
- **Pratinjau tautan** (Open Graph) saat alamat dibagikan lewat WhatsApp atau media sosial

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
- Server memeriksa pemilik setiap tugas, subtugas, dan kategori. Data milik pengguna lain tidak bisa dibaca maupun diubah.
- Penghapusan berantai (tugas dan subtugasnya, kategori, akun) dijalankan dalam satu transaksi, sehingga tidak ada keadaan setengah jadi.
- Percobaan login yang gagal dicatat di database, sehingga pembatasannya tetap berlaku di lingkungan serverless.
- Frontend dan API berada di satu alamat, sehingga cookie login terkirim otomatis.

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

Untuk menguji dengan Turso, buat database **terpisah** untuk pengembangan dan isi `DATABASE_URL` serta `DATABASE_TOKEN` di `server/.env`. Jangan memakai database situs online.

**2. Frontend** (dari folder `frontend/react-ts`):

```bash
cp .env.example .env
npm install
npm run dev
```

Buka alamat yang tampil di terminal.

## Mengubah struktur database

Tabel baru ditulis di `initDb` (`server/src/db.ts`). Kolom baru pada tabel yang sudah ada juga ditulis di `server/src/migrate.ts`. Urutan yang aman:

1. Terapkan di database **pengembangan** dan coba fiturnya.
2. Jalankan perintah SQL yang sama di database **produksi** lewat konsol SQL Turso.
3. Baru setelah itu kode di-push, supaya server yang online tidak membaca tabel atau kolom yang belum ada.

## Deploy

Dipasang di Vercel dari satu repository. `vercel.json` mengatur cara build dan membagi alamat: `/api/*` ke Express, alamat lain ke React. `DATABASE_URL` dan `DATABASE_TOKEN` diisi lewat *Environment Variables* di Vercel; file `.env` tidak ikut diunggah.

Server Vercel berjalan di Linux yang membedakan huruf besar dan kecil pada nama file, sedangkan macOS tidak. Karena itu nama file harus persis sama dengan yang tercatat di git (ganti nama dengan `git mv`).

## Yang saya pelajari

**Data dan state**
- **TanStack Query:** optimistic update dengan rollback, serta memilih cache mana yang harus disegarkan. Mengubah subtugas juga menyegarkan daftar tugas, karena progres di kartu bergantung padanya.
- **Data turunan:** ringkasan, hasil pencarian, dan urutan dihitung dari satu daftar, bukan disimpan terpisah.
- **Menunda aksi:** hapus tugas baru dikirim setelah 5 detik, sehingga "urungkan" cukup membatalkan timer.
- **Schema Zod:** bentuk data di form dipisah dari bentuk yang dikirim ke server.

**Komponen dan tampilan**
- **Komponen umum:** combobox, modal, dan cincin progres (SVG) dipakai lewat props tanpa tahu konteks datanya.
- **React Context:** sistem toast dibuat sendiri sehingga bisa dipanggil dari halaman mana pun.
- **Tema lewat satu file:** menimpa warna di `@theme` mengubah seluruh tampilan tanpa menyentuh komponen.
- **Aksesibilitas:** kontrol bisa dipakai dengan keyboard, dan informasi berupa ikon atau warna punya teks untuk pembaca layar.

**Server dan keamanan**
- **Session dibanding JWT:** session bisa dicabut kapan saja, dipakai saat logout dan ganti password.
- **Pemeriksaan di server:** kepemilikan data tidak hanya diperiksa di tampilan.
- **Relasi data:** satu tugas punya banyak subtugas, dan progresnya dihitung dengan subquery dalam satu permintaan.
- **Dev dan produksi terpisah:** percobaan di laptop tidak menyentuh data pengguna sebenarnya.

**Performa dan rilis**
- **Lokasi server:** API terasa lambat saat berada jauh dari database. Memindahkannya ke wilayah yang sama membuatnya jauh lebih cepat.
- **Kecepatan muat:** halaman dipecah dengan `React.lazy` dan `Suspense`, dan font dipasang sendiri.
- **PWA:** permintaan ke `/api` dikecualikan dari cache supaya data tidak basi.
- **Audit Lighthouse:** kontras warna, landmark, ukuran target sentuh, meta description, dan `robots.txt` diperbaiki dari temuan audit.