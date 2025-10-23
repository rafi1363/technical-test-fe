// Lokasi: app/context/AuthContext.tsx
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  User,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "@/app/lib/firebaseConfig"; // Pastikan path ini benar
import { Spin } from "antd";

/**
 * Mendefinisikan bentuk (shape) dari nilai yang disediakan oleh AuthContext.
 * Ini berfungsi sebagai 'kontrak' untuk komponen yang akan menggunakan context ini. [cite: 156]
 */
interface AuthContextType {
  /** Objek user dari Firebase, atau null jika pengguna belum login. */
  user: User | null;
  /** Fungsi untuk melakukan login menggunakan email dan password. */
  login: (email, password) => Promise<any>;
  /** Fungsi untuk melakukan logout dari sesi saat ini. */
  logout: () => Promise<void>;
  /** Fungsi untuk mendapatkan token JWT pengguna yang sedang login. */
  getToken: () => Promise<string | null>;
}

// Membuat instance React Context yang akan digunakan untuk berbagi data autentikasi.
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Komponen Provider yang bertanggung jawab untuk mengelola seluruh state dan logika autentikasi.
 * Komponen ini harus membungkus seluruh aplikasi atau bagian yang memerlukan akses ke data autentikasi.
 * @param {object} props Properti komponen.
 * @param {React.ReactNode} props.children Komponen anak yang akan di-render di dalam provider.
 */
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // State untuk menyimpan objek user dari Firebase, atau null jika tidak ada sesi.
  const [user, setUser] = useState<User | null>(null);
  // State untuk menangani loading saat pengecekan status autentikasi awal.
  const [loading, setLoading] = useState(true);

  // useEffect untuk memantau perubahan status autentikasi pengguna secara real-time. [cite: 166]
  useEffect(() => {
    // onAuthStateChanged mengembalikan fungsi 'unsubscribe' yang akan membersihkan listener.
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    // Fungsi cleanup: 'unsubscribe' akan dipanggil saat komponen di-unmount
    // untuk mencegah kebocoran memori (memory leak).
    return () => unsubscribe();
  }, []);

  /** Fungsi untuk login menggunakan Firebase Authentication. [cite: 162] */
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  /** Fungsi untuk logout dari sesi Firebase saat ini. [cite: 159] */
  const logout = async () => {
    await signOut(auth);
  };

  /** Fungsi untuk mendapatkan token ID (JWT) dari pengguna yang sedang login. [cite: 160] */
  const getToken = async () => {
    if (!user) return null;
    return await user.getIdToken();
  };

  // Menampilkan indikator loading fullscreen saat Firebase sedang memverifikasi sesi pengguna.
  // Ini mencegah UI 'berkedip' antara state login dan logout saat pertama kali halaman dimuat.
  if (loading) {
    return <Spin size="large" fullscreen tip="Memeriksa sesi..." />;
  }

  // Nilai yang akan dibagikan ke semua komponen di dalam provider.
  const value = { user, login, logout, getToken };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook untuk mengakses AuthContext dengan mudah dari komponen manapun.
 * Menyediakan cara yang bersih untuk mendapatkan data `user` dan fungsi-fungsi seperti `login` & `logout`.
 * @returns {AuthContextType} Objek yang berisi state dan fungsi dari AuthContext.
 * @throws {Error} Akan melempar error jika hook ini digunakan di luar cakupan AuthProvider.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
