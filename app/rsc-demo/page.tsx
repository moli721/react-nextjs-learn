/**
 * Day 5: Next.js 服务端组件 vs 客户端组件
 *
 * 这个页面演示：
 * 1. 服务端组件和客户端组件的区别
 * 2. 如何组合使用两种组件
 * 3. 各自的优势和限制
 * 4. 最佳实践建议
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ServerStockList } from "@/components/ServerStockList";
import { ClientStockList } from "@/components/ClientStockList";
import { LessonNav } from "@/components/LessonNav";

// ==================== 这是一个服务端组件（默认） ====================
export default async function RSCDemoPage() {
  // 在服务端组件中可以直接获取数据
  const serverData = {
    pageLoadTime: new Date().toISOString(),
    environment: "production",
    nodeVersion: process.version,
  };

  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl space-y-12">

        {/* ========== 页面标题 ========== */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            <span>⚡</span>
            <span>Day 5</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            服务端组件 vs 客户端组件
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            理解 Next.js 的渲染模式和组件类型
          </p>
        </div>

        {/* ==================== 核心概念 ==================== */}
        <Card className="border-purple-200 bg-purple-50 dark:border-purple-900 dark:bg-purple-950/30">
          <CardHeader>
            <CardTitle className="text-purple-900 dark:text-purple-300">
              📚 核心概念
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-800 dark:text-purple-200">
            <div>
              <h3 className="mb-2 font-semibold">服务端组件（Server Components）</h3>
              <p className="text-sm">
                在服务器上渲染，HTML 发送给客户端。可以直接访问后端资源，不增加客户端 JS 体积。
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">客户端组件（Client Components）</h3>
              <p className="text-sm">
                在浏览器中运行，支持交互和状态管理。使用 "use client" 标记，代码会发送到客户端。
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">默认行为</h3>
              <p className="text-sm">
                Next.js 13+ App Router 中，所有组件默认是服务端组件，需要交互时才标记为客户端组件。
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ==================== 对比表格 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">📊 功能对比</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              服务端组件和客户端组件的详细对比
            </p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="pb-3 text-left font-semibold">功能</th>
                      <th className="pb-3 text-center font-semibold">
                        <Badge className="bg-blue-600">Server Component</Badge>
                      </th>
                      <th className="pb-3 text-center font-semibold">
                        <Badge className="bg-green-600">Client Component</Badge>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="py-3">获取数据</td>
                      <td className="py-3 text-center">✅ 直接访问后端</td>
                      <td className="py-3 text-center">❌ 需要通过 API</td>
                    </tr>
                    <tr>
                      <td className="py-3">使用 useState</td>
                      <td className="py-3 text-center">❌</td>
                      <td className="py-3 text-center">✅</td>
                    </tr>
                    <tr>
                      <td className="py-3">使用 useEffect</td>
                      <td className="py-3 text-center">❌</td>
                      <td className="py-3 text-center">✅</td>
                    </tr>
                    <tr>
                      <td className="py-3">事件处理（onClick）</td>
                      <td className="py-3 text-center">❌</td>
                      <td className="py-3 text-center">✅</td>
                    </tr>
                    <tr>
                      <td className="py-3">浏览器 API</td>
                      <td className="py-3 text-center">❌</td>
                      <td className="py-3 text-center">✅</td>
                    </tr>
                    <tr>
                      <td className="py-3">访问数据库</td>
                      <td className="py-3 text-center">✅</td>
                      <td className="py-3 text-center">❌</td>
                    </tr>
                    <tr>
                      <td className="py-3">访问文件系统</td>
                      <td className="py-3 text-center">✅</td>
                      <td className="py-3 text-center">❌</td>
                    </tr>
                    <tr>
                      <td className="py-3">使用环境变量</td>
                      <td className="py-3 text-center">✅ 所有变量</td>
                      <td className="py-3 text-center">✅ NEXT_PUBLIC_ 开头</td>
                    </tr>
                    <tr>
                      <td className="py-3">SEO</td>
                      <td className="py-3 text-center">✅ 优秀</td>
                      <td className="py-3 text-center">⚠️ 需要水合</td>
                    </tr>
                    <tr>
                      <td className="py-3">JS 体积</td>
                      <td className="py-3 text-center">✅ 0 KB</td>
                      <td className="py-3 text-center">❌ 增加体积</td>
                    </tr>
                    <tr>
                      <td className="py-3">可以是 async</td>
                      <td className="py-3 text-center">✅</td>
                      <td className="py-3 text-center">❌</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ==================== 实战示例 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">🎮 实战示例</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              对比两种组件的实际效果
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* 服务端组件示例 */}
            <ServerStockList />

            {/* 客户端组件示例 */}
            <ClientStockList />
          </div>
        </section>

        {/* ==================== 组合使用 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">🔄 组合使用</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              如何在同一个页面中使用两种组件
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>组件组合策略</CardTitle>
              <CardDescription>服务端组件和客户端组件的嵌套规则</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">

              <div className="rounded-lg bg-zinc-900 p-4 text-white">
                <div className="mb-2 text-sm font-semibold">💻 代码示例</div>
                <pre className="text-xs">
{`// ✅ 正确：服务端组件中导入客户端组件
// app/page.tsx（服务端组件）
import { ClientButton } from './ClientButton'; // 客户端组件

export default async function Page() {
  const data = await fetchData(); // 服务端获取数据

  return (
    <div>
      <h1>{data.title}</h1>
      <ClientButton /> {/* 客户端组件 */}
    </div>
  );
}

// ✅ 正确：将服务端组件作为 children 传递
<ClientWrapper>
  <ServerComponent /> {/* 作为 children 传递 */}
</ClientWrapper>

// ❌ 错误：客户端组件中直接导入服务端组件
"use client"
import { ServerComponent } from './ServerComponent'; // ❌

export function ClientComponent() {
  return <ServerComponent />; // 会变成客户端组件
}`}
                </pre>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950/30">
                  <div className="mb-2 font-semibold text-green-900 dark:text-green-300">
                    ✅ 正确做法
                  </div>
                  <ul className="space-y-1 text-sm text-green-800 dark:text-green-200">
                    <li>• 服务端组件中导入客户端组件</li>
                    <li>• 将服务端组件作为 props 或 children 传递</li>
                    <li>• 尽量在组件树的叶子节点使用客户端组件</li>
                    <li>• 只在需要交互时才使用客户端组件</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30">
                  <div className="mb-2 font-semibold text-red-900 dark:text-red-300">
                    ❌ 错误做法
                  </div>
                  <ul className="space-y-1 text-sm text-red-800 dark:text-red-200">
                    <li>• 客户端组件中直接导入服务端组件</li>
                    <li>• 给所有组件都加 "use client"</li>
                    <li>• 在客户端组件中访问后端资源</li>
                    <li>• 不必要的组件标记为客户端</li>
                  </ul>
                </div>
              </div>

            </CardContent>
          </Card>
        </section>

        {/* ==================== 使用场景 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">🎯 使用场景</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              什么时候使用哪种组件
            </p>
          </div>

          <Tabs defaultValue="server" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="server">
                <Badge className="mr-2 bg-blue-600">Server</Badge>
                服务端组件
              </TabsTrigger>
              <TabsTrigger value="client">
                <Badge className="mr-2 bg-green-600">Client</Badge>
                客户端组件
              </TabsTrigger>
            </TabsList>

            <TabsContent value="server" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>适合使用服务端组件的场景</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">📊 数据获取</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        直接从数据库、API 或文件系统获取数据，无需额外的 API 路由
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">🔒 敏感信息</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        处理 API 密钥、数据库凭证等敏感信息，不会暴露到客户端
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">📄 静态内容</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        展示不需要交互的内容，如文章、产品列表、数据报表等
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">🚀 性能优化</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        减少客户端 JavaScript 体积，提升首屏加载速度
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">🔍 SEO</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        需要良好的搜索引擎优化，内容在服务器完整渲染
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">💾 大型依赖</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        使用大型 npm 包，不希望增加客户端 bundle 体积
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <div className="mb-2 text-sm font-semibold">💻 示例代码</div>
                    <pre className="text-xs">
{`// 服务端组件示例
export default async function ProductPage() {
  // 直接访问数据库
  const products = await db.products.findMany();

  // 使用环境变量（安全）
  const apiKey = process.env.SECRET_API_KEY;

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="client" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>适合使用客户端组件的场景</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">🖱️ 交互功能</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        按钮点击、表单输入、拖拽等需要用户交互的组件
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">📊 状态管理</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        需要使用 useState、useReducer 管理组件状态
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">⏱️ 副作用</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        需要使用 useEffect 处理定时器、订阅等副作用
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">🌐 浏览器 API</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        需要访问 localStorage、window、document 等浏览器 API
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">🎨 动画效果</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        实现复杂的动画和过渡效果
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="mb-2 font-semibold">🔄 实时更新</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        需要实时响应用户操作或外部数据变化
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <div className="mb-2 text-sm font-semibold">💻 示例代码</div>
                    <pre className="text-xs">
{`// 客户端组件示例
"use client"

import { useState, useEffect } from 'react';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    // 使用浏览器 API
    const saved = localStorage.getItem('lastSearch');
    if (saved) setQuery(saved);
  }, []);

  const handleSearch = async () => {
    const res = await fetch(\`/api/search?q=\${query}\`);
    const data = await res.json();
    setResults(data);
  };

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>搜索</button>
      {/* 结果显示 */}
    </div>
  );
}`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* ==================== 最佳实践 ==================== */}
        <section>
          <Card className="border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/30">
            <CardContent className="pt-6">
              <h2 className="mb-4 text-xl font-semibold text-blue-900 dark:text-blue-300">
                💡 最佳实践建议
              </h2>
              <div className="space-y-3 text-blue-800 dark:text-blue-200">
                <div className="flex gap-2">
                  <span>1️⃣</span>
                  <div>
                    <strong>默认使用服务端组件</strong>
                    <p className="text-sm">只在需要交互或使用 Hooks 时才使用客户端组件</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>2️⃣</span>
                  <div>
                    <strong>将客户端组件推到组件树的叶子节点</strong>
                    <p className="text-sm">尽可能晚地引入客户端组件，减少客户端 JS</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>3️⃣</span>
                  <div>
                    <strong>合理拆分组件</strong>
                    <p className="text-sm">将交互部分独立为客户端组件，展示部分保持服务端</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>4️⃣</span>
                  <div>
                    <strong>通过 props 传递数据</strong>
                    <p className="text-sm">服务端组件获取数据，通过 props 传递给客户端组件</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>5️⃣</span>
                  <div>
                    <strong>避免不必要的 "use client"</strong>
                    <p className="text-sm">不要给所有组件都加上 "use client"，会失去服务端优势</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ==================== Day 5 总结 ==================== */}
        <section>
          <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/30">
            <CardContent className="pt-6">
              <h2 className="mb-4 text-xl font-semibold text-green-900 dark:text-green-300">
                🎯 Day 5 学习总结
              </h2>
              <div className="space-y-3 text-green-800 dark:text-green-200">
                <div>✅ <strong>服务端组件</strong> - 默认组件类型，可以访问后端资源，不增加客户端 JS</div>
                <div>✅ <strong>客户端组件</strong> - 使用 "use client" 标记，支持交互和 Hooks</div>
                <div>✅ <strong>组合使用</strong> - 服务端组件可以导入客户端组件，反之不可</div>
                <div>✅ <strong>使用场景</strong> - 数据获取用服务端，交互功能用客户端</div>
                <div>✅ <strong>最佳实践</strong> - 默认服务端组件，只在必要时使用客户端组件</div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ========== 学习导航 ========== */}
        <LessonNav
          prevLesson={{
            title: "Day 4: React Hooks",
            href: "/hooks-demo"
          }}
          nextLesson={{
            title: "Day 6: 表单处理",
            href: "/form-demo"
          }}
        />

      </div>
    </div>
  );
}

/**
 * ==================== Next.js 组件模式总结 ====================
 *
 * 1. 组件类型
 *    - 服务端组件（默认）：在服务器渲染
 *    - 客户端组件（"use client"）：在浏览器运行
 *
 * 2. 选择原则
 *    - 数据获取 → 服务端组件
 *    - 交互功能 → 客户端组件
 *    - 静态内容 → 服务端组件
 *    - 状态管理 → 客户端组件
 *
 * 3. 性能优化
 *    - 尽量使用服务端组件减少 JS 体积
 *    - 将客户端组件推到叶子节点
 *    - 合理拆分组件粒度
 *
 * 4. 数据流
 *    - 服务端组件获取数据
 *    - 通过 props 传递给客户端组件
 *    - 客户端组件处理交互和状态
 */
