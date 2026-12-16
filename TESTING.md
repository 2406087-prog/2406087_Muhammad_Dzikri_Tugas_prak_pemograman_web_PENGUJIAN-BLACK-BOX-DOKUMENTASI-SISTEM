# Laporan Black-Box Testing — Dzikri Market

**Mata Kuliah:** Praktikum Pemrograman Web (IFRWP5151)  
**Materi:** Pertemuan 11 — Pengujian Black-Box Testing & Dokumentasi Sistem  
**Aplikasi:** Dzikri Market — Dashboard Harga Pasar 4 Kebutuhan Pokok & Kalkulator Belanja  
**Tanggal Pengujian:** 17 Desember 2026

---

## 1. Informasi Pengujian

| Komponen | Keterangan |
|---|---|
| Metode | Black-Box Testing fungsional (Positive Testing & Negative Testing) |
| Teknik | Pengujian antarmuka pengguna akhir melalui browser, verifikasi data di MySQL, dan verifikasi respons API |
| Lingkungan aplikasi | Next.js 16.4.6 (App Router, production build `npm run build && npm start`) |
| Alamat aplikasi | `http://localhost:3000` |
| Basis data | MySQL 8.4.3 (Laragon), database `db_dzikri_market` |
| Browser penguji | Google Chrome headless (viewport desktop 1440×1000 dan ponsel 390×844) |
| Perangkat uji | Chrome DevTools Protocol (otomasi isi formulir, klik tombol, baca DOM) + CLI `mysql` untuk verifikasi tabel `User` |
| Akun demo | `m.dzikri` / `dzikri23` |

**Cakupan fitur yang diuji:**

1. Tampilan halaman login dengan latar foto asli Marc Márquez (Grand Prix Spanyol 2026, Wikimedia Commons).
2. Registrasi akun (validasi positif dan negatif, enkripsi bcrypt, penyimpanan MySQL).
3. Login (akun valid, password salah, username tidak terdaftar, cookie HTTP-only).
4. Proteksi rute dengan `src/proxy.ts` (akses `/dashboard` tanpa login, pengalihan pengguna yang sudah login).
5. Dashboard: 4 komoditas (beras, minyak goreng, endog, terigu), integrasi harga dengan API, pembaruan otomatis tiap 40 detik.
6. Kalkulator harga 4 barang: subtotal per barang, total belanja, tombol cepat ¼ dan ½ sesuai harga pasar, tombol tambah/kurang, Reset.
7. Navigasi: login → dashboard, logout → login, perlindungan ulang halaman dashboard.
8. Responsivitas antarmuka di layar ponsel.
9. Penanganan kegagalan koneksi database MySQL.

---

## 2. Tabel Laporan Pengujian Black-Box

