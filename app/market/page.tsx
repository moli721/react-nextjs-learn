/**
 * Day 2: 市场数据页面 (/market)
 *
 * 这个页面演示：
 * 1. 另一个独立的路由页面
 * 2. 数据展示和分类
 * 3. Link 导航的使用
 */

import Link from "next/link";
import { StockCard } from "@/components/StockCard";
import { LessonNav } from "@/components/LessonNav";

export default function MarketPage() {
  // 模拟市场数据 - 热门股票
  const hotStocks = [
    { symbol: "AAPL", name: "苹果公司", price: 182.52, change: 2.34, changePercent: 1.30 },
    { symbol: "TSLA", name: "特斯拉", price: 238.72, change: -5.18, changePercent: -2.12 },
    { symbol: "NVDA", name: "英伟达", price: 495.22, change: 12.67, changePercent: 2.63 },
    { symbol: "MSFT", name: "微软", price: 378.91, change: 8.45, changePercent: 2.28 },
    { symbol: "GOOGL", name: "谷歌", price: 139.87, change: -2.45, changePercent: -1.72 },
    { symbol: "AMZN", name: "亚马逊", price: 145.63, change: -1.27, changePercent: -0.86 },
  ];

  // 涨幅榜
  const gainers = hotStocks
    .filter(s => s.change > 0)
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, 3);

  // 跌幅榜
  const losers = hotStocks
    .filter(s => s.change < 0)
    .sort((a, b) => a.changePercent - b.changePercent)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* ========== 页面标题 ========== */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            <span>📈</span>
            <span>Day 2</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            市场数据
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Next.js 路由系统 - 实时行情和热门股票
          </p>
        </div>

        {/* ========== 涨跌幅榜 ========== */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* 涨幅榜 */}
          <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
              <span className="text-green-600">▲</span>
              涨幅榜
            </h2>
            <div className="space-y-3">
              {gainers.map((stock, index) => (
                <Link
                  key={stock.symbol}
                  href={`/stock/${stock.symbol}`}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-zinc-400">#{index + 1}</span>
                    <div>
                      <div className="font-semibold">{stock.symbol}</div>
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">{stock.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">${stock.price}</div>
                    <div className="text-sm font-medium text-green-600">
                      +{stock.changePercent.toFixed(2)}%
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 跌幅榜 */}
          <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold">
              <span className="text-red-600">▼</span>
              跌幅榜
            </h2>
            <div className="space-y-3">
              {losers.map((stock, index) => (
                <Link
                  key={stock.symbol}
                  href={`/stock/${stock.symbol}`}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-zinc-400">#{index + 1}</span>
                    <div>
                      <div className="font-semibold">{stock.symbol}</div>
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">{stock.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">${stock.price}</div>
                    <div className="text-sm font-medium text-red-600">
                      {stock.changePercent.toFixed(2)}%
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ========== 所有股票 ========== */}
        <div>
          <h2 className="mb-4 text-2xl font-semibold">热门股票</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {hotStocks.map((stock) => (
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
        <div className="rounded-lg border border-purple-200 bg-purple-50 p-6 dark:border-purple-900 dark:bg-purple-950/30">
          <h2 className="mb-4 text-xl font-semibold text-purple-900 dark:text-purple-300">
            🎯 路由系统理解
          </h2>
          <div className="space-y-3 text-purple-800 dark:text-purple-200">
            <div className="flex items-start gap-2">
              <span>📁</span>
              <div>
                <strong>页面结构</strong>
                <pre className="mt-2 rounded bg-purple-100 p-2 text-xs dark:bg-purple-900">
{`app/
├── page.tsx           → /          (首页)
├── portfolio/
│   └── page.tsx       → /portfolio (投资组合)
└── market/
    └── page.tsx       → /market    (市场数据)`}
                </pre>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span>🔗</span>
              <div>
                <strong>Link 导航</strong>
                <p className="text-sm">点击涨跌幅榜中的股票，会跳转到动态路由页面</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span>⚡</span>
              <div>
                <strong>客户端路由</strong>
                <p className="text-sm">页面切换不刷新，保持应用状态，速度极快</p>
              </div>
            </div>
          </div>
        </div>

        {/* ========== 学习导航 ========== */}
        <LessonNav
          prevLesson={{
            title: "Day 2: 投资组合",
            href: "/portfolio"
          }}
          nextLesson={{
            title: "Day 3: Shadcn UI 组件",
            href: "/components-demo"
          }}
        />

      </div>
    </div>
  );
}

/**
 * ==================== Next.js 路由总结 ====================
 *
 * 1. 页面创建
 *    - 在 app/ 下创建文件夹
 *    - 添加 page.tsx 文件
 *    - 导出 default 组件
 *
 * 2. 导航方式
 *    - <Link href="/market">：声明式导航
 *    - router.push("/market")：编程式导航
 *
 * 3. 页面特点
 *    - 每个页面独立
 *    - 共享根布局（导航栏）
 *    - 自动代码分割（按需加载）
 */
