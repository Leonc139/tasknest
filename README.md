# Aplikasi Task

Aplikasi daftar tugas full-stack untuk belajar React dan Express.

## Fitur

- Lihat daftar tugas dan filter berdasarkan prioritas
- Tambah, centang, edit, dan hapus tugas
- Perubahan terasa langsung (optimistic update) dengan rollback saat gagal
- Halaman detail tugas dan halaman 404

## Teknologi

**Frontend:** React 19, TypeScript, TanStack Query, Zustand, React Hook Form, Zod, React Router, Tailwind CSS

**Server:** Express, SQLite (`node:sqlite`), Zod

## Struktur Folder

- `frontend/react-ts` - aplikasi React
- `server` - API Express dengan database SQLite

## Cara Menjalankan

### 1. Server

Dari folder `server`:

```bash
npm install
npm run dev
```

Server berjalan di http://localhost:3002. Database `data.db` dibuat otomatis.

### 2. Frontend

Dari folder `frontend/react-ts`, salin file contoh environment:

```bash
cp .env.example .env
```

Lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat yang tampil di terminal.