| ID | Fitur Diuji | Skenario & Data Uji | Hasil Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|---|
| TC-01 | Tampilan Halaman Login | Membuka `http://localhost:3000/login` di browser. | Halaman login tampil dengan latar foto asli Marc Márquez, form Username & Password, tombol "Masuk ke Dashboard", dan tautan "Daftar Akun Baru". | Halaman `/login` tampil. Form username, password, dan tautan daftar ditemukan. Latar memuat `images/marc-marquez.jpg` (foto Marc Márquez di GP Spanyol 2026, Wikimedia Commons, CC BY-SA 4.0; kredit tampil di bawah halaman). Judul tab: "Dzikri Market - Harga Pasar Sembako & Kalkulator Belanja". | PASS |
| TC-02 | Registrasi Akun Valid | Buka `/register`, isi Nama Lengkap "Budi Santoso", Username `budi23098`, Password `rahasia123`, klik "Daftar Sekarang". | Akun tersimpan di tabel `User` MySQL dengan password ter-hash bcrypt, lalu pengguna dialihkan ke `/login`. | Pengguna dialihkan ke `/login`. Query MySQL: `budi23098`, hash berawalan `$2b$`, role `Pembeli`. | PASS |
| TC-03 | Validasi Input Kosong (Client-Side) | Membuka `/login`, langsung menekan tombol "Masuk ke Dashboard" tanpa mengisi username dan password. | Browser menolak pengiriman form dan menandai kedua kolom wajib sebagai tidak valid; tidak ada sesi yang dibuat. | Tetap di `/login`, `input:invalid` berjumlah 2, tidak ada pesan error server, tidak ada redirect. | PASS |
| TC-04 | Registrasi Password Lemah | Buka `/register`, isi Nama "User Pendek", Username `pendek23098`, Password `123` (kurang dari 6 karakter), klik daftar. | Sistem menolak dan menampilkan pesan "Password minimal 6 karakter!"; data tidak masuk database. | Pesan merah "Password minimal 6 karakter!" tampil. Tetap di `/register`. Jumlah baris `pendek23098` di database = 0. | PASS |
| TC-05 | Registrasi Username Duplikat | Buka `/register`, isi Nama "Duplikat Dzikri", Username `m.dzikri` (sudah terdaftar), Password `rahasia123`, klik daftar. | Sistem menolak dan menampilkan pesan bahwa username sudah terdaftar. | Pesan merah "Username sudah terdaftar! Silakan gunakan username lain." tampil. | PASS |
| TC-06 | Validasi Server Field Kosong | Buka `/register`, isi Nama, Username, dan Password hanya dengan spasi (`"   "`), klik daftar. | Validasi server menolak data kosong setelah trim dan menampilkan pesan peringatan. | Pesan merah "Nama, username, dan password wajib diisi!" tampil. | PASS |
| TC-07 | Login Password Salah | Buka `/login`, isi Username `m.dzikri` dan Password `salahbanget`, klik masuk. | Akses ditolak, sesi tidak dibuat, dan muncul pesan "Password yang Anda masukkan salah!". | Pesan merah "Password yang Anda masukkan salah!" tampil. Tetap di `/login`; cookie `dzikri_market_session` tidak dibuat. | PASS |
| TC-08 | Login Username Tidak Terdaftar | Buka `/login`, isi Username `tidak.ada` dan Password `apapun123`, klik masuk. | Akses ditolak dan muncul pesan bahwa username tidak ditemukan. | Pesan merah "Username tidak ditemukan dalam sistem!" tampil. | PASS |
| TC-09 | Login Akun Valid | Buka `/login`, isi Username `m.dzikri` dan Password `dzikri23`, klik "Masuk ke Dashboard". | Login berhasil, cookie sesi HTTP-only dibuat, pengguna dialihkan ke `/dashboard`, dan nama pengguna tampil. | Dialihkan ke `/dashboard`; nama tampil "M. Dzikri". Cookie `dzikri_market_session` terpasang dengan `HttpOnly=true`, `SameSite=Lax`, dan tidak dapat dibaca lewat `document.cookie`. | PASS |
| TC-10 | Proteksi Halaman Tanpa Login | Mengakses URL `http://localhost:3000/dashboard` secara langsung tanpa cookie sesi. | `src/proxy.ts` mencegat permintaan dan mengalihkan pengguna ke `/login`. | Respons `307 Temporary Redirect` dengan `Location: /login`; browser berakhir di `/login`. | PASS |
| TC-11 | Pengalihan Pengguna yang Sudah Login | Saat sudah login, membuka `/login` lalu `/register`. | Pengguna diarahkan otomatis ke `/dashboard`. | `/login` → `/dashboard`; `/register` → `/dashboard` (redirect 307 dari proxy). | PASS |
| TC-12 | Integrasi Harga Dashboard | Membuka `/dashboard`, membandingkan harga 4 kartu komoditas dengan respons `GET /api/prices`. | Dashboard menampilkan Beras Premium, Minyak Goreng, Telur Ayam (Endog), dan Tepung Terigu; harga di layar sama dengan API dan berada dalam kisaran pasar. | DOM: beras Rp 16.000, minyak Rp 18.300, endog Rp 31.100, terigu Rp 11.600. API: `beras:16000, minyak:18300, endog:31100, terigu:11600`. Semua harga berada di antara batas min–maks masing-masing komoditas. | PASS |
| TC-13 | Kalkulator Harga 4 Barang | Isi jumlah: beras 2 kg, minyak 1 liter, endog 0,5 kg, terigu 3 kg. | Subtotal tiap barang = jumlah × harga satuan; total belanja = jumlah seluruh subtotal; total barang = 6,5 item; ringkasan menampilkan 4 baris. | Subtotal: beras Rp 32.000, minyak Rp 18.300, endog Rp 15.550, terigu Rp 34.800. Total belanja Rp 100.650 (sama dengan hasil hitung manual). Total barang 6,5 item; ringkasan 4 baris. | PASS |
| TC-14 | Tombol Tambah/Kurang & Reset Kalkulator | Klik tombol "+" terigu (dari 3), lalu "−", lalu klik "Reset". | Nilai berubah 3 → 4 → 3; Reset mengosongkan seluruh jumlah dan total menjadi Rp 0. | Plus: nilai menjadi 4. Minus: nilai kembali 3. Reset: total Rp 0, "0 item", seluruh input kosong, pesan "Belum ada barang…" tampil. | PASS |
| TC-15 | Pembaruan Harga Otomatis 40 Detik | Menunggu pergantian jendela harga (countdown mencapai 0), lalu membandingkan harga sebelum dan sesudah. | Harga 4 komoditas berubah sesuai jadwal 40 detik, countdown berjalan, dan tampilan sinkron dengan `/api/prices`. | Step `44936266 → 44936267`. Harga berubah 4/4 di API dan 4/4 di DOM (beras Rp 16.600 → Rp 15.900; minyak Rp 17.900 → Rp 17.100; endog Rp 29.400 → Rp 29.000; terigu Rp 11.800 → Rp 13.000). Countdown berjalan (00:36 → 00:37 setelah reset). | PASS |
| TC-16 | Responsivitas Antarmuka Ponsel | Atur viewport ke 390×844 (mode ponsel), muat ulang `/dashboard`. | Tampilan menyesuaikan layar ponsel, 4 kartu harga dan 4 input kalkulator tetap tampil, tidak ada scroll horizontal. | `scrollWidth = 390`, `clientWidth = 390`, 4 kartu harga, 4 input kalkulator. Tangkapan layar: `docs/screenshots/dashboard-mobile.png`. | PASS |
| TC-17 | Logout | Saat login di `/dashboard`, klik tombol "Keluar", lalu akses `/dashboard` lagi. | Sesi dihapus, pengguna dialihkan ke `/login`, dan `/dashboard` kembali terproteksi. | Dialihkan ke `/login`; cookie `dzikri_market_session` tidak tersisa; akses ulang `/dashboard` diarahkan ke `/login`. | PASS |
| TC-18 | Kegagalan Koneksi Database | Hentikan layanan MySQL Laragon (`mysqladmin shutdown`), lalu di `/login` isi `m.dzikri` / `dzikri23` dan klik masuk. Setelah itu aktifkan MySQL kembali dan coba login lagi. | Aplikasi tidak crash, form tetap tampil, dan muncul pesan error koneksi yang informatif. Setelah MySQL aktif kembali, login berjalan normal. | Pesan merah "Gagal terhubung ke database. Periksa pengaturan DATABASE_URL." tampil di `/login`; form dan halaman tetap hidup. Setelah MySQL dijalankan kembali, login berhasil dan dialihkan ke `/dashboard`. | PASS |
| TC-19 | Tombol Cepat ¼ dan ½ kg di Kalkulator | Login di `/dashboard`, saat harga beras Rp 16.300 (tertera `¼ kg = Rp 4.075 · ½ kg = Rp 8.150`), klik **+ ¼ kg** beras lalu **+ ½ kg** beras, lalu klik **Reset**. | Jumlah beras menjadi 0,25 kg dengan subtotal Rp 4.075; setelah ditambah ½ menjadi 0,75 kg dengan subtotal Rp 12.225; total barang 0,75 item; ringkasan menampilkan `Beras 0,75 kg × Rp 16.300`; Reset mengembalikan jumlah kosong dan total Rp 0. Nilai mengikuti harga pasar terkini. | Jumlah `0.25`, subtotal `Rp 4.075`; setelah klik ½: jumlah `0.75`, subtotal `Rp 12.225`, ringkasan `Beras 0,75 kg × Rp 16.300 Rp 12.225`, total `0,75 item`, total belanja `Rp 12.225`. Reset: input kosong, total `Rp 0`. Tangkapan layar: `docs/screenshots/dashboard-calculator.png`. | PASS |

