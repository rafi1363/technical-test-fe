// Lokasi: app/lib/firebaseConfig.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// -----------------------------------------------------------
// GANTI OBJEK DI BAWAH INI DENGAN firebaseConfig DARI PROYEK ANDA
const firebaseConfig = {
  apiKey: "AIzaSyAtEAoPOfidXW7qGpz-NJVvP0ZY2T7bJpY",
  authDomain: "sgt-dashboard-test.firebaseapp.com",
  projectId: "sgt-dashboard-test",
  storageBucket: "sgt-dashboard-test.firebasestorage.app",
  messagingSenderId: "30316540135",
  appId: "1:30316540135:web:47f48065f2ac7b833bb242",
};

// -----------------------------------------------------------

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
