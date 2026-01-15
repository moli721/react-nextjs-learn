/**
 * Day 5: 客户端组件示例
 *
 * 这是一个客户端组件（Client Component）
 * 特点：
 * 1. 使用 "use client" 标记
 * 2. 可以使用 useState、useEffect 等 Hooks
 * 3. 可以添加事件处理和交互
 * 4. 可以使用浏览器 API
 * 5. 组件代码会发送到浏览器
 */

"use client"; // 标记为客户端组件

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Stock {
  symbol: string;
  name: string;
  price: number;
  isFavorite: boolean;
}

// ==================== 客户端组件 ====================
export function ClientStockList() {
  // ✅ 可以使用 useState
  const [stocks, setStocks] = useState<Stock[]>([
    { symbol: "AAPL", name: "苹果公司", price: 182.52, isFavorite: false },
    { symbol: "MSFT", name: "微软", price: 378.91, isFavorite: false },
    { symbol: "GOOGL", name: "谷歌", price: 139.87, isFavorite: false },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [clientTime, setClientTime] = useState(new Date().toLocaleTimeString());

  // ✅ 可以使用 useEffect
  useEffect(() => {
    // 可以访问浏览器 API
    const timer = setInterval(() => {
      setClientTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // ✅ 可以定义事件处理函数
  const toggleFavorite = (symbol: string) => {
    setStocks(stocks.map(stock =>
      stock.symbol === symbol
        ? { ...stock, isFavorite: !stock.isFavorite }
        : stock
    ));
  };

  const refreshPrices = () => {
    // 模拟价格更新
    setStocks(stocks.map(stock => ({
      ...stock,
      price: stock.price * (1 + (Math.random() - 0.5) * 0.02)
    })));
  };

  // 过滤股票
  const filteredStocks = stocks.filter(stock =>
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.name.includes(searchQuery)
  );

  const favoriteCount = stocks.filter(s => s.isFavorite).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>客户端组件示例</CardTitle>
            <CardDescription>
              支持交互和状态管理
            </CardDescription>
          </div>
          <Badge className="bg-green-600">Client Component</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">

        {/* 客户端信息 */}
        <div className="rounded-lg bg-green-50 p-4 dark:bg-green-950/30">
          <div className="mb-2 font-semibold text-green-900 dark:text-green-300">
            💻 客户端信息
          </div>
          <div className="space-y-1 text-sm text-green-800 dark:text-green-200">
            <div>• 渲染位置：浏览器</div>
            <div>• 客户端时间：{clientTime}</div>
            <div>• 收藏数量：{favoriteCount} / {stocks.length}</div>
            <div>• 可以使用交互功能</div>
          </div>
        </div>

        {/* 搜索框 - 客户端交互 */}
        <div>
          <input
            type="text"
            placeholder="搜索股票..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-800"
          />
        </div>

        {/* 股票列表 */}
        <div className="space-y-3">
          {filteredStocks.map((stock) => (
            <div
              key={stock.symbol}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div className="flex items-center gap-3">
                {/* 收藏按钮 - 客户端交互 */}
                <button
                  onClick={() => toggleFavorite(stock.symbol)}
                  className="text-2xl transition-transform hover:scale-110"
                >
                  {stock.isFavorite ? "⭐" : "☆"}
                </button>
                <div>
                  <div className="font-bold">{stock.symbol}</div>
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">
                    {stock.name}
                  </div>
                </div>
              </div>
              <div className="text-xl font-bold">${stock.price.toFixed(2)}</div>
            </div>
          ))}
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-2">
          <Button onClick={refreshPrices} className="flex-1">
            🔄 刷新价格
          </Button>
          <Button
            onClick={() => setStocks(stocks.map(s => ({ ...s, isFavorite: false })))}
            variant="outline"
            className="flex-1"
          >
            清除收藏
          </Button>
        </div>

        {/* 特点说明 */}
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950/30">
          <div className="mb-2 font-semibold text-green-900 dark:text-green-300">
            ✅ 客户端组件的优势
          </div>
          <ul className="space-y-1 text-sm text-green-800 dark:text-green-200">
            <li>• 可以使用 useState、useEffect 等 Hooks</li>
            <li>• 支持交互功能（点击、输入等）</li>
            <li>• 可以使用浏览器 API（localStorage、window 等）</li>
            <li>• 可以实时响应用户操作</li>
            <li>• 支持动画和过渡效果</li>
          </ul>
        </div>

        {/* 限制说明 */}
        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900 dark:bg-yellow-950/30">
          <div className="mb-2 font-semibold text-yellow-900 dark:text-yellow-300">
            ⚠️ 客户端组件的限制
          </div>
          <ul className="space-y-1 text-sm text-yellow-800 dark:text-yellow-200">
            <li>• 组件代码会发送到浏览器（增加 JS 体积）</li>
            <li>• 不能直接访问后端资源（数据库、文件系统）</li>
            <li>• 需要通过 API 获取数据</li>
            <li>• 敏感信息可能暴露到客户端</li>
          </ul>
        </div>

      </CardContent>
    </Card>
  );
}

/**
 * ==================== 客户端组件核心概念 ====================
 *
 * 1. 什么是客户端组件？
 *    - 在浏览器中渲染和运行的 React 组件
 *    - 组件代码会发送到客户端
 *    - 支持交互和状态管理
 *
 * 2. 客户端组件的特点
 *    - 使用 "use client" 标记
 *    - 可以使用所有 React Hooks
 *    - 支持事件处理和交互
 *    - 可以访问浏览器 API
 *
 * 3. 适用场景
 *    - 需要交互功能的组件
 *    - 需要使用 useState、useEffect 等 Hooks
 *    - 需要访问浏览器 API
 *    - 需要实时响应用户操作
 *
 * 4. 标记方式
 *    - 文件顶部添加 "use client"
 *    - 所有导入这个组件的地方都会变成客户端
 *    - 可以在服务端组件中导入客户端组件
 */
