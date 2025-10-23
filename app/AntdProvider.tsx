// Lokasi: app/AntdProvider.tsx
"use client"; // <-- Tanda bahwa ini adalah Client Component

import React from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { StyleProvider } from "@ant-design/cssinjs";

const AntdProvider = ({ children }: React.PropsWithChildren) => {
  return (
    <AntdRegistry>
      <StyleProvider hashPriority="high">{children}</StyleProvider>
    </AntdRegistry>
  );
};

export default AntdProvider;
