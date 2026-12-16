# Panduan Pengguna (User Manual) — Dzikri Market

Dokumen ini menjelaskan cara mengoperasikan aplikasi **Dzikri Market** langkah demi langkah, mulai dari membuka halaman login hingga menghitung total belanja 4 kebutuhan pokok.

---

## 1. Ringkasan Aplikasi

Dzikri Market adalah aplikasi web untuk memantau harga pasar **beras, minyak goreng, endog (telur ayam), dan tepung terigu**. Harga diperbarui otomatis setiap **40 detik** dan pengguna dapat menghitung total belanja melalui kalkulator yang tersedia di dashboard.

---

## 2. Halaman Login

![Tampilan halaman login](docs/screenshots/login.png)

1. Buka alamat aplikasi, misalnya `http://localhost:3000` atau URL Vercel. Halaman awal otomatis membuka `/login`.
2. Latar halaman menampilkan foto asli pembalap MotoGP Marc Márquez (Grand Prix Spanyol 2026, sumber Wikimedia Commons, CC BY-SA 4.0).
3. Isi kolom **Username** dan **Password**.
4. Klik tombol **Masuk ke Dashboard**.
5. Jika username/password salah, akan muncul pesan merah di atas form (misalnya "Password yang Anda masukkan salah!").

**Akun demo bawaan:**

- Username: `m.dzikri`
- Password: `dzikri23`