---

## 3. Ringkasan Hasil

| Keterangan | Jumlah |
|---|---|
| Total skenario pengujian | 19 |
| Lulus (PASS) | 19 |
| Gagal (FAIL) | 0 |
| Persentase kelulusan | 100% |

Semua skenario **positif** (TC-01, TC-02, TC-09, TC-11, TC-12, TC-13, TC-14, TC-15, TC-16, TC-17, TC-19) dan skenario **negatif** (TC-03, TC-04, TC-05, TC-06, TC-07, TC-08, TC-10, TC-18) berstatus **PASS**.

---

## 4. Catatan Temuan dan Perbaikan selama Pengujian

1. **Proteksi rute tidak aktif pada percobaan pertama (FAIL pada TC-11).**  
   Ketika `proxy.ts` diletakkan di direktori akar proyek, Next.js 16.4 tidak mendaftarkannya sebagai Proxy karena halaman `app` berada di dalam folder `src/`. Akibatnya, pengguna yang sudah login masih bisa membuka `/login` dan `/register`.  
   **Perbaikan:** berkas dipindahkan ke `src/proxy.ts` (sejajar dengan `src/app`), lalu build ulang. Build output menampilkan `ƒ Proxy (Middleware)` dan seluruh pengujian dijalankan ulang dengan hasil **18/18 PASS**.
