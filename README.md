# Dzikri Market — Harga Pasar Sembako & Kalkulator Belanja

Aplikasi web full-stack modern bertema pasar Indonesia untuk memantau **harga pokok 4 kebutuhan dapur** — **beras, minyak goreng, endog (telur ayam), dan tepung terigu** — yang diperbarui otomatis setiap **40 detik**, lengkap dengan **kalkulator belanja** untuk menghitung subtotal tiap barang dan total keseluruhan. Dibangun menggunakan **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Prisma ORM**, dan **MySQL (Laragon)** sebagai luaran Praktikum Pemrograman Web (IFRWP5151) — Modul 11.

## 1. Fitur Utama Aplikasi

- **Halaman Login & Registrasi dengan latar foto asli Marc Márquez.** Foto pembalap MotoGP Marc Márquez di Grand Prix Spanyol 2026 diambil dari Wikimedia Commons (lisensi CC BY-SA 4.0).
- **Registrasi akun pengguna** dengan validasi lengkap: field wajib, panjang password minimal 6 karakter, format username, dan username unik.
- **Autentikasi aman:** password di-hash dengan **bcrypt**, sesi disimpan pada **cookie HTTP-only** (`SameSite=Lax`), dan logout menghapus sesi.
- **Proteksi rute (`src/proxy.ts`):** halaman `/dashboard` hanya untuk pengguna yang sudah login. Pengguna yang sudah login otomatis dialihkan dari `/login` dan `/register` ke `/dashboard`.
- **Dashboard harga pasar 4 sembako:**
  - Beras Premium (per kg, kisaran Rp 14.200 – Rp 16.800)
  - Minyak Goreng (per liter, kisaran Rp 16.500 – Rp 19.500)
  - Telur Ayam / Endog (per kg, kisaran Rp 27.000 – Rp 33.000)
  - Tepung Terigu (per kg, kisaran Rp 11.000 – Rp 14.000)
- **Harga naik-turun otomatis setiap 40 detik** mengikuti simulasi pasar, dilengkapi indikator naik/turun, persentase perubahan, harga sebelumnya, progress bar kisaran pasar, dan hitung mundur pembaruan berikutnya.
- **Integrasi data harga ke dashboard melalui API** `GET /api/prices` (harga deterministik per jendela 40 detik sehingga server, API, dan dashboard selalu sinkron).
- **Kalkulator harga 4 barang:** masukkan jumlah (kg/liter, bisa desimal 0,25), lihat subtotal tiap barang, total barang, dan **total belanja**; tersedia tombol cepat **+ ¼** dan **+ ½** yang menghitung 1/4 atau 1/2 satuan sesuai harga pasar terkini, tombol `+`, `−`, dan **Reset**. Total otomatis menyesuaikan saat harga pasar berubah.
- **Desain responsif** berbasis Tailwind CSS untuk desktop dan ponsel.
- **Penanganan kegagalan database:** aplikasi tidak crash dan menampilkan pesan informatif bila MySQL tidak aktif.

## 2. Tech Stack

| Kategori | Teknologi |
|---|---|
| Framework | Next.js 16.4.6 (App Router, Turbopack), React 19.3, TypeScript 5 |
| Styling | Tailwind CSS v4.3 (`@tailwindcss/turbopack`) |
| Basis data | MySQL 8.4 (Laragon) |
| ORM | Prisma 6.19 |
| Autentikasi | bcryptjs (hash password), cookie HTTP-only via `next/headers` |
| Proteksi rute | Proxy Next.js 16 (`src/proxy.ts`) |
| API | Route Handler Next.js (`src/app/api/prices/route.ts`) |
| Deployment | Vercel |
| Pengujian | Black-Box Testing manual/otomasi browser (lihat [`TESTING.md`](TESTING.md)) |

## 3. Informasi Tugas

- **Mata Kuliah:** Praktikum Pemrograman Web (IFRWP5151)
- **Kelas:** IFRWP5151-C
- **Materi:** Pertemuan 11 — Pengujian Black-Box Testing & Dokumentasi Sistem
- **Tema aplikasi:** Dzikri Market (4 kebutuhan pokok: beras, minyak, endog, terigu)

## 4. Struktur Proyek

```text
.
├── database/
│   └── dzikri_market.sql        # Skema MySQL + akun demo (impor opsional)
├── docs/
│   └── screenshots/             # Bukti tangkapan layar pengujian & manual
├── prisma/
│   ├── schema.prisma            # Skema Prisma (model User)
│   └── seed.mjs                 # Seed akun demo m.dzikri
├── public/
│   └── images/marc-marquez.jpg  # Foto Marc Márquez latar login (CC BY-SA 4.0)
├── src/
│   ├── actions/auth.ts          # Server Actions: register, login, logout
│   ├── app/
│   │   ├── api/prices/route.ts  # API harga pasar 40 detik
│   │   ├── dashboard/page.tsx   # Halaman dashboard terproteksi
│   │   ├── login/page.tsx       # Halaman login
│   │   ├── register/page.tsx    # Halaman registrasi
│   │   ├── layout.tsx           # Metadata & layout akar
│   │   ├── globals.css          # Tailwind CSS & animasi
│   │   └── page.tsx             # Redirect "/" ke /login atau /dashboard
│   ├── components/
│   │   ├── AuthLayout.tsx       # Layout latar foto Marc Márquez untuk login/daftar
│   │   ├── LoginForm.tsx        # Form login
│   │   ├── RegisterForm.tsx     # Form registrasi
│   │   └── MarketDashboard.tsx  # Dashboard harga + kalkulator
│   ├── lib/
│   │   ├── format.ts            # Format Rupiah, persen, waktu WIB
│   │   ├── market.ts            # Mesin simulasi harga pasar 40 detik
│   │   ├── prisma.ts            # Singleton Prisma Client
│   │   └── session.ts           # Baca/tulis cookie sesi
│   └── proxy.ts                 # Proteksi rute /dashboard, /login, /register
├── .env.example                 # Contoh variabel lingkungan
├── TESTING.md                   # Laporan Black-Box Testing (19 test case)
├── USER_MANUAL.md               # Panduan pengguna & batasan sistem
└── README.md
```

## 5. Skema Basis Data MySQL (Laragon)

Database: `db_dzikri_market`  
Tabel: `User`

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | INT AUTO_INCREMENT | Primary key |
| `name` | VARCHAR(191) | Nama lengkap pengguna |
| `username` | VARCHAR(191) UNIQUE | Username untuk login |
| `password` | VARCHAR(191) | Hash bcrypt password |
| `role` | VARCHAR(191) DEFAULT `Pembeli` | Label hak akses (`Admin` / `Pembeli`) |
| `createdAt` | DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3) | Waktu pendaftaran |

### Panduan Impor Skema

Pilih **salah satu** cara berikut:

**Opsi A — Prisma (disarankan, dipakai saat pengembangan):**

```bash
npm run db:push     # membuat database + tabel dari prisma/schema.prisma
npm run db:seed     # membuat akun demo m.dzikri / dzikri23
```

**Opsi B — Impor berkas SQL (HeidiSQL / phpMyAdmin / terminal Laragon):**

```bash
mysql -u root < database/dzikri_market.sql
```

Berkas `database/dzikri_market.sql` sudah membuat database `db_dzikri_market`, tabel `User`, dan akun demo `m.dzikri`.

> Struktur tabel juga dapat dilihat/diedit lewat HeidiSQL (Laragon) pada database `db_dzikri_market`.

## 6. Konfigurasi Variabel Lingkungan

Salin `.env.example` menjadi `.env`, lalu sesuaikan:

```env
DATABASE_URL="mysql://root@localhost:3306/db_dzikri_market"
APP_NAME="Dzikri Market"
```

| Variabel | Wajib | Keterangan |
|---|---|---|
| `DATABASE_URL` | Ya | Connection string MySQL Laragon. Format: `mysql://USER:PASSWORD@HOST:PORT/NAMA_DATABASE`. Untuk Laragon bawaan biasanya `root` tanpa password. |
| `APP_NAME` | Tidak | Nama aplikasi (opsional). |

## 7. Panduan Instalasi Lokal (Langkah demi Langkah)

### Prasyarat

- **Node.js 20+** dan npm (disarankan Node 22/24)
- **Laragon** dengan **MySQL 8.x** (bawaan Laragon 6)
- **Git** (opsional, untuk clone repositori)
- Browser modern (Chrome/Edge/Firefox)

### Langkah Instalasi

1. **Ambil kode proyek**

   ```bash
   git clone <URL-REPOSITORI-GITHUB-ANDA> dzikri-market
   cd dzikri-market
   ```

   (Atau ekstrak folder proyek ini.)

2. **Install dependensi**

   ```bash
   npm install
   ```

   Proses ini juga menjalankan `prisma generate` otomatis.