> Catatan: jika muncul pesan **"Gagal terhubung ke database. Periksa pengaturan DATABASE_URL."**, pastikan layanan MySQL Laragon sudah berjalan (Laragon → **Start All**). Lihat bagian [Pemecahan Masalah](#6-pemecahan-masalah).

---

## 3. Registrasi Akun Baru

![Tampilan halaman registrasi](docs/screenshots/register.png)

1. Dari halaman login, klik tautan **Daftar Akun Baru** (atau buka `/register`).
2. Isi form:
   - **Nama Lengkap** — contoh: `Muhammad Dzikri`
   - **Username** — minimal 3 karakter, hanya huruf, angka, titik, dan garis bawah (contoh: `dzikri.baru`)
   - **Password** — minimal 6 karakter
3. Klik **Daftar Sekarang**.
4. Jika berhasil, akun tersimpan di database MySQL dan Anda dialihkan ke halaman **Login**.
5. Jika terjadi kesalahan, pesan peringatan merah akan tampil:
   - "Nama, username, dan password wajib diisi!"
   - "Username minimal 3 karakter!" / "Username hanya boleh berisi huruf, angka, titik, dan garis bawah!"
   - "Password minimal 6 karakter!"
   - "Username sudah terdaftar! Silakan gunakan username lain."
6. Login menggunakan akun yang baru dibuat.

---

## 4. Dashboard Harga Pasar & Kalkulator

![Dashboard utama Dzikri Market](docs/screenshots/dashboard.png)

Setelah login berhasil, Anda masuk ke halaman `/dashboard`. Isi halaman:

### a. Bagian Atas (Header)

- Logo dan nama **Dzikri Market**.
- Nama pengguna, username, dan role (misalnya `M. Dzikri · @m.dzikri · Admin`).
- Tombol **Keluar** untuk logout.

### b. Kartu Sambutan & Hitung Mundur

- Sapaan "Selamat datang, {nama}!".
- Kotak **Pembaruan harga berikutnya** berisi hitung mundur `mm:ss` menuju perubahan harga berikutnya.
- Progress bar bergerak menuju `00:00`. Saat mencapai nol, harga otomatis diambil ulang dari `/api/prices` dan hitung mundur mulai lagi dari `00:40`.
- Keterangan **Diperbarui:** menunjukkan waktu pembaruan harga terakhir (WIB).

### c. Harga Pasar Sembako Saat Ini (4 Kartu)

Setiap kartu menampilkan:

- Nama komoditas: **Beras Premium**, **Minyak Goreng**, **Telur Ayam (Endog)**, **Tepung Terigu**.
- Harga per satuan dalam Rupiah (per kg atau per liter).
- Badge perubahan: **▲ Naik**, **▼ Turun**, atau **● Tetap** beserta selisih Rupiah dan persentase dari pembaruan sebelumnya.
- Harga sebelumnya ("sebelumnya Rp ...").
- Progress bar posisi harga dalam **kisaran pasar** (harga minimum–maksimum).
- Warna badge: merah muda = harga naik, hijau = harga turun, abu-abu = stabil.

### d. Kalkulator Harga Sembako

![Kalkulator harga dengan contoh perhitungan](docs/screenshots/dashboard-calculator.png)

1. Pada tiap baris barang, masukkan **jumlah** (kg/liter) dengan salah satu cara:
   - Ketik langsung di kolom angka (boleh desimal, misalnya `0.25` atau `0.5`), atau
   - Klik tombol cepat **+ ¼ kg** untuk menambah 1/4 satuan, atau **+ ½ kg** untuk menambah 1/2 satuan (untuk minyak goreng tombolnya **+ ¼ liter** dan **+ ½ liter**). Harga 1/4 dan 1/2 satuan selalu mengikuti harga pasar terkini dan tampil di bawah harga satuan, misalnya `¼ kg = Rp 4.075 · ½ kg = Rp 8.150`, atau
   - Klik tombol **+** untuk menambah 1, atau **−** untuk mengurangi 1.
2. **Subtotal** tiap barang langsung dihitung: `jumlah × harga per satuan`.
3. Panel **Ringkasan Belanja** di sebelah kanan menampilkan:
   - Rincian tiap barang yang jumlahnya > 0 (`nama`, `jumlah × harga = subtotal`)
   - **Total barang** (misalnya `6,5 item`)
   - **Total Belanja** (jumlah seluruh subtotal)
4. Total belanja otomatis menyesuaikan saat harga pasar berubah tiap 40 detik.
5. Klik **Reset** untuk mengosongkan semua jumlah dan mengembalikan total menjadi `Rp 0`.

**Contoh perhitungan (sesuai tangkapan layar):**

| Barang | Jumlah | Harga satuan | Subtotal |
|---|---|---|---|
| Beras Premium | 2 kg | Rp 16.300 | Rp 32.600 |
| Minyak Goreng | 1 liter | Rp 17.300 | Rp 17.300 |
| Telur Ayam (Endog) | 0,5 kg (klik **+ ½ kg**) | Rp 29.200 | Rp 14.600 |
| Tepung Terigu | 3 kg | Rp 12.200 | Rp 36.600 |
| **Total** | **6,5 item** | — | **Rp 101.100** |

> Harga pada tabel mengikuti tangkapan layar saat pengujian; harga sebenarnya berubah setiap 40 detik.

### e. Tampilan Ponsel

![Tampilan dashboard di ponsel](docs/screenshots/dashboard-mobile.png)

Dashboard responsif: pada layar ponsel (390×844) kartu harga dan kalkulator tersusun ke bawah tanpa scroll horizontal.

---

## 5. Logout dan Proteksi Halaman

1. Klik tombol **Keluar** di kanan atas dashboard.
2. Sesi dihapus, cookie login dibersihkan, dan Anda dialihkan ke halaman `/login`.
3. Jika membuka `/dashboard` secara langsung tanpa login, sistem otomatis mengarahkan ke `/login` (diproteksi oleh `src/proxy.ts`).
4. Jika sudah login lalu membuka `/login` atau `/register`, Anda otomatis diarahkan ke `/dashboard`.

---

## 6. Pemecahan Masalah

| Masalah | Penyebab | Solusi |
|---|---|---|
| "Gagal terhubung ke database. Periksa pengaturan DATABASE_URL." | MySQL Laragon tidak aktif atau database belum dibuat | Jalankan **Start All** di Laragon. Lalu jalankan `npm run db:push` dan `npm run db:seed` (atau impor `database/dzikri_market.sql`). Pastikan isi `.env` benar. |
| "Username tidak ditemukan dalam sistem!" | Username belum terdaftar | Gunakan `m.dzikri` atau daftar akun baru di `/register`. |
| "Password yang Anda masukkan salah!" | Password salah | Password akun demo adalah `dzikri23`. |
| Halaman dashboard langsung kembali ke login | Belum login / sesi berakhir | Login ulang di `/login`. |
| Harga tidak terlihat berubah | Belum melewati jendela 40 detik | Tunggu hitung mundur mencapai `00:00`. |

---

## 7. Batasan Sistem (System Limitations)

1. **Harga bersifat simulasi pasar, bukan data real-time dari API pemerintah/pasar.** Harga dihitung deterministik dari jendela waktu 40 detik dengan batas kisaran pasar Indonesia yang ditetapkan pada `src/lib/market.ts`. Jadi harga yang sama selalu muncul untuk jendela waktu yang sama.
2. **Belum ada panel admin terpisah.** Kolom `role` (`Admin`/`Pembeli`) hanya ditampilkan sebagai label; seluruh pengguna yang login memiliki akses dashboard yang sama.
3. **Belum ada fitur CRUD data sembako dari UI.** Daftar 4 komoditas dan parameter harga ditetapkan di kode (`src/lib/market.ts`), bukan dikelola melalui halaman manajemen.
4. **Kalkulator tidak menyimpan transaksi.** Tidak ada keranjang permanen, riwayat belanja, pembayaran, atau nomor pesanan.
5. **Sesi disimpan di cookie HTTP-only, bukan tabel sesi database.** Logout menghapus cookie di browser; belum ada pencabutan sesi terpusat dari server.
6. **Belum ada fitur ubah profil, ganti password, atau lupa password.**
7. **Registrasi hanya memerlukan nama, username, dan password.** Tidak ada verifikasi email atau pembatasan percobaan login (rate limiting).
8. **Aplikasi membutuhkan koneksi MySQL.** Tanpa database yang aktif, login, registrasi, dan pembukaan dashboard akan menampilkan pesan error koneksi.
9. **Deployment Vercel membutuhkan database MySQL eksternal.** MySQL Laragon lokal hanya untuk pengembangan; URL Vercel harus diisi setelah deploy dengan `DATABASE_URL` yang dapat diakses publik.
