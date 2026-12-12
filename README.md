# ZasainAja.id Customer App

Frontend mobile-first untuk pelanggan ZasainAja.id. Teknologi sama dengan Partner App: Vue 3 Composition API (`<script setup>`), JavaScript, Vite, Vue Router, Tailwind CSS 3, Axios, dan Lucide Vue. Tidak menggunakan TypeScript, Ionic, atau framework backend.

## Menjalankan

Kebutuhan: Node.js 20+ dan npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Buka alamat Vite yang ditampilkan di terminal. Secara default aplikasi berjalan dalam **Demo Mode** dengan data contoh.

## Build untuk Android WebView

```bash
npm run build
```

Salin seluruh isi folder `dist/` ke assets/source web Android WebView. Vite memakai `base: './'` sehingga asset menggunakan path relatif.

## Konfigurasi API

Edit `.env`:

```env
VITE_DEMO_MODE=false
VITE_API_BASE_URL=https://domain-api-anda/api/v1
```

Header autentikasi menggunakan `Authorization: Bearer <token>`. Token demo disimpan di `localStorage`; untuk produksi Android, pertimbangkan secure storage melalui Android bridge. Jangan menyimpan secret di frontend.

Semua pemetaan endpoint/payload terpusat di `src/services/api.js`.

## Fitur

| Kode | Fitur | Implementasi |
|---|---|---|
| C-01 | Pendaftaran | Nama, alamat, nomor WA, password |
| C-02 | Login | Nomor HP dan password |
| C-03 | Beranda | Agregasi pekerjaan aktif/selesai, kategori, akses profil/riwayat/ulasan |
| C-04 | Cari Jasa | Mitra berdasarkan kategori, rating, jarak, harga |
| C-05 | Portofolio Mitra | Galeri portofolio dan tombol chat |
| C-06 | Chat List | Daftar percakapan |
| C-07 | Chat Conversation | Pesan teks dan lampiran gambar |
| C-08 | Manajemen Pekerjaan | Daftar dan filter pekerjaan |
| C-09 | Detail Pekerjaan | Informasi pekerjaan, chat, selesai, batalkan |
| C-10 | Selesai Pekerjaan | Ulasan, rating, foto hasil pekerjaan |
| C-11 | Batalkan Pekerjaan | Alasan pembatalan |

## Kontrak endpoint yang dipakai

Semua endpoint relatif terhadap `VITE_API_BASE_URL`:

- `POST /register`
- `POST /login`
- `GET /me`
- `GET /categories`
- `GET /customer/dashboard`
- `GET /partners?service_id={service_id}`
- `GET /partners/{mitra_id}/portfolios?service_id={service_id}`
- `GET /conversations`
- `GET /conversations/{id}`
- `POST /conversations/{id}` (JSON atau multipart: `message`, `image`)
- `GET /tasks`
- `GET /tasks/{id}`
- `PATCH /tasks/{id}/confirmation` (multipart: `review`, `rating`, `image`)
- `PATCH /tasks/{id}/cancel` (JSON: `reason`)
- `GET /reviews`
- `GET /customer/profile`
- `PUT /customer/profile`
- `POST /logout`

## Catatan integrasi dengan backend staging yang sudah dibuat

Backend staging saat ini sudah menyediakan login, daftar kategori, percakapan, daftar/detail pekerjaan, ulasan, serta endpoint accept/reject penawaran untuk customer. Namun ada kontrak yang belum tersedia/berbeda dan perlu ditambahkan atau disepakati sebelum mematikan Demo Mode:

1. `POST /register`: registrasi customer (DDL `users.email` wajib dan unik, sedangkan form customer tidak meminta email. Backend perlu menentukan email internal/opsional atau menyesuaikan skema dan validasi).
2. `GET /customer/dashboard` dan `GET /partners`, termasuk filter lokasi/layanan dan jarak.
3. `GET /partners/{id}/portfolios?service_id=...`.
4. Endpoint konfirmasi `PATCH /tasks/{id}/confirmation` yang menerima review, rating, dan foto pekerjaan. DDL `reviews` memiliki `rating`, `comment`, dan `task_id`, tetapi belum memiliki kolom foto pekerjaan.
5. Endpoint pembatalan customer `PATCH /tasks/{id}/cancel` yang menerima alasan. DDL `tasks`/`task_status_histories` perlu ditinjau untuk penyimpanan alasan pembatalan.
6. Endpoint profil customer `GET/PUT /customer/profile`.
7. Chat list customer harus mengembalikan nama mitra dan pesan terakhir dengan bentuk data yang digunakan halaman.

Jangan gunakan Demo Mode sebagai bukti integrasi backend. Cocokkan bentuk response API di `src/services/api.js` setelah kontrak backend final.

## Catatan keamanan

Backend tetap wajib memvalidasi role customer, kepemilikan conversation/task, status transisi pekerjaan, batas ukuran dan MIME file, serta otorisasi setiap resource. Validasi UI tidak menggantikan validasi server.
