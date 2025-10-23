# Technical Test - Frontend Dashboard SGT

Ini adalah proyek dashboard manajemen produk yang dibuat sebagai bagian dari proses seleksi di PT Summit Global Teknologi.

## Fitur Utama

- [cite_start]**Menampilkan Data Produk**: Produk ditampilkan dalam bentuk tabel yang mendukung pagination. [cite: 171]
- [cite_start]**Pencarian Real-time**: Fitur pencarian dengan *debounce* 300ms untuk mencari produk berdasarkan nama, kategori, atau deskripsi. [cite: 113, 116, 148]
- [cite_start]**Fungsionalitas Create & Update**: Menambah dan mengubah data produk melalui satu komponen modal yang sama. [cite: 118, 172]
- [cite_start]**Arsitektur Proxy**: Frontend memanggil API internal Next.js yang berfungsi sebagai proxy ke API backend. [cite: 59, 173]
- [cite_start]**Loading & Error States**: Memberikan feedback visual kepada pengguna saat memuat data atau jika terjadi error. [cite: 144, 145, 174]

## Teknologi yang Digunakan

- [cite_start]**Next.js 14** (App Router) [cite: 58]
- [cite_start]**TypeScript** [cite: 58]
- [cite_start]**Ant Design (antd)** [cite: 58]
- [cite_start]**Axios** [cite: 58]

## Persyaratan Sistem

- Node.js (v18.x atau lebih baru)
- npm atau yarn

## Cara Menjalankan Proyek

**Penting:** Pastikan Anda sudah menjalankan **API Backend** terlebih dahulu sesuai instruksi yang diberikan (`yarn dev` di folder backend).

1.  **Clone Repository**
    ```bash
    git clone https://github.com/rafi1363/technical-test-fe.git
    ```

2.  **Masuk ke Direktori Proyek**
    ```bash
    cd technical-test-fe
    ```

3.  **Instalasi Dependensi**
    ```bash
    npm install
    ```

4.  **Jalankan Server Development**
    ```bash
    npm run dev
    ```

5.  **Buka Aplikasi**
    Buka [http://localhost:3000/products](http://localhost:3000/products) di browser Anda.

## Catatan Penting

- [cite_start]Tombol **"Delete"** pada tabel sengaja tidak difungsikan karena *endpoint* API untuk menghapus data tidak tersedia pada backend yang disediakan. [cite: 111]