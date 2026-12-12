# TaskNest

Aplikasi pengelola tugas dengan akun pengguna. Setiap orang punya daftar tugasnya sendiri.

🔗 **Demo:** https://tasknest-gilt.vercel.app/

## Fitur

- Daftar, masuk, dan keluar dengan akun
- Setiap pengguna hanya melihat dan mengubah tugasnya sendiri
- Tambah, centang, ubah, dan hapus tugas. Tugas yang baru dihapus bisa **diurungkan** selama 5 detik
- **Catatan** pada setiap tugas, dan halaman detail yang menampilkan status, prioritas, tenggat, kategori, dan catatan. Dari halaman detail, tugas bisa langsung **ditandai selesai**
- **Kategori** buatan sendiri, berlaku per pengguna:
  - dipilih lewat kolom yang bisa dicari (*combobox*) dan bisa dipakai dengan keyboard
  - nama baru bisa diketik langsung di form tugas, dan baru dibuat saat tugas disimpan
  - tampil sebagai label di daftar dan detail, serta bisa dipakai untuk menyaring daftar
  - bisa diubah nama atau dihapus di halaman kelola kategori (tugas di dalamnya tidak ikut terhapus)
- **Prioritas terlihat sekilas** lewat garis warna di tepi kartu tugas, dan dipilih di form lewat tiga tombol yang bisa dipakai dengan keyboard
- **Tenggat waktu** dengan kalender pilih tanggal, dan penanda merah untuk tugas yang terlambat
- **Ringkasan** jumlah tugas hari ini, terlambat, dan selesai
- **Pencarian** judul dan filter status (semua, belum selesai, selesai) selalu terlihat. Filter lanjutan (kategori, prioritas, dan pengurutan) dilipat di balik satu tombol yang menampilkan jumlah filter aktif, dengan tombol reset
- Perubahan terasa langsung (*optimistic update*) dan dikembalikan bila gagal
- Pemberitahuan singkat (*toast*) saat tugas atau kategori disimpan, diubah, dihapus, atau gagal diproses
- Percobaan login yang gagal berulang dibatasi sementara
- Tampilan rapi di layar HP, dengan form tambah dan ubah di halaman sendiri
- Hapus semua tugas yang selesai sekaligus, dengan konfirmasi
- **Mode gelap** lewat tombol di header. Pilihan diingat di browser, dan ikut pengaturan sistem bila belum pernah memilih
- Tampilan dengan identitas sendiri: palet netral hangat, aksen indigo yang senada dengan logo, dan huruf Plus Jakarta Sans (dipasang dari server sendiri, bukan dari Google Fonts)
- **Bisa dipasang sebagai aplikasi (PWA)** di laptop dan HP, dengan ikon sendiri dan tampilan tanpa bilah alamat. Kerangka halaman tetap terbuka saat tidak ada internet, sedangkan data tugas tetap butuh koneksi
- **Pratinjau tautan** (Open Graph) berupa gambar dan deskripsi saat alamat dibagikan lewat WhatsApp atau media sosial
- Halaman dimuat per bagian (*code-splitting*), sehingga file utama turun dari 551 kB ke 441 kB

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
- Server memeriksa pemilik setiap tugas dan setiap kategori. Pengguna lain mendapat `404` untuk tugas yang bukan miliknya, dan kategori milik orang lain ditolak saat dipasang pada tugas.
- Menghapus kategori dan mengosongkan kategori pada tugas-tugasnya dilakukan dalam satu transaksi, sehingga tidak ada keadaan setengah jadi.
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

## Mengubah struktur database

Tabel baru dan kolom baru ditulis di dua tempat: `initDb` di `server/src/db.ts` (untuk database yang baru dibuat) dan `server/src/migrate.ts` (untuk database yang sudah berisi data). Urutan yang aman:

1. Jalankan `npm run migrate` di database **pengembangan** dan coba fiturnya.
2. Jalankan perintah SQL yang sama di database **produksi** lewat konsol SQL dashboard Turso.
3. Baru setelah itu kode di-push. Jika kode lebih dulu online, server membaca kolom yang belum ada dan seluruh daftar tugas gagal dimuat.

Isi `migrate.ts` cukup perintah yang belum pernah dijalankan, karena `ALTER TABLE ... ADD COLUMN` yang diulang menghasilkan error "duplicate column".

## Deploy

Proyek ini dipasang di Vercel dari satu repository. `vercel.json` mengatur cara build dan membagi alamat: `/api/*` ke Express, alamat lain ke React. Database dibuat di Turso, dan `DATABASE_URL` serta `DATABASE_TOKEN` diisi lewat *Environment Variables* di Vercel. Situs online memakai database produksi yang nilainya disimpan di Vercel; file `.env` di laptop tidak ikut diunggah.

Server Vercel berjalan di Linux, yang membedakan huruf besar dan kecil pada nama file, sedangkan macOS tidak. Karena itu nama folder dan file di kode harus persis sama dengan yang tercatat di git (ganti nama dengan `git mv`).

