# Technical Test - Frontend Dashboard SGT

Ini adalah proyek dashboard manajemen produk yang dibuat sebagai bagian dari proses seleksi di PT Summit Global Teknologi.

## Fitur Utama

- **Menampilkan Data Produk**: Produk ditampilkan dalam bentuk tabel yang mendukung pagination. 
- **Pencarian Real-time**: Fitur pencarian dengan *debounce* 300ms untuk mencari produk berdasarkan nama, kategori, atau deskripsi.
- **Fungsionalitas Create & Update**: Menambah dan mengubah data produk melalui satu komponen modal yang sama. 
- **Arsitektur Proxy**: Frontend memanggil API internal Next.js yang berfungsi sebagai proxy ke API backend. 
- **Loading & Error States**: Memberikan feedback visual kepada pengguna saat memuat data atau jika terjadi error.

## Teknologi yang Digunakan

- **Next.js 14** (App Router) [cite: 58]
- **TypeScript** [cite: 58]
- **Ant Design (antd)** [cite: 58]
- **Axios** [cite: 58]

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

- Tombol **"Delete"** pada tabel sengaja tidak difungsikan karena *endpoint* API untuk menghapus data tidak tersedia pada backend yang disediakan. [cite: 111]