2. **Validasi ganda (client dan server).** Form tetap memakai atribut HTML `required`, sedangkan validasi server (trim, panjang password, format username, duplikasi) diuji dengan data yang lolos validasi browser (spasi dan password pendek). Keduanya bekerja sesuai harapan.
3. **Pembaruan latar login dan tombol ¼/½ kg.** Latar login/daftar diganti dari ilustrasi anime menjadi foto asli Marc Márquez (`public/images/marc-marquez.jpg`), dan kalkulator mendapat tombol cepat **+ ¼** dan **+ ½** satuan. Setelah perubahan, TC-01 dan TC-19 diuji ulang di browser (Chrome headless, 1440×900) dan keduanya **PASS**; tangkapan layar `login.png`, `register.png`, `dashboard-calculator.png` diperbarui.

---

## 5. Cara Mengulang Pengujian

1. Aktifkan MySQL Laragon (Start All).
2. Siapkan basis data: `npm run db:push` lalu `npm run db:seed`.
3. Jalankan aplikasi dalam mode produksi: `npm run build` lalu `npm start` (atau `npm run dev` untuk pengembangan).
4. Buka `http://localhost:3000` dan ikuti skenario pada tabel di atas.
5. Untuk TC-18, hentikan MySQL melalui Laragon (Stop) atau `mysqladmin -u root shutdown`, uji login, lalu nyalakan kembali MySQL.

Tangkapan layar bukti pengujian tersimpan di folder [`docs/screenshots`](docs/screenshots).
