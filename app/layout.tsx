// Lokasi: app/layout.tsx
import { Inter } from "next/font/google";
import AntdProvider from "./AntdProvider"; // <-- 1. Import komponen baru kita
import { AuthProvider } from "@/app/context/AuthContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Dashboard SGT",
  description: "Technical Test for SGT",
};

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AntdProvider>
          <AuthProvider> {children}</AuthProvider>
        </AntdProvider>
      </body>
    </html>
  );
}
