/**
 * Day 2: 投资组合页面 (/portfolio)
 *
 * 这个页面演示：
 * 1. Next.js 文件系统路由
 * 2. 如何创建新页面
 * 3. Link 导航到动态路由
 */

"use client";

import Link from "next/link";
import { StockCard } from "@/components/StockCard";
import { LessonNav } from "@/components/LessonNav";

export default function PortfolioPage() {
  // 模拟用户持仓数据
  const holdings = [
    { symbol: "AAPL", name: "苹果公司", price: 182.52, change: 2.34, changePercent: 1.30, shares: 50 },
    { symbol: "MSFT", name: "微软", price: 378.91, change: 8.45, changePercent: 2.28, shares: 30 },
    { symbol: "NVDA", name: "英伟达", price: 495.22, change: 12.67, changePercent: 2.63, shares: 20 },
  ];

  // 计算总资产
  const totalValue = holdings.reduce((sum, stock) => sum + stock.price * stock.shares, 0);
  const totalCost = holdings.reduce((sum, stock) => sum + (stock.price - stock.change) * stock.shares, 0);
  const totalProfit = totalValue - totalCost;
  const totalProfitPercent = ((totalProfit / totalCost) * 100);

  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* ========== 页面标题 ========== */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            <span>📊</span>
            <span>Day 2</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            投资组合
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Next.js 路由系统 - 管理你的持仓和收益
          </p>
        </div>

        {/* ========== 资产统计 ========== */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900">
            <div className="text-sm text-zinc-600 dark:text-zinc-400">总资产</div>
            <div className="mt-2 text-3xl font-bold">${totalValue.toFixed(2)}</div>
          </div>

          <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900">
            <div className="text-sm text-zinc-600 dark:text-zinc-400">总收益</div>
            <div className={`mt-2 text-3xl font-bold ${totalProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
              ${totalProfit.toFixed(2)}
            </div>
          </div>

          <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900">
            <div className="text-sm text-zinc-600 dark:text-zinc-400">收益率</div>
            <div className={`mt-2 text-3xl font-bold ${totalProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
              {totalProfitPercent >= 0 ? "+" : ""}{totalProfitPercent.toFixed(2)}%
            </div>
          </div>
        </div>

        {/* ========== 持仓列表 ========== */}
        <div>
          <h2 className="mb-4 text-2xl font-semibold">我的持仓</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {holdings.map((stock) => (
              <StockCard
                key={stock.symbol}
                symbol={stock.symbol}
                name={stock.name}
                price={stock.price}
                change={stock.change}
                changePercent={stock.changePercent}
              />
            ))}
          </div>
        </div>

        {/* ========== Day 2 学习说明 ========== */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-6 dark:border-blue-900 dark:bg-blue-950/30">
          <h2 className="mb-4 text-xl font-semibold text-blue-900 dark:text-blue-300">
            💡 Day 2 学习要点
          </h2>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>✅ <strong>文件系统路由</strong>：这个页面位于 <code className="rounded bg-blue-100 px-2 py-1 dark:bg-blue-900">app/portfolio/page.tsx</code></li>
            <li>✅ <strong>URL 路径</strong>：访问地址是 <code className="rounded bg-blue-100 px-2 py-1 dark:bg-blue-900">/portfolio</code></li>
            <li>✅ <strong>共享布局</strong>：顶部导航栏来自 <code className="rounded bg-blue-100 px-2 py-1 dark:bg-blue-900">layout.tsx</code></li>
            <li>✅ <strong>Link 导航</strong>：点击导航栏链接不会刷新页面，速度很快</li>
          </ul>
        </div>

        {/* ========== 动态路由预告 ========== */}
        <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900">
          <h2 className="mb-4 text-xl font-semibold">🔗 动态路由示例</h2>
          <p className="mb-4 text-zinc-600 dark:text-zinc-400">
            点击下面的链接，跳转到股票详情页（动态路由）：
          </p>
          <div className="flex flex-wrap gap-3">
            {holdings.map((stock) => (
              <Link
                key={stock.symbol}
                href={`/stock/${stock.symbol}`}
                className="rounded-lg border bg-zinc-50 px-4 py-2 font-medium transition-colors hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700"
              >
                查看 {stock.symbol} 详情 →
              </Link>
            ))}
          </div>
        </div>

        {/* ========== 学习导航 ========== */}
        <LessonNav
          prevLesson={{
            title: "Day 1: React 基础",
            href: "/"
          }}
          nextLesson={{
            title: "Day 2: 市场数据",
            href: "/market"
          }}
        />

      </div>
    </div>
  );
}

/**
 * ==================== Next.js 路由说明 ====================
 *
 * 1. 文件系统路由
 *    - app/page.tsx           → /
 *    - app/portfolio/page.tsx → /portfolio
 *    - app/market/page.tsx    → /market
 *
 * 2. 创建新页面的步骤
 *    ① 在 app/ 下创建文件夹（如 portfolio/）
 *    ② 在文件夹内创建 page.tsx
 *    ③ 导出 default 函数组件
 *
 * 3. Link 组件导航
 *    - 客户端路由，不刷新页面
 *    - 自动预加载（鼠标悬停时）
 *    - SEO 友好（服务端渲染为 <a> 标签）
 */
