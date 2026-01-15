/**
 * Day 1: React 基础概念教学
 *
 * 这个组件演示了 React 的核心概念：
 * 1. 组件（Component）- 可复用的 UI 块
 * 2. Props - 从父组件传递数据
 * 3. State - 组件内部的状态管理
 * 4. 条件渲染 - 根据数据显示不同内容
 * 5. 事件处理 - 响应用户交互
 */

"use client"; // 标记为客户端组件（因为有交互和 state）

import { useState } from "react"; // 导入 React Hook
import { Button } from "@/components/ui/button";

// ==================== 1. Props 类型定义 ====================
// TypeScript 接口定义组件接收的数据结构
interface StockCardProps {
  symbol: string;          // 股票代码（如 "AAPL"）
  name: string;            // 公司名称（如 "苹果"）
  price: number;           // 当前价格
  change: number;          // 涨跌金额
  changePercent: number;   // 涨跌百分比
}

// ==================== 2. 组件定义 ====================
// 这是一个函数组件，接收 props 作为参数
export function StockCard({ symbol, name, price, change, changePercent }: StockCardProps) {

  // ==================== 3. State 管理 ====================
  // useState Hook 用于管理组件内部状态
  // 语法：const [状态值, 更新函数] = useState(初始值)
  const [isFavorite, setIsFavorite] = useState(false); // 是否收藏
  const [shares, setShares] = useState(0);             // 持仓数量

  // ==================== 4. 计算属性 ====================
  // 根据 change 判断是涨还是跌
  const isPositive = change >= 0;

  // 根据涨跌设置不同的颜色
  const changeColor = isPositive ? "text-green-600" : "text-red-600";
  const bgColor = isPositive ? "bg-green-50" : "bg-red-50";

  // ==================== 5. 事件处理函数 ====================
  // 切换收藏状态
  const toggleFavorite = () => {
    setIsFavorite(!isFavorite); // 使用 set 函数更新 state
  };

  // 增加持仓
  const addShares = () => {
    setShares(shares + 10); // 每次增加 10 股
  };

  // 减少持仓
  const removeShares = () => {
    if (shares >= 10) {
      setShares(shares - 10); // 每次减少 10 股
    }
  };

  // ==================== 6. 组件渲染（返回 JSX） ====================
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:bg-zinc-900">
      {/* 顶部：股票代码和收藏按钮 */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-bold">{symbol}</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{name}</p>
        </div>

        {/* 条件渲染：根据 isFavorite 显示不同图标 */}
        <button
          onClick={toggleFavorite}
          className="text-2xl transition-transform hover:scale-110"
        >
          {isFavorite ? "⭐" : "☆"}
        </button>
      </div>

      {/* 中间：价格和涨跌信息 */}
      <div className="mb-4">
        <div className="text-3xl font-bold">${price.toFixed(2)}</div>

        {/* 条件渲染：涨跌显示不同颜色 */}
        <div className={`flex items-center gap-2 text-sm font-medium ${changeColor}`}>
          <span>{isPositive ? "▲" : "▼"}</span>
          <span>{isPositive ? "+" : ""}{change.toFixed(2)}</span>
          <span>({isPositive ? "+" : ""}{changePercent.toFixed(2)}%)</span>
        </div>
      </div>

      {/* 持仓信息 */}
      <div className={`mb-4 rounded-md p-3 ${bgColor}`}>
        <div className="text-sm text-zinc-700 dark:text-zinc-300">
          持仓数量：<span className="font-bold">{shares}</span> 股
        </div>
        <div className="text-sm text-zinc-700 dark:text-zinc-300">
          持仓市值：<span className="font-bold">${(shares * price).toFixed(2)}</span>
        </div>
      </div>

      {/* 底部：操作按钮 */}
      <div className="flex gap-2">
        <Button size="sm" onClick={addShares} className="flex-1">
          买入 +10
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={removeShares}
          disabled={shares < 10} // 条件禁用：持仓不足时禁用卖出按钮
          className="flex-1"
        >
          卖出 -10
        </Button>
      </div>

      {/* 条件渲染：只有收藏时才显示提示 */}
      {isFavorite && (
        <div className="mt-3 text-center text-xs text-yellow-600">
          ⭐ 已添加到自选
        </div>
      )}
    </div>
  );
}

/**
 * ==================== React 核心概念总结 ====================
 *
 * 1. 组件（Component）
 *    - 这是一个函数组件：export function StockCard() {}
 *    - 组件返回 JSX（看起来像 HTML 的语法）
 *    - 组件是可复用的：可以在任何地方多次使用
 *
 * 2. Props（属性）
 *    - Props 从父组件传递给子组件
 *    - Props 是只读的，不能修改
 *    - 例如：symbol, name, price 等都是 props
 *
 * 3. State（状态）
 *    - 使用 useState Hook 创建状态
 *    - State 改变时，组件会重新渲染
 *    - 例如：isFavorite, shares 是 state
 *
 * 4. 条件渲染
 *    - 使用 {condition && <JSX>} 语法
 *    - 使用三元运算符 {condition ? <A> : <B>}
 *    - 例如：涨跌颜色、收藏图标
 *
 * 5. 事件处理
 *    - 使用 onClick, onChange 等事件属性
 *    - 事件处理函数可以更新 state
 *    - 例如：toggleFavorite, addShares
 */
