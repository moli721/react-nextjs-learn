/**
 * Day 3: Shadcn UI 组件库学习
 *
 * 这个页面演示：
 * 1. Card - 卡片容器
 * 2. Badge - 徽章/标签
 * 3. Avatar - 头像
 * 4. Tabs - 选项卡
 * 5. Separator - 分隔线
 * 6. Progress - 进度条
 */

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { LessonNav } from "@/components/LessonNav";

export default function ComponentsDemoPage() {
  const [progress, setProgress] = useState(33);

  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl space-y-12">

        {/* ========== 页面标题 ========== */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            <span>🎨</span>
            <span>Day 3</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            Shadcn UI 组件库
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            学习常用 UI 组件的使用方法
          </p>
        </div>

        {/* ==================== 1. Card 卡片 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">1️⃣ Card - 卡片容器</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              卡片是最常用的容器组件，用于包裹内容
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* 基础卡片 */}
            <Card>
              <CardHeader>
                <CardTitle>基础卡片</CardTitle>
                <CardDescription>这是卡片的描述文字</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">卡片内容区域，可以放置任何元素。</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full">操作按钮</Button>
              </CardFooter>
            </Card>

            {/* 投资组合卡片示例 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>苹果公司</span>
                  <Badge>持仓</Badge>
                </CardTitle>
                <CardDescription>AAPL - 科技股</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-zinc-600">当前价格</span>
                    <span className="font-bold">$182.52</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-zinc-600">持仓数量</span>
                    <span className="font-bold">50 股</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-sm text-zinc-600">持仓市值</span>
                    <span className="text-lg font-bold text-green-600">$9,126</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button variant="outline" className="flex-1">卖出</Button>
                <Button className="flex-1">买入</Button>
              </CardFooter>
            </Card>

            {/* 代码示例卡片 */}
            <Card className="bg-zinc-900 text-white">
              <CardHeader>
                <CardTitle>代码示例</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="text-xs">
                  {`<Card>
  <CardHeader>
    <CardTitle>标题</CardTitle>
    <CardDescription>
      描述
    </CardDescription>
  </CardHeader>
  <CardContent>
    内容区域
  </CardContent>
  <CardFooter>
    底部区域
  </CardFooter>
</Card>`}
                </pre>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* ==================== 2. Badge 徽章 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">2️⃣ Badge - 徽章/标签</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              用于标记状态、类别或数量
            </p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* 基础样式 */}
                <div>
                  <h3 className="mb-3 font-semibold">基础样式</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge>默认</Badge>
                    <Badge variant="secondary">次要</Badge>
                    <Badge variant="destructive">危险</Badge>
                    <Badge variant="outline">轮廓</Badge>
                  </div>
                </div>

                <Separator />

                {/* 实际应用 */}
                <div>
                  <h3 className="mb-3 font-semibold">投资平台应用</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-green-600">持仓</Badge>
                    <Badge className="bg-blue-600">自选</Badge>
                    <Badge className="bg-yellow-600">关注</Badge>
                    <Badge variant="outline" className="border-red-600 text-red-600">风险</Badge>
                    <Badge variant="secondary">已平仓</Badge>
                  </div>
                </div>

                <Separator />

                {/* 代码示例 */}
                <div>
                  <h3 className="mb-3 font-semibold">代码示例</h3>
                  <pre className="rounded bg-zinc-900 p-4 text-xs text-white">
                    {`<Badge>默认</Badge>
<Badge variant="secondary">次要</Badge>
<Badge variant="destructive">危险</Badge>
<Badge variant="outline">轮廓</Badge>
<Badge className="bg-green-600">自定义颜色</Badge>`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ==================== 3. Avatar 头像 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">3️⃣ Avatar - 头像</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              显示用户头像或图标
            </p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* 基础头像 */}
                <div>
                  <h3 className="mb-3 font-semibold">基础用法</h3>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback>李明</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback className="bg-green-600 text-white">张伟</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback className="bg-blue-600 text-white">王芳</AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                <Separator />

                {/* 不同尺寸 */}
                <div>
                  <h3 className="mb-3 font-semibold">不同尺寸</h3>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">小</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback>中</AvatarFallback>
                    </Avatar>
                    <Avatar className="h-14 w-14">
                      <AvatarFallback className="text-lg">大</AvatarFallback>
                    </Avatar>
                    <Avatar className="h-20 w-20">
                      <AvatarFallback className="text-2xl">超大</AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                <Separator />

                {/* 实际应用 */}
                <div>
                  <h3 className="mb-3 font-semibold">用户列表示例</h3>
                  <div className="space-y-3">
                    {[
                      { name: "张三", role: "投资者", status: "在线" },
                      { name: "李四", role: "分析师", status: "离线" },
                      { name: "王五", role: "基金经理", status: "在线" },
                    ].map((user, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{user.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-zinc-600 dark:text-zinc-400">{user.role}</div>
                        </div>
                        <Badge variant={user.status === "在线" ? "default" : "secondary"}>
                          {user.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* 代码示例 */}
                <div>
                  <h3 className="mb-3 font-semibold">代码示例</h3>
                  <pre className="rounded bg-zinc-900 p-4 text-xs text-white">
                    {`<Avatar>
  <AvatarImage src="图片URL" />
  <AvatarFallback>备用文字</AvatarFallback>
</Avatar>

// 自定义大小和颜色
<Avatar className="h-14 w-14">
  <AvatarFallback className="bg-blue-600 text-white">
    张三
  </AvatarFallback>
</Avatar>`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ==================== 4. Tabs 选项卡 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">4️⃣ Tabs - 选项卡</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              在多个视图之间切换
            </p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">概览</TabsTrigger>
                  <TabsTrigger value="holdings">持仓</TabsTrigger>
                  <TabsTrigger value="history">历史</TabsTrigger>
                  <TabsTrigger value="code">代码</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 pt-4">
                  <h3 className="font-semibold">投资组合概览</h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg border p-4">
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">总资产</div>
                      <div className="mt-2 text-2xl font-bold">$52,486</div>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">总收益</div>
                      <div className="mt-2 text-2xl font-bold text-green-600">+$4,286</div>
                    </div>
                    <div className="rounded-lg border p-4">
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">收益率</div>
                      <div className="mt-2 text-2xl font-bold text-green-600">+8.9%</div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="holdings" className="space-y-4 pt-4">
                  <h3 className="font-semibold">我的持仓</h3>
                  <div className="space-y-2">
                    {[
                      { symbol: "AAPL", shares: 50, value: "$9,126" },
                      { symbol: "MSFT", shares: 30, value: "$11,367" },
                      { symbol: "GOOGL", shares: 25, value: "$3,497" },
                    ].map((stock, i) => (
                      <div key={i} className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                          <div className="font-medium">{stock.symbol}</div>
                          <div className="text-sm text-zinc-600 dark:text-zinc-400">{stock.shares} 股</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{stock.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="history" className="space-y-4 pt-4">
                  <h3 className="font-semibold">交易历史</h3>
                  <div className="space-y-2">
                    {[
                      { action: "买入", symbol: "AAPL", shares: 10, price: "$182.52", date: "2024-01-15" },
                      { action: "卖出", symbol: "TSLA", shares: 5, price: "$238.72", date: "2024-01-14" },
                      { action: "买入", symbol: "MSFT", shares: 15, price: "$378.91", date: "2024-01-13" },
                    ].map((trade, i) => (
                      <div key={i} className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                          <Badge variant={trade.action === "买入" ? "default" : "secondary"}>
                            {trade.action}
                          </Badge>
                          <div>
                            <div className="font-medium">{trade.symbol}</div>
                            <div className="text-sm text-zinc-600 dark:text-zinc-400">{trade.shares} 股 @ {trade.price}</div>
                          </div>
                        </div>
                        <div className="text-sm text-zinc-600 dark:text-zinc-400">{trade.date}</div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="code" className="pt-4">
                  <pre className="rounded bg-zinc-900 p-4 text-xs text-white">
                    {`<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">概览</TabsTrigger>
    <TabsTrigger value="holdings">持仓</TabsTrigger>
  </TabsList>

  <TabsContent value="overview">
    概览内容...
  </TabsContent>

  <TabsContent value="holdings">
    持仓内容...
  </TabsContent>
</Tabs>`}
                  </pre>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>

        {/* ==================== 5. Progress 进度条 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">5️⃣ Progress - 进度条</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              显示任务或加载进度
            </p>
          </div>

          <Card>
            <CardContent className="space-y-6 pt-6">
              {/* 基础进度条 */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>投资目标完成度</span>
                  <span className="font-medium">{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>

              <Separator />

              {/* 多个进度条 */}
              <div className="space-y-4">
                <h3 className="font-semibold">投资组合配置</h3>
                {[
                  { name: "科技股", value: 65, color: "bg-blue-600" },
                  { name: "金融股", value: 20, color: "bg-green-600" },
                  { name: "消费股", value: 15, color: "bg-yellow-600" },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{item.name}</span>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                      <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <Separator />

              {/* 交互示例 */}
              <div className="space-y-3">
                <h3 className="font-semibold">交互示例</h3>
                <div className="flex gap-2">
                  <Button onClick={() => setProgress(Math.max(0, progress - 10))} variant="outline">
                    -10%
                  </Button>
                  <Button onClick={() => setProgress(Math.min(100, progress + 10))}>
                    +10%
                  </Button>
                  <Button onClick={() => setProgress(0)} variant="secondary">
                    重置
                  </Button>
                </div>
              </div>

              <Separator />

              {/* 代码示例 */}
              <div>
                <h3 className="mb-3 font-semibold">代码示例</h3>
                <pre className="rounded bg-zinc-900 p-4 text-xs text-white">
                  {`const [progress, setProgress] = useState(33);

<Progress value={progress} />

// 自定义颜色
<div className="h-2 w-full bg-zinc-200 rounded-full">
  <div
    className="h-full bg-blue-600 rounded-full"
    style={{ width: \`\${progress}%\` }}
  />
</div>`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ==================== Day 3 总结 ==================== */}
        <section>
          <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/30">
            <CardContent className="pt-6">
              <h2 className="mb-4 text-xl font-semibold text-green-900 dark:text-green-300">
                🎯 Day 3 学习总结
              </h2>
              <div className="space-y-3 text-green-800 dark:text-green-200">
                <div className="flex gap-2">
                  <span>✅</span>
                  <div>
                    <strong>Card</strong> - 最常用的容器组件，有 Header、Content、Footer 三部分
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>✅</span>
                  <div>
                    <strong>Badge</strong> - 小标签，用于显示状态、类别，支持多种样式变体
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>✅</span>
                  <div>
                    <strong>Avatar</strong> - 显示头像，支持图片和备用文字，可自定义大小和颜色
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>✅</span>
                  <div>
                    <strong>Tabs</strong> - 选项卡切换，适合展示多个视图的数据
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>✅</span>
                  <div>
                    <strong>Progress</strong> - 进度条，可以用于显示完成度、配置比例等
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>✅</span>
                  <div>
                    <strong>Separator</strong> - 分隔线，用于分隔不同区域
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ==================== 练习任务 ==================== */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle>🎮 练习任务</CardTitle>
              <CardDescription>尝试使用这些组件创建自己的界面</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="mb-2 font-semibold">初级任务 ⭐</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>修改 Card 的颜色和样式</li>
                  <li>创建不同颜色的 Badge</li>
                  <li>添加更多的 Avatar</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold">中级任务 ⭐⭐</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>创建一个用户个人资料卡片（Card + Avatar + Badge）</li>
                  <li>创建一个带 Tabs 的数据展示面板</li>
                  <li>使用 Progress 显示投资目标完成度</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold">高级任务 ⭐⭐⭐</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                  <li>组合使用所有组件创建一个完整的投资仪表盘</li>
                  <li>添加动画效果（使用 Tailwind CSS）</li>
                  <li>实现组件之间的数据联动</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ========== 学习导航 ========== */}
        <LessonNav
          prevLesson={{
            title: "Day 2: 市场数据",
            href: "/market"
          }}
          nextLesson={{
            title: "Day 4: React Hooks",
            href: "/hooks-demo"
          }}
        />

      </div>
    </div>
  );
}

/**
 * ==================== Shadcn UI 组件总结 ====================
 *
 * 1. 组件特点
 *    - 基于 Radix UI，无障碍访问性好
 *    - 使用 Tailwind CSS 样式
 *    - 可以直接修改源代码自定义
 *
 * 2. 使用方式
 *    - 导入组件：import { Card } from "@/components/ui/card"
 *    - 直接使用：<Card>...</Card>
 *    - 组合使用：多个组件组合创建复杂 UI
 *
 * 3. 自定义样式
 *    - 使用 className 添加 Tailwind 类
 *    - 修改 components/ui/ 下的源代码
 *    - 在 globals.css 中修改 CSS 变量
 */
