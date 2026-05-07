import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "沐汪宠物洗护店",
  description: "沐汪宠物洗护店预约与服务介绍页面",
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
