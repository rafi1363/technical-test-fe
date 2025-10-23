// Lokasi: app/layout.tsx

/**
 * Komponen Root Layout.
 *
 * Ini adalah layout utama yang akan membungkus setiap halaman di dalam aplikasi.
 * Digunakan untuk mendefinisikan struktur HTML dasar (<html>, <body>),
 * mengimpor font global, dan menyediakan Context Provider untuk seluruh aplikasi.
 */

import { Inter } from "next/font/google";
import AntdProvider from "./AntdProvider";
import { AuthProvider } from "@/app/context/AuthContext";
import "./globals.css";

// Inisialisasi font 'Inter' dari Google Fonts menggunakan `next/font` untuk optimasi.
const inter = Inter({ subsets: ["latin"] });

/**
 * Objek metadata untuk SEO dan informasi tab browser.
 * Nilai-nilai ini akan menjadi default untuk semua halaman, namun bisa di-override
 * oleh metadata di halaman spesifik.
 * @see https://nextjs.org/docs/app/building-your-application/optimizing/metadata
 */
export const metadata = {
  title: "Dashboard SGT",
  description: "Technical Test for SGT",
};

/**
 * Komponen utama RootLayout.
 * @param {object} props Properti komponen.
 * @param {React.ReactNode} props.children Merepresentasikan halaman atau layout anak yang sedang aktif dirender oleh Next.js.
 */
export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* `AntdProvider` adalah komponen client yang membungkus semua provider Ant Design. */}
        <AntdProvider>
          {/* `AuthProvider` membungkus aplikasi untuk menyediakan data dan fungsi autentikasi. */}
          <AuthProvider>{children}</AuthProvider>
        </AntdProvider>
      </body>
    </html>
  );
}
