/**
 * Day 5: 服务端组件示例
 *
 * 这是一个服务端组件（Server Component）
 * 特点：
 * 1. 没有 "use client" 标记
 * 2. 可以直接访问后端资源（数据库、文件系统）
 * 3. 不能使用 useState、useEffect 等 Hooks
 * 4. 不能使用浏览器 API
 * 5. 可以是 async 函数
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ==================== 模拟数据获取函数 ====================
// 在服务端组件中，可以直接调用异步函数获取数据
async function getStockData() {
  // 模拟数据库查询或 API 调用
  // 在真实项目中，这里可以是：
  // - 数据库查询：const data = await db.stocks.findMany();
  // - API 调用：const res = await fetch('https://api.example.com/stocks');
  // - 文件系统读取：const data = await fs.readFile('data.json');

  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));

  return [
    {
      symbol: "AAPL",
      name: "苹果公司",
      price: 182.52,
      change: 2.34,
      changePercent: 1.30,
      volume: "52.3M",
      marketCap: "2.87T"
    },
    {
      symbol: "MSFT",
      name: "微软",
      price: 378.91,
      change: 8.45,
      changePercent: 2.28,
      volume: "28.7M",
      marketCap: "2.81T"
    },
    {
      symbol: "GOOGL",
      name: "谷歌",
      price: 139.87,
      change: -2.45,
      changePercent: -1.72,
      volume: "19.5M",
      marketCap: "1.76T"
    }
  ];
}

// ==================== 服务端组件 ====================
// 注意：这个组件是 async 函数
export async function ServerStockList() {
  // 在服务端直接获取数据
  const stocks = await getStockData();

  // 获取当前服务器时间
  const serverTime = new Date().toLocaleString('zh-CN', {
    timeZone: 'Asia/Shanghai'
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>服务端组件示例</CardTitle>
            <CardDescription>
              数据在服务器端获取和渲染
            </CardDescription>
          </div>
          <Badge className="bg-blue-600">Server Component</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">

        {/* 服务器信息 */}
        <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-950/30">
          <div className="mb-2 font-semibold text-blue-900 dark:text-blue-300">
            🖥️ 服务端信息
          </div>
          <div className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
            <div>• 渲染位置：服务器</div>
            <div>• 服务器时间：{serverTime}</div>
            <div>• 数据源：模拟数据库</div>
            <div>• JavaScript 体积：0 KB（不发送到客户端）</div>
          </div>
        </div>

        {/* 股票列表 */}
        <div className="space-y-3">
          {stocks.map((stock) => {
            const isPositive = stock.change >= 0;
            return (
              <div
                key={stock.symbol}
                className="flex items-center justify-between rounded-lg border p-4"
              >
                <div>
                  <div className="font-bold">{stock.symbol}</div>
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">
                    {stock.name}
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">
                    成交量: {stock.volume} | 市值: {stock.marketCap}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold">${stock.price}</div>
                  <div className={`text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
                    {isPositive ? "+" : ""}{stock.change} ({isPositive ? "+" : ""}{stock.changePercent}%)
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 特点说明 */}
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950/30">
          <div className="mb-2 font-semibold text-green-900 dark:text-green-300">
            ✅ 服务端组件的优势
          </div>
          <ul className="space-y-1 text-sm text-green-800 dark:text-green-200">
            <li>• 可以直接访问数据库和后端资源</li>
            <li>• 不增加客户端 JavaScript 体积</li>
            <li>• SEO 友好，内容在服务器渲染</li>
            <li>• 首屏加载更快</li>
            <li>• 敏感信息不会暴露到客户端</li>
          </ul>
        </div>

        {/* 限制说明 */}
        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900 dark:bg-yellow-950/30">
          <div className="mb-2 font-semibold text-yellow-900 dark:text-yellow-300">
            ⚠️ 服务端组件的限制
          </div>
          <ul className="space-y-1 text-sm text-yellow-800 dark:text-yellow-200">
            <li>• 不能使用 useState、useEffect 等 Hooks</li>
            <li>• 不能使用浏览器 API（localStorage、window 等）</li>
            <li>• 不能添加事件处理（onClick、onChange 等）</li>
            <li>• 不能使用 Context API</li>
          </ul>
        </div>

      </CardContent>
    </Card>
  );
}

/**
 * ==================== 服务端组件核心概念 ====================
 *
 * 1. 什么是服务端组件？
 *    - 在服务器上渲染的 React 组件
 *    - 渲染结果（HTML）发送给客户端
 *    - 组件代码不会发送到浏览器
 *
 * 2. 服务端组件的特点
 *    - 默认行为：Next.js 13+ 中，所有组件默认是服务端组件
 *    - 可以是 async 函数
 *    - 可以直接访问后端资源
 *    - 不增加客户端 JavaScript 体积
 *
 * 3. 适用场景
 *    - 数据获取和展示
 *    - 静态内容渲染
 *    - SEO 要求高的页面
 *    - 需要访问后端资源的组件
 *
 * 4. 数据获取
 *    - 直接在组件中 await 异步操作
 *    - 可以访问数据库、文件系统、环境变量
 *    - 不需要 API 路由（Route Handlers）
 */
