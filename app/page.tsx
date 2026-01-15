/**
 * Day 1: React 基础概念学习页面
 *
 * 这个页面演示：
 * 1. 如何使用自定义组件
 * 2. 如何传递 Props
 * 3. 组件的复用性
 */

import { StockCard } from "@/components/StockCard";
import { LessonNav } from "@/components/LessonNav";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* ========== 页面标题 ========== */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            <span>📚</span>
            <span>Day 1</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            React 基础概念
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            学习组件、Props、State、条件渲染、事件处理
          </p>
        </div>

        {/* ========== 学习说明 ========== */}
        <div className="rounded-lg border bg-white p-6 dark:bg-zinc-900">
          <h2 className="mb-4 text-2xl font-semibold">🎯 学习目标</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-xl">1️⃣</span>
              <div>
                <strong>组件（Component）</strong>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  StockCard 是一个可复用的 React 组件，可以显示不同的股票信息
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">2️⃣</span>
              <div>
                <strong>Props（属性）</strong>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  每个卡片接收不同的 props（symbol, name, price 等）来显示不同数据
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">3️⃣</span>
              <div>
                <strong>State（状态）</strong>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  点击 ⭐ 按钮收藏，点击买入/卖出改变持仓，这些都是组件内部的 state
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">4️⃣</span>
              <div>
                <strong>条件渲染</strong>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  涨的股票显示绿色 ▲，跌的显示红色 ▼，收藏后显示提示文字
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">5️⃣</span>
              <div>
                <strong>事件处理</strong>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  onClick 事件触发函数，更新组件状态，界面自动重新渲染
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========== 代码示例 ========== */}
        <div className="rounded-lg border bg-zinc-900 p-6">
          <h2 className="mb-4 text-xl font-semibold text-white">💻 代码示例</h2>
          <pre className="overflow-x-auto text-sm text-zinc-300">
            {`// 使用 StockCard 组件（下面的卡片就是这样创建的）
<StockCard
  symbol="AAPL"        // Props: 股票代码
  name="苹果公司"       // Props: 公司名称
  price={182.52}       // Props: 当前价格
  change={2.34}        // Props: 涨跌金额
  changePercent={1.30} // Props: 涨跌百分比
/>`}
          </pre>
        </div>

        {/* ========== 互动练习：股票卡片 ========== */}
        <div>
          <h2 className="mb-4 text-2xl font-semibold">🎮 互动练习</h2>
          <p className="mb-4 text-zinc-600 dark:text-zinc-400">
            试试点击下面的股票卡片，体验 React 的交互功能：
          </p>

          {/* 使用同一个组件，传递不同的 props，创建 3 张不同的卡片 */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* 卡片 1：苹果（上涨） */}
            <StockCard
              symbol="AAPL"
              name="苹果公司"
              price={182.52}
              change={2.34}
              changePercent={1.30}
            />

            {/* 卡片 2：特斯拉（下跌） */}
            <StockCard
              symbol="TSLA"
              name="特斯拉"
              price={238.72}
              change={-5.18}
              changePercent={-2.12}
            />

            {/* 卡片 3：微软（上涨） */}
            <StockCard
              symbol="MSFT"
              name="微软"
              price={378.91}
              change={8.45}
              changePercent={2.28}
            />

            {/* 卡片 4：亚马逊（下跌） */}
            <StockCard
              symbol="AMZN"
              name="亚马逊"
              price={145.63}
              change={-1.27}
              changePercent={-0.86}
            />

            {/* 卡片 5：英伟达（上涨） */}
            <StockCard
              symbol="NVDA"
              name="英伟达"
              price={495.22}
              change={12.67}
              changePercent={2.63}
            />

            {/* 卡片 6：谷歌（下跌） */}
            <StockCard
              symbol="GOOGL"
              name="谷歌"
              price={139.87}
              change={-2.45}
              changePercent={-1.72}
            />

          </div>
        </div>

        {/* ========== 关键要点 ========== */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-6 dark:border-blue-900 dark:bg-blue-950/30">
          <h2 className="mb-4 text-xl font-semibold text-blue-900 dark:text-blue-300">
            💡 关键要点
          </h2>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>✅ <strong>组件复用</strong>：同一个 StockCard 组件创建了 6 张不同的卡片</li>
            <li>✅ <strong>Props 只读</strong>：每张卡片的 symbol、price 等数据不会互相影响</li>
            <li>✅ <strong>State 独立</strong>：每张卡片的收藏和持仓状态是独立的</li>
            <li>✅ <strong>自动更新</strong>：点击按钮改变 state，UI 自动重新渲染</li>
          </ul>
        </div>

        {/* ========== 学习导航 ========== */}
        <LessonNav
          nextLesson={{
            title: "Day 2: 投资组合",
            href: "/portfolio"
          }}
        />

      </div>
    </div>
  );
}
