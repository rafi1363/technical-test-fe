// Lokasi: app/AntdProvider.tsx

/**
 * Komponen Client-Side Khusus untuk Ant Design Providers.
 *
 * File ini dibuat untuk membungkus semua komponen provider yang dibutuhkan oleh Ant Design
 * agar dapat bekerja dengan baik di dalam Next.js App Router.
 * Dengan menandainya sebagai "use client", kita mengisolasi logika client-side
 * dari Server Component (seperti `layout.tsx`) dan mengatasi error terkait context.
 */

// Menandai file ini sebagai Client Component, memungkinkan penggunaan hooks dan context di dalamnya.
"use client";

import React from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { StyleProvider } from "@ant-design/cssinjs";

/**
 * `AntdProvider` adalah komponen wrapper yang menyatukan provider-provider dari Ant Design.
 * @param {object} props Properti komponen.
 * @param {React.PropsWithChildren} props.children Komponen anak yang akan menerima style dari Ant Design.
 */
const AntdProvider = ({ children }: React.PropsWithChildren) => {
  return (
    // `AntdRegistry` adalah komponen dari Ant Design yang khusus dibuat untuk Next.js App Router.
    // Tugasnya adalah mengekstrak dan menyisipkan CSS-in-JS dari Antd saat Server-Side Rendering (SSR).
    <AntdRegistry>
      {/* `StyleProvider` diperlukan untuk memastikan kompatibilitas styling dengan React 19+. */}
      <StyleProvider hashPriority="high">{children}</StyleProvider>
    </AntdRegistry>
  );
};

export default AntdProvider;