## Yang saya pelajari

- **Session dibanding JWT:** session disimpan di server sehingga bisa dicabut kapan saja, misalnya saat logout.
- **Keamanan dasar:** hash password, cookie `httpOnly`, pembatasan percobaan login, dan pemeriksaan pemilik data di server, bukan hanya di tampilan.
- **Lokasi memengaruhi kecepatan:** API sempat terasa lambat karena berjalan di Amerika sementara database di Singapura. Memindahkan API ke wilayah yang sama membuatnya jauh lebih cepat.
- **Memisahkan aplikasi dari cara menjalankannya** (`app.ts` dan `index.ts`), sehingga kode yang sama bisa dipakai di laptop dan di Vercel.
- **Data turunan:** angka ringkasan, hasil pencarian, dan urutan dihitung dari satu daftar tugas, bukan disimpan terpisah, sehingga selalu sinkron.
- **Memisahkan data pengembangan dan produksi:** dua database dengan pengaturan masing-masing, supaya percobaan di laptop tidak menyentuh data pengguna sebenarnya.
- **Relasi dua tabel:** tugas menyimpan nomor kategori, bukan namanya, sehingga nama cukup diubah di satu tempat. Server juga memeriksa bahwa kategori yang dikirim benar-benar milik pengguna itu.
- **Satu form untuk dua keperluan:** komponen form yang sama dipakai untuk tambah dan ubah lewat props, dan satu halaman melayani dua alamat.
- **Mengubah database yang sudah berisi data:** migrasi dijalankan di database pengembangan dulu, lalu di produksi sebelum kode online.
- **Komponen yang bisa dipakai umum:** combobox dibuat sekali (pencarian, keyboard, dan atribut aksesibilitas) lalu dipakai lewat props tanpa tahu apa itu "kategori".
- **Bentuk data di form berbeda dari yang disimpan:** nama kategori baru hanya ada di form dan dibuat saat tugas disimpan, sehingga schema form dipisah dari schema yang dikirim ke server.
- **Perbedaan huruf besar dan kecil pada nama file:** build di Linux menolak impor yang cocok di macOS, jadi nama folder harus konsisten dengan yang dicatat git.
- **Menunda aksi yang belum bisa dibatalkan:** penghapusan tugas baru dikirim ke server setelah 5 detik, sehingga "urungkan" cukup membatalkan timer. Tugas yang masih menunggu ikut dihapus saat pengguna pindah halaman.
- **React Context:** sistem toast dibuat sendiri (Provider, hook, dan tampilan terpisah) sehingga pesan bisa dipanggil dari halaman mana pun tanpa mengoper props.
- **Mode gelap dengan Tailwind:** varian `dark:` diaktifkan lewat class di `<html>`, dan sebuah skrip kecil di `index.html` memasang class itu sebelum React dimuat supaya layar tidak berkedip putih. Kontrol bawaan browser ikut gelap lewat `color-scheme`, dan bagian yang tidak bisa diatur lewat Tailwind (kalender, dropdown) memakai CSS biasa.
- **Identitas visual lewat satu file:** semua komponen memakai warna bawaan Tailwind, jadi cukup menimpa `gray-*` dan `blue-*` di `@theme` pada `index.css` untuk mengganti seluruh tampilan, tanpa menyentuh komponen.
- **Komponen pembungkus:** halaman masuk dan daftar berbagi kerangka yang sama lewat `children` (`AuthLayout`), sehingga perubahan tampilan cukup dilakukan di satu tempat.
- **Aksesibilitas bukan hanya tampilan:** pilihan prioritas di form berupa kotak radio yang disembunyikan secara visual (`sr-only`) sehingga tetap bisa dipakai dengan keyboard dan pembaca layar. Informasi yang hanya berupa warna diberi teks cadangan.
- **PWA:** manifest dan service worker (`vite-plugin-pwa`) membuat situs bisa dipasang. Permintaan ke `/api` sengaja dikecualikan dari cache, supaya data tugas tidak pernah basi. PWA hanya aktif pada hasil build, bukan di server pengembangan, dan tidak ditawarkan di mode Incognito.
- **Audit Lighthouse:** kontras warna, tautan yang hanya berbeda lewat warna, landmark `<main>`, ukuran target sentuh, meta description, dan `robots.txt` diperbaiki dari temuan audit. Rewrite Vercel sempat membuat `robots.txt` mengembalikan HTML, jadi perlu dikecualikan.
- **Kecepatan muat:** font dipasang sendiri agar tidak menunda render, dan halaman dipecah dengan `React.lazy` dan `Suspense`, sehingga pengunjung hanya mengunduh kode halaman yang dibuka.
- **Pratinjau tautan:** Open Graph butuh alamat gambar yang lengkap (`https://...`), dan WhatsApp menyimpan hasilnya di cache, jadi gambar harus sudah online sebelum tautan dibagikan.

## Rencana berikutnya

- Ganti password dan hapus akun
- Subtugas pada setiap tugas