/**
 * Day 7: Next.js 根布局（更新版）
 *
 * 添加了主题支持：
 * 1. ThemeProvider 提供主题上下文
 * 2. suppressHydrationWarning 避免主题闪烁
 * 3. 全局暗色模式支持
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "投资学习平台 - React + Next.js",
  description: "通过实战项目学习 React、Next.js 和 Shadcn UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* ========== 导航栏（所有页面共享） ========== */}
          <Navbar />

          {/* ========== 页面内容（每个页面不同） ========== */}
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

/**
 * ==================== Next.js Layout 说明 ====================
 *
 * 1. Layout 的作用
 *    - 定义应用的整体结构（HTML、body）
 *    - 包含所有页面共享的部分（导航栏、底部）
 *    - {children} 是各个页面的内容
 *
 * 2. Layout 的特点
 *    - 只会渲染一次，切换页面时不会重新渲染
 *    - 可以嵌套（根布局 → 分组布局 → 页面）
 *    - 默认是服务端组件
 *
 * 3. Metadata
 *    - 定义页面的 SEO 信息
 *    - title：浏览器标签页标题
 *    - description：搜索引擎描述
 */
