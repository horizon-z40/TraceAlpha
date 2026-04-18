import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TraceAlpha — 选股策略回测平台",
  description: "用数据验证你的选股逻辑。专业的量化策略研究与历史回测平台，让选股策略可视化、可回测、可优化。",
  keywords: "选股策略,回测,量化投资,因子分析,股票筛选",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}>
      <body className="min-h-full bg-[#0f1117] text-slate-200">{children}</body>
    </html>
  );
}
