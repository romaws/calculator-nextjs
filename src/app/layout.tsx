import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "计算器",
  description: "Next.js 计算器",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
