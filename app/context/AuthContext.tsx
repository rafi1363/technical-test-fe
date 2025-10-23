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

// Mendefinisikan 'kontrak' dari context kita, sesuai permintaan PDF [cite: 156]
interface AuthContextType {
  user: User | null;
  login: (email, password) => Promise<any>;
  logout: () => Promise<void>;
  getToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Ini adalah komponen Provider yang akan membungkus aplikasi kita
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Listener ini akan memantau status login pengguna secara real-time [cite: 166]
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    // Membersihkan listener saat komponen tidak lagi digunakan
    return () => unsubscribe();
  }, []);

  // Fungsi untuk login [cite: 162]
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Fungsi untuk logout [cite: 159]
  const logout = async () => {
    await signOut(auth);
  };

  // Fungsi untuk mendapatkan token otorisasi pengguna [cite: 160]
  const getToken = async () => {
    if (!user) return null;
    return await user.getIdToken();
  };

  // Menampilkan loading screen saat sedang verifikasi sesi
  if (loading) {
    return <Spin size="large" fullscreen tip="Memeriksa sesi..." />;
  }

  const value = { user, login, logout, getToken };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook untuk mempermudah penggunaan context di komponen lain
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
