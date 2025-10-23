// Lokasi: app/lib/firebaseConfig.ts

/**
 * File Konfigurasi Firebase Client-Side.
 *
 * File ini bertanggung jawab untuk menginisialisasi aplikasi Firebase di sisi klien (browser)
 * dan mengekspor service-service Firebase yang akan digunakan, seperti Authentication.
 */

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

/**
 * Objek konfigurasi untuk Firebase Web App.
 * Kredensial ini didapatkan dari Firebase Console saat mendaftarkan aplikasi web.
 *
 * @warning Untuk proyek produksi, sangat disarankan untuk menyimpan nilai-nilai ini
 * di dalam environment variables (misal: .env.local dengan prefix NEXT_PUBLIC_)
 * untuk meningkatkan keamanan, terutama `apiKey`.
 * @see https://firebase.google.com/docs/web/setup#config-object
 */
const firebaseConfig = {
  apiKey: "AIzaSyAtEAoPOfidXW7qGpz-NJVvP0ZY2T7bJpY",
  authDomain: "sgt-dashboard-test.firebaseapp.com",
  projectId: "sgt-dashboard-test",
  storageBucket: "sgt-dashboard-test.appspot.com",
  messagingSenderId: "30316540135",
  appId: "1:30316540135:web:47f48065f2ac7b833bb242",
};

// Inisialisasi Firebase App.
// Pengecekan `!getApps().length` penting untuk lingkungan Next.js
// agar tidak terjadi inisialisasi ganda saat hot-reloading di mode development,
// yang dapat menyebabkan error.
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

/**
 * Instance dari Firebase Authentication service.
 * Objek inilah yang akan digunakan di seluruh aplikasi untuk fungsi-fungsi
 * seperti login, logout, dan memantau status autentikasi.
 */
export const auth = getAuth(app);