3. **Buat file `.env`**

   ```bash
   cp .env.example .env
   ```

   Pastikan isinya:

   ```env
   DATABASE_URL="mysql://root@localhost:3306/db_dzikri_market"
   APP_NAME="Dzikri Market"
   ```

4. **Aktifkan MySQL Laragon**

   - Buka aplikasi **Laragon** → klik **Start All** (pastikan MySQL berjalan di port **3306**).
   - Alternatif cepat dari terminal (jika MySQL belum aktif):

     ```bash
     "C:/laragon/bin/mysql/mysql-8.4.3-winx64/bin/mysqld.exe" --defaults-file="C:/laragon/bin/mysql/mysql-8.4.3-winx64/my.ini"
     ```

   - Cek koneksi: `mysql -u root -e "SELECT 1;"` harus menampilkan hasil `1`.

5. **Siapkan database dan akun demo**

   ```bash
   npm run db:push
   npm run db:seed
   ```

   Atau impor `database/dzikri_market.sql` lewat HeidiSQL/phpMyAdmin (lihat Bagian 5).

6. **Jalankan aplikasi**

   ```bash
   npm run dev
   ```

   Buka [http://localhost:3000](http://localhost:3000) di browser. Untuk mode produksi:

   ```bash
   npm run build
   npm start
   ```

7. **Login dan gunakan aplikasi**

   - Halaman awal `http://localhost:3000` otomatis mengarah ke `/login`.
   - **Akun demo:** username `m.dzikri` · password `dzikri23`
   - Atau klik **Daftar Akun Baru** di `/register`, isi Nama Lengkap, Username, dan Password (min. 6 karakter), lalu login.
   - Setelah login, Anda masuk ke `/dashboard` berisi 4 harga sembako, hitung mundur pembaruan 40 detik, dan kalkulator belanja.

### Masalah Umum

| Gejala | Penyebab | Solusi |
|---|---|---|
| "Gagal terhubung ke database. Periksa pengaturan DATABASE_URL." | MySQL Laragon belum berjalan, atau database belum dibuat | Jalankan **Start All** di Laragon; cek `.env`; jalankan `npm run db:push` lalu `npm run db:seed` |
| Login gagal "Username tidak ditemukan" | Akun belum di-seed | Jalankan `npm run db:seed` (atau daftar akun baru di `/register`) |
| Login gagal "Password yang Anda masukkan salah!" | Password salah | Gunakan password demo `dzikri23` (bukan `dzikri123`) |
| Harga tidak berubah? | Harga berganti setiap jendela 40 detik | Tunggu hingga hitung mundur mencapai `00:00`; harga lalu disinkronkan dari `/api/prices` |

## 8. Live Deployment Vercel

> **Tautan Live Deployment:** `https://<ISI-URL-VERCEL-ANDA>.vercel.app` *(ganti placeholder ini dengan URL deployment Vercel setelah proses deploy selesai)*

**Catatan deploy ke Vercel:**

1. Import repositori GitHub ini ke Vercel → framework terdeteksi otomatis **Next.js**.
2. Tambahkan Environment Variable di Vercel:
   - `DATABASE_URL` → connection string MySQL yang dapat diakses dari internet (misalnya MySQL hosting seperti Aiven/PlanetScale/TiDB/railway, karena MySQL Laragon lokal tidak dapat dijangkau Vercel).
3. Build Command sudah tersedia di `package.json`: `prisma generate && next build`.
4. Klik **Deploy**, lalu salin URL produksi (`*.vercel.app`) ke placeholder di atas.

**Tautan repositori GitHub:** `https://github.com/<USERNAME-GITHUB-ANDA>/<NAMA-REPOSITORI>` *(sesuaikan)*

## 9. Dokumentasi Lain

- [`TESTING.md`](TESTING.md) — Laporan Black-Box Testing (19 skenario: positif & negatif) beserta hasil aktual.
- [`USER_MANUAL.md`](USER_MANUAL.md) — Panduan pengguna langkah demi langkah beserta tangkapan layar dan batasan sistem.
- [`database/dzikri_market.sql`](database/dzikri_market.sql) — Skema SQL impor manual.

## 10. Catatan Foto Latar

Foto latar halaman login/daftar (`public/images/marc-marquez.jpg`) adalah foto asli pembalap MotoGP **Marc Márquez** di pit lane Grand Prix Spanyol 2026, karya **Denkmit (Simon Patterson)** dari [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Marc_Marquez_at_the_2026_Spanish_Grand_Prix_(cropped).jpg), berlisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Kredit tercantum di bagian bawah halaman login dan daftar.
