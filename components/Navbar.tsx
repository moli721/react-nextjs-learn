/**
 * Day 2: Next.js 导航栏组件（Day 7 更新：添加主题切换）
 *
 * 这个组件演示：
 * 1. Next.js Link 组件的使用
 * 2. 如何创建导航菜单
 * 3. 使用 usePathname 获取当前路由
 * 4. 条件样式（高亮当前页面）
 * 5. 主题切换器集成（Day 7）
 */

"use client"; // 需要使用 usePathname，所以标记为客户端组件

import Link from "next/link"; // Next.js 的 Link 组件
import { usePathname } from "next/navigation"; // 获取当前路径的 Hook
import { ThemeToggle } from "@/components/ThemeToggle"; // 主题切换器

export function Navbar() {
  // ==================== 获取当前路径 ====================
  // usePathname() 返回当前页面的路径，如 "/"、"/portfolio"
  const pathname = usePathname();

  // ==================== 导航链接数据（按学习顺序排列） ====================
  const navLinks = [
    {
      name: "Day 1",
      href: "/",
      icon: "📚",
      description: "React 基础概念"
    },
    {
      name: "Day 2a",
      href: "/portfolio",
      icon: "📊",
      description: "投资组合 - Next.js 路由"
    },
    {
      name: "Day 2b",
      href: "/market",
      icon: "📈",
      description: "市场数据 - Next.js 路由"
    },
    {
      name: "Day 3",
      href: "/components-demo",
      icon: "🎨",
      description: "Shadcn UI 组件"
    },
    {
      name: "Day 4",
      href: "/hooks-demo",
      icon: "🎣",
      description: "React Hooks"
    },
    {
      name: "Day 5",
      href: "/rsc-demo",
      icon: "⚡",
      description: "服务端 vs 客户端"
    },
    {
      name: "Day 6",
      href: "/form-demo",
      icon: "📝",
      description: "表单处理与验证"
    },
    {
      name: "Day 7",
      href: "/theme-demo",
      icon: "🌓",
      description: "深色模式 + 知识整合"
    }
  ];

  return (
    <nav className="border-b bg-white dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* ========== 左侧：Logo ========== */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">💼</span>
            <span className="text-xl font-bold">投资学习平台</span>
          </div>

          {/* ========== 中间：导航链接 ========== */}
          <div className="flex gap-1">
            {navLinks.map((link) => {
              // 判断当前链接是否激活
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors
                    ${
                      isActive
                        ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                    }
                  `}
                  title={link.description}
                >
                  <span>{link.icon}</span>
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* ========== 右侧：主题切换器 ========== */}
          <div className="flex items-center gap-3">
            <div className="text-sm text-zinc-500 dark:text-zinc-400">
              <code className="rounded bg-zinc-100 px-2 py-1 dark:bg-zinc-800">{pathname}</code>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}

/**
 * ==================== Next.js Link 组件说明 ====================
 *
 * 1. <Link> vs <a>
 *    - <Link>：客户端导航，不刷新页面，速度快
 *    - <a>：传统导航，会刷新整个页面
 *
 * 2. Link 的基本用法
 *    <Link href="/portfolio">投资组合</Link>
 *
 * 3. Link 的优势
 *    - 预加载：鼠标悬停时预加载页面
 *    - 快速：客户端路由，无需刷新
 *    - SEO友好：服务端渲染时是真实的 <a> 标签
 *
 * 4. usePathname Hook
 *    - 获取当前页面路径
 *    - 只能在客户端组件中使用
 *    - 用于高亮当前页面
 */
