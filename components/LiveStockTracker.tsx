/**
 * Day 4: 实时股票价格模拟器
 *
 * 这个组件演示：
 * 1. useState 管理复杂状态（对象、数组）
 * 2. useEffect 处理副作用（定时器）
 * 3. 依赖数组的使用
 * 4. 清理函数（cleanup）
 * 5. 组件生命周期
 */

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// ==================== 类型定义 ====================
interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  lastUpdate: string;
}

interface PriceHistory {
  time: string;
  price: number;
}

// ==================== 组件定义 ====================
export function LiveStockTracker() {
  // ==================== State 管理 ====================

  // 1. 基础 State：布尔值
  const [isRunning, setIsRunning] = useState(false);

  // 2. 对象 State：股票数据
  const [stock, setStock] = useState<StockData>({
    symbol: "AAPL",
    name: "苹果公司",
    price: 182.52,
    change: 0,
    changePercent: 0,
    lastUpdate: new Date().toLocaleTimeString()
  });

  // 3. 数组 State：价格历史记录
  const [priceHistory, setPriceHistory] = useState<PriceHistory[]>([
    { time: new Date().toLocaleTimeString(), price: 182.52 }
  ]);

  // 4. 数字 State：更新次数
  const [updateCount, setUpdateCount] = useState(0);

  // ==================== useEffect 1: 实时价格更新 ====================
  useEffect(() => {
    // 如果没有启动，不执行
    if (!isRunning) return;

    console.log("⏰ 定时器启动");

    // 设置定时器，每 2 秒更新一次价格
    const timer = setInterval(() => {
      // 生成随机价格变化（-2% 到 +2%）
      const randomChange = (Math.random() - 0.5) * 0.04;
      const newPrice = stock.price * (1 + randomChange);
      const change = newPrice - 182.52;
      const changePercent = (change / 182.52) * 100;

      // 更新股票数据（对象 State）
      setStock({
        symbol: stock.symbol,
        name: stock.name,
        price: newPrice,
        change: change,
        changePercent: changePercent,
        lastUpdate: new Date().toLocaleTimeString()
      });

      // 添加到价格历史（数组 State）
      setPriceHistory(prev => {
        const newHistory = [
          ...prev,
          { time: new Date().toLocaleTimeString(), price: newPrice }
        ];
        // 只保留最近 10 条记录
        return newHistory.slice(-10);
      });

      // 更新计数
      setUpdateCount(count => count + 1);

      console.log("📊 价格更新:", newPrice.toFixed(2));
    }, 2000);

    // ⚠️ 清理函数：组件卸载或依赖变化时执行
    return () => {
      console.log("🧹 清理定时器");
      clearInterval(timer);
    };

    // 依赖数组：只在 isRunning 变化时重新执行
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  // ==================== useEffect 2: 监听价格变化 ====================
  useEffect(() => {
    // 价格超过 185 时发出提醒
    if (stock.price > 185) {
      console.log("⚠️ 价格警告：股价超过 $185");
    }

    // 依赖数组：只在 stock.price 变化时执行
  }, [stock.price]);

  // ==================== useEffect 3: 组件挂载时执行（只执行一次） ====================
  useEffect(() => {
    console.log("🎬 组件已挂载");

    return () => {
      console.log("👋 组件已卸载");
    };
    // 空依赖数组：只在组件挂载和卸载时执行
  }, []);

  // ==================== 事件处理函数 ====================
  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setStock({
      symbol: "AAPL",
      name: "苹果公司",
      price: 182.52,
      change: 0,
      changePercent: 0,
      lastUpdate: new Date().toLocaleTimeString()
    });
    setPriceHistory([
      { time: new Date().toLocaleTimeString(), price: 182.52 }
    ]);
    setUpdateCount(0);
  };

  // ==================== 计算属性 ====================
  const isPositive = stock.change >= 0;
  const minPrice = Math.min(...priceHistory.map(h => h.price));
  const maxPrice = Math.max(...priceHistory.map(h => h.price));

  // ==================== 渲染 ====================
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>实时股票追踪器</span>
          <Badge variant={isRunning ? "default" : "secondary"}>
            {isRunning ? "🟢 运行中" : "⚪ 已暂停"}
          </Badge>
        </CardTitle>
        <CardDescription>
          演示 useState 和 useEffect 的使用
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* 股票信息 */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="text-3xl font-bold">{stock.symbol}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{stock.name}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">${stock.price.toFixed(2)}</div>
              <div className={`text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
                {isPositive ? "+" : ""}{stock.change.toFixed(2)} ({isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%)
              </div>
            </div>
          </div>
          <div className="text-xs text-zinc-500">
            最后更新：{stock.lastUpdate}
          </div>
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-3 gap-4 rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
          <div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">最低价</div>
            <div className="text-lg font-bold">${minPrice.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">最高价</div>
            <div className="text-lg font-bold">${maxPrice.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">更新次数</div>
            <div className="text-lg font-bold">{updateCount}</div>
          </div>
        </div>

        {/* 价格历史 */}
        <div>
          <h4 className="mb-2 text-sm font-semibold">价格历史（最近10条）</h4>
          <div className="space-y-1">
            {priceHistory.slice().reverse().map((record, index) => (
              <div
                key={index}
                className="flex justify-between text-sm"
              >
                <span className="text-zinc-600 dark:text-zinc-400">{record.time}</span>
                <span className="font-medium">${record.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 控制按钮 */}
        <div className="flex gap-2">
          <Button
            onClick={handleStartStop}
            className="flex-1"
            variant={isRunning ? "secondary" : "default"}
          >
            {isRunning ? "⏸️ 暂停" : "▶️ 开始"}
          </Button>
          <Button onClick={handleReset} variant="outline">
            🔄 重置
          </Button>
        </div>

        {/* 状态说明 */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm dark:border-blue-900 dark:bg-blue-950/30">
          <div className="mb-2 font-semibold text-blue-900 dark:text-blue-300">
            💡 State 状态
          </div>
          <div className="space-y-1 text-blue-800 dark:text-blue-200">
            <div>• <strong>isRunning</strong>: {isRunning ? "true" : "false"} (布尔值)</div>
            <div>• <strong>stock</strong>: 对象，包含 {Object.keys(stock).length} 个属性</div>
            <div>• <strong>priceHistory</strong>: 数组，{priceHistory.length} 条记录</div>
            <div>• <strong>updateCount</strong>: {updateCount} (数字)</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * ==================== React Hooks 核心概念 ====================
 *
 * 1. useState - 状态管理
 *    const [state, setState] = useState(initialValue);
 *    - 可以管理任何类型的数据（布尔、数字、字符串、对象、数组）
 *    - setState 触发组件重新渲染
 *
 * 2. useEffect - 副作用处理
 *    useEffect(() => {
 *      // 副作用代码
 *      return () => {
 *        // 清理代码
 *      };
 *    }, [dependencies]);
 *
 * 3. 依赖数组
 *    - []：只在挂载时执行
 *    - [a, b]：在 a 或 b 变化时执行
 *    - 不传：每次渲染都执行
 *
 * 4. 清理函数
 *    - 组件卸载时执行
 *    - 依赖变化时，先执行清理，再执行新 effect
 *    - 用于清理定时器、取消请求等
 */
