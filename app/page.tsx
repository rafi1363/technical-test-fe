// Lokasi: app/page.tsx

/**
 * Komponen Halaman Utama (Root Page).
 *
 * Sesuai dengan alur aplikasi yang memerlukan autentikasi, halaman ini tidak menampilkan konten.
 * Tugas utamanya adalah secara otomatis mengarahkan (redirect) setiap pengunjung
 * yang datang ke path "/" (root) ke halaman "/login".
 */

import { redirect } from "next/navigation";

export default function HomePage() {
  // Memanggil fungsi `redirect` dari Next.js untuk melakukan server-side redirect.
  // Ini lebih efisien karena browser langsung menerima instruksi untuk pindah halaman
  // sebelum sempat me-render komponen apa pun.
  redirect("/login");

  // Tidak ada JSX yang di-return karena fungsi redirect akan menghentikan proses render.
  return null;
}
