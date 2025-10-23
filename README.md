# Technical Test - Frontend Dashboard (Summit Global Teknologi)

Proyek ini adalah sebuah dashboard manajemen produk yang dibuat untuk memenuhi *technical test* posisi Junior Frontend Developer di Summit Global Teknologi.

Aplikasi ini dibangun menggunakan Next.js 14 dengan App Router dan terhubung ke API backend yang disediakan.

## Fitur

- **Manajemen Produk (CRUD)**: Menampilkan data produk dalam tabel, serta fungsionalitas untuk membuat dan mengedit produk melalui modal.
- **Tabel Interaktif**: Tabel data dilengkapi dengan pagination untuk navigasi halaman.
- **Pencarian Real-time**: Fitur pencarian dengan *debounce* 300ms untuk memfilter produk berdasarkan nama, kategori, atau deskripsi.
- **Arsitektur API Proxy**: Untuk keamanan dan modularitas, semua panggilan API dari frontend dilakukan melalui API Routes internal Next.js.
- **State Handling**: Implementasi *loading state* saat mengambil data dan *error handling* jika terjadi kegagalan.

### ✨ Fitur Bonus
- **Otentikasi Pengguna**: Sistem login menggunakan **Firebase Authentication** (Email & Password).
- **Halaman Terproteksi**: Halaman dashboard produk hanya dapat diakses oleh pengguna yang sudah login.
- **Otorisasi API**: Setiap panggilan API ke backend diamankan dan divalidasi menggunakan token JWT dari Firebase.

## Teknologi yang Digunakan

- Next.js 14 (App Router)
- React & TypeScript
- Ant Design (Antd)
- Axios
- Firebase Authentication

## Persyaratan Sistem

- Node.js (v18.x atau lebih baru direkomendasikan)
- `npm` atau `yarn`

## Cara Menjalankan Proyek

#### 1. Jalankan Backend API Terlebih Dahulu
Proyek ini membutuhkan API backend untuk berjalan.

a. Navigasi ke folder direktori backend.
b. Instal dependensi:
   ```bash
   npm install
   # atau
   yarn install
   ```
c. Buat file `.env.dev` di root folder backend dan isi dengan kredensial *service account* Firebase Anda.
d. Jalankan server backend dalam mode Firebase:
   ```bash
   npm run dev:firebase
   # atau
   yarn dev:firebase
   ```
Server backend akan berjalan di `http://localhost:8001`.

#### 2. Jalankan Frontend (Proyek Ini)
a. Clone repository ini ke mesin lokal Anda.
b. Masuk ke direktori proyek:
   ```bash
   cd [nama-folder-proyek]
   ```
c. Instal semua dependensi yang dibutuhkan:
   ```bash
   npm install
   ```
d. Buat file `.env.local` di root folder proyek dan isi dengan kredensial Firebase *web app* Anda. Contoh:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY="AIza..."
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="..."
   NEXT_PUBLIC_FIREBASE_PROJECT_ID="..."
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="..."
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="..."
   NEXT_PUBLIC_FIREBASE_APP_ID="..."
   ```
e. Jalankan server development frontend:
   ```bash
   npm run dev
   ```
f. Buka [http://localhost:3000](http://localhost:3000) di browser Anda. Anda akan diarahkan ke halaman login.

## Catatan Penting

- Tombol **"Delete"** pada tabel sengaja tidak difungsikan karena *endpoint* API untuk menghapus data tidak tersedia pada spesifikasi backend yang disediakan.
- Untuk login, silakan gunakan akun yang telah dibuat di Firebase Authentication Console. (untuk akunnya adalah admin123@mail.com dan passwordnya adalah 12345654321)