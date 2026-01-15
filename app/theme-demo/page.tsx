/**
 * Day 7: 深色模式综合演示页面
 *
 * 这个页面综合展示：
 * 1. next-themes 的完整使用
 * 2. 深色模式下的所有组件样式
 * 3. 前 6 天学到的所有知识点整合
 */

"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { LessonNav } from "@/components/LessonNav";

export default function ThemeDemoPage() {
  const { theme, systemTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [stockPrice, setStockPrice] = useState(3580.50);
  const [progress, setProgress] = useState(0);

  // 防止服务端渲染时的主题闪烁
  useEffect(() => {
    setMounted(true);
  }, []);

  // 模拟实时股价更新
  useEffect(() => {
    const timer = setInterval(() => {
      setStockPrice(prev => {
        const change = (Math.random() - 0.5) * 10;
        return Math.max(3500, Math.min(3600, prev + change));
      });
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  // 模拟加载进度
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 10));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return null; // 避免服务端渲染时的不匹配
  }

  const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* ==================== 页面标题 ==================== */}
        <div className="mb-8 space-y-3 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            <span>🌓</span>
            <span>Day 7</span>
          </div>
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            深色模式 + 知识整合
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            完整的主题系统 + 前 6 天所有知识点综合展示
          </p>
        </div>

        {/* ==================== 主题状态卡片 ==================== */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>🌓 当前主题状态</CardTitle>
            <CardDescription>实时显示主题配置和系统信息</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
                <div className="text-sm text-zinc-600 dark:text-zinc-400">用户选择</div>
                <div className="mt-1 text-2xl font-bold">
                  {theme === "light" && "☀️ 浅色"}
                  {theme === "dark" && "🌙 深色"}
                  {theme === "system" && "💻 系统"}
                </div>
              </div>

              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
                <div className="text-sm text-zinc-600 dark:text-zinc-400">系统主题</div>
                <div className="mt-1 text-2xl font-bold">
                  {systemTheme === "light" ? "☀️ 浅色" : "🌙 深色"}
                </div>
              </div>

              <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-700 dark:bg-zinc-800">
                <div className="text-sm text-zinc-600 dark:text-zinc-400">实际显示</div>
                <div className="mt-1 text-2xl font-bold">
                  {currentTheme === "light" ? "☀️ 浅色" : "🌙 深色"}
                </div>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setTheme("light")} variant={theme === "light" ? "default" : "outline"}>
                ☀️ 切换浅色
              </Button>
              <Button onClick={() => setTheme("dark")} variant={theme === "dark" ? "default" : "outline"}>
                🌙 切换深色
              </Button>
              <Button onClick={() => setTheme("system")} variant={theme === "system" ? "default" : "outline"}>
                💻 跟随系统
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ==================== 知识点整合 Tabs ==================== */}
        <Tabs defaultValue="day1" className="mb-8">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="day1">Day 1</TabsTrigger>
            <TabsTrigger value="day2">Day 2</TabsTrigger>
            <TabsTrigger value="day3">Day 3</TabsTrigger>
            <TabsTrigger value="day4">Day 4</TabsTrigger>
            <TabsTrigger value="day5">Day 5</TabsTrigger>
            <TabsTrigger value="day6">Day 6</TabsTrigger>
            <TabsTrigger value="day7">Day 7</TabsTrigger>
          </TabsList>

          {/* Day 1: React 基础 */}
          <TabsContent value="day1" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Day 1: React 基础 - Props、State、事件处理</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-lg border p-4">
                    <h3 className="mb-2 font-semibold">📊 实时股价（useState 演示）</h3>
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                      ¥{stockPrice.toFixed(2)}
                    </div>
                    <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      每 2 秒自动更新 - 使用 useState + useEffect
                    </div>
                  </div>

                  <div className="rounded-lg border p-4">
                    <h3 className="mb-2 font-semibold">🎯 条件渲染示例</h3>
                    <Badge variant={stockPrice > 3550 ? "default" : "destructive"}>
                      {stockPrice > 3550 ? "📈 上涨" : "📉 下跌"}
                    </Badge>
                    <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      根据价格动态显示不同状态
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Day 2: 路由 */}
          <TabsContent value="day2" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Day 2: Next.js 路由与导航</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">app/page.tsx</span>
                    <span>→</span>
                    <code className="rounded bg-zinc-100 px-2 py-1 dark:bg-zinc-800">/</code>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">app/portfolio/page.tsx</span>
                    <span>→</span>
                    <code className="rounded bg-zinc-100 px-2 py-1 dark:bg-zinc-800">/portfolio</code>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">app/theme-demo/page.tsx</span>
                    <span>→</span>
                    <code className="rounded bg-zinc-100 px-2 py-1 dark:bg-zinc-800">/theme-demo</code>
                  </div>
                  <Separator />
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">
                    ✅ 文件系统路由 ✅ Link 组件导航 ✅ usePathname Hook
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Day 3: Shadcn UI */}
          <TabsContent value="day3" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Day 3: Shadcn UI 组件库</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <h4 className="font-semibold">卡片组件</h4>
                    <Card className="p-4 text-center">
                      <div className="text-2xl">📦</div>
                      <div className="mt-2 text-sm">Card</div>
                    </Card>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">徽章组件</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge>默认</Badge>
                      <Badge variant="secondary">次要</Badge>
                      <Badge variant="destructive">危险</Badge>
                      <Badge variant="outline">轮廓</Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">头像组件</h4>
                    <div className="flex gap-2">
                      <Avatar>
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                      <Avatar>
                        <AvatarFallback>US</AvatarFallback>
                      </Avatar>
                      <Avatar>
                        <AvatarFallback>JP</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Day 4: Hooks */}
          <TabsContent value="day4" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Day 4: React Hooks - useState & useEffect</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium">加载进度（useEffect 定时器）</span>
                      <span className="text-sm font-mono">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>

                  <Separator />

                  <div className="grid gap-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400">✓</span>
                      <span>useState 管理组件状态</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400">✓</span>
                      <span>useEffect 处理副作用（定时器、数据获取）</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400">✓</span>
                      <span>cleanup 函数清理副作用</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400">✓</span>
                      <span>依赖数组控制执行时机</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Day 5: RSC */}
          <TabsContent value="day5" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Day 5: 服务端组件 vs 客户端组件</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
                    <h4 className="mb-2 font-semibold text-blue-900 dark:text-blue-100">⚡ 服务端组件</h4>
                    <ul className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                      <li>✓ 默认类型</li>
                      <li>✓ 可以 async/await</li>
                      <li>✓ 直接访问后端</li>
                      <li>✓ 0 KB JavaScript</li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-purple-200 bg-purple-50 p-4 dark:border-purple-900 dark:bg-purple-950">
                    <h4 className="mb-2 font-semibold text-purple-900 dark:text-purple-100">🎨 客户端组件</h4>
                    <ul className="space-y-1 text-sm text-purple-800 dark:text-purple-200">
                      <li>✓ 需要 "use client"</li>
                      <li>✓ 可以用 Hooks</li>
                      <li>✓ 可以交互</li>
                      <li>✓ 浏览器 API</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Day 6: 表单 */}
          <TabsContent value="day6" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Day 6: 表单处理与验证</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                      <span className="text-xl">📝</span>
                    </div>
                    <div>
                      <div className="font-semibold">React Hook Form</div>
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">高性能表单管理</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                      <span className="text-xl">✅</span>
                    </div>
                    <div>
                      <div className="font-semibold">Zod Schema</div>
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">TypeScript 类型安全验证</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                      <span className="text-xl">🎨</span>
                    </div>
                    <div>
                      <div className="font-semibold">Shadcn Form</div>
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">美观的表单组件</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Day 7: 深色模式 */}
          <TabsContent value="day7" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Day 7: 深色模式完整方案</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid gap-3 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="font-mono text-xs text-zinc-500">1.</span>
                      <div>
                        <div className="font-semibold">安装 next-themes</div>
                        <code className="text-xs text-zinc-600 dark:text-zinc-400">pnpm add next-themes</code>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <span className="font-mono text-xs text-zinc-500">2.</span>
                      <div>
                        <div className="font-semibold">创建 ThemeProvider</div>
                        <code className="text-xs text-zinc-600 dark:text-zinc-400">components/ThemeProvider.tsx</code>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <span className="font-mono text-xs text-zinc-500">3.</span>
                      <div>
                        <div className="font-semibold">创建 ThemeToggle</div>
                        <code className="text-xs text-zinc-600 dark:text-zinc-400">components/ThemeToggle.tsx</code>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <span className="font-mono text-xs text-zinc-500">4.</span>
                      <div>
                        <div className="font-semibold">配置 Layout</div>
                        <code className="text-xs text-zinc-600 dark:text-zinc-400">app/layout.tsx + suppressHydrationWarning</code>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <span className="font-mono text-xs text-zinc-500">5.</span>
                      <div>
                        <div className="font-semibold">使用 dark: 前缀</div>
                        <code className="text-xs text-zinc-600 dark:text-zinc-400">className="bg-white dark:bg-zinc-900"</code>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white">
                    <div className="text-lg font-bold">🎉 恭喜完成 7 天学习！</div>
                    <div className="mt-1 text-sm opacity-90">
                      你已经掌握了 React、Next.js 和 Shadcn UI 的核心知识
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* ==================== 总结卡片 ==================== */}
        <Card className="border-2 border-blue-500 dark:border-blue-400">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>🎓</span>
              <span>7 天学习路线回顾</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Badge>Day 1</Badge>
                  <span>React 基础 - 组件、Props、State</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Badge>Day 2</Badge>
                  <span>Next.js 路由 - App Router、Link</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Badge>Day 3</Badge>
                  <span>Shadcn UI - 组件库集成</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Badge>Day 4</Badge>
                  <span>React Hooks - useState、useEffect</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Badge>Day 5</Badge>
                  <span>RSC - 服务端 vs 客户端组件</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Badge>Day 6</Badge>
                  <span>表单处理 - RHF + Zod + Shadcn</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Badge variant="default">Day 7</Badge>
                  <span className="font-semibold">深色模式 - 完整主题系统</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-2xl">🏆</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">知识整合完成！</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* ========== 学习导航 ========== */}
        <LessonNav
          prevLesson={{
            title: "Day 6: 表单处理",
            href: "/form-demo"
          }}
        />

      </div>
    </div>
  );
}

/**
 * ==================== Day 7 深色模式关键点 ====================
 *
 * 1. next-themes 配置
 *    - ThemeProvider 包裹整个应用
 *    - attribute="class" 使用 class 切换
 *    - defaultTheme="system" 默认跟随系统
 *    - enableSystem 启用系统检测
 *
 * 2. 防止闪烁
 *    - suppressHydrationWarning 在 <html> 标签
 *    - mounted 状态检查避免不匹配
 *    - ThemeProvider 的 disableTransitionOnChange
 *
 * 3. useTheme Hook
 *    - theme: 用户设置 ("light" | "dark" | "system")
 *    - systemTheme: 系统主题
 *    - setTheme: 切换主题函数
 *
 * 4. Tailwind 深色模式
 *    - dark: 前缀自动切换样式
 *    - 支持所有 Tailwind 工具类
 *    - 渐变、边框、阴影都自动适配
 *
 * 5. 最佳实践
 *    - 始终提供 dark: 版本
 *    - 使用语义化颜色（zinc、slate）
 *    - 测试浅色和深色模式
 *    - 保持对比度可访问性
 */
