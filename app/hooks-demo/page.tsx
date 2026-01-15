/**
 * Day 4: React Hooks 深入学习
 *
 * 这个页面演示：
 * 1. useState 进阶：管理复杂状态
 * 2. useEffect 详解：副作用处理
 * 3. 依赖数组的作用
 * 4. 清理函数的使用
 * 5. 实时数据模拟
 */

"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { LiveStockTracker } from "@/components/LiveStockTracker";
import { LessonNav } from "@/components/LessonNav";

export default function HooksDemoPage() {
  // ==================== 示例 1: useState 管理不同类型的数据 ====================
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "张三", age: 25 });
  const [todos, setTodos] = useState<string[]>(["学习 React", "学习 Next.js"]);

  // ==================== 示例 2: useEffect 监听状态变化 ====================
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (count > 0) {
      setMessage(`你已经点击了 ${count} 次按钮`);
    }
  }, [count]); // 依赖数组：只在 count 变化时执行

  // ==================== 示例 3: useEffect 实现计时器 ====================
  const [seconds, setSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    if (!isTimerRunning) return;

    const timer = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // 清理函数
    return () => clearInterval(timer);
  }, [isTimerRunning]);

  // ==================== 事件处理函数 ====================
  const addTodo = () => {
    const newTodo = `新任务 ${todos.length + 1}`;
    setTodos([...todos, newTodo]); // 数组 State 更新
  };

  const updateUser = () => {
    setUser({ ...user, age: user.age + 1 }); // 对象 State 更新
  };

  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl space-y-12">

        {/* ========== 页面标题 ========== */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            <span>🎣</span>
            <span>Day 4</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            React Hooks 深入学习
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            掌握 useState 和 useEffect 的高级用法
          </p>
        </div>

        {/* ==================== 核心概念介绍 ==================== */}
        <Card className="border-purple-200 bg-purple-50 dark:border-purple-900 dark:bg-purple-950/30">
          <CardHeader>
            <CardTitle className="text-purple-900 dark:text-purple-300">
              📚 核心概念
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-800 dark:text-purple-200">
            <div>
              <h3 className="mb-2 font-semibold">1. useState - 状态管理</h3>
              <p className="text-sm">
                用于在函数组件中添加状态。状态改变时，组件会重新渲染。
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">2. useEffect - 副作用处理</h3>
              <p className="text-sm">
                用于处理副作用操作，如数据获取、订阅、定时器等。
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">3. 依赖数组</h3>
              <p className="text-sm">
                控制 useEffect 的执行时机。空数组只执行一次，有依赖项时在依赖变化时执行。
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">4. 清理函数</h3>
              <p className="text-sm">
                返回的函数会在组件卸载或依赖变化时执行，用于清理资源。
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ==================== 实战项目：实时股票追踪器 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">🎮 实战项目：实时股票追踪器</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              综合运用 useState 和 useEffect
            </p>
          </div>

          <LiveStockTracker />

          <Card className="bg-zinc-900 text-white">
            <CardHeader>
              <CardTitle>💻 核心代码讲解</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto text-xs">
{`// 1. 管理多个 State
const [isRunning, setIsRunning] = useState(false);      // 布尔值
const [stock, setStock] = useState<StockData>({...});   // 对象
const [priceHistory, setPriceHistory] = useState([]);   // 数组
const [updateCount, setUpdateCount] = useState(0);      // 数字

// 2. useEffect 实现定时更新
useEffect(() => {
  if (!isRunning) return;

  const timer = setInterval(() => {
    // 更新价格
    setStock({...stock, price: newPrice});
    // 添加历史记录
    setPriceHistory(prev => [...prev, newRecord]);
  }, 2000);

  // ⚠️ 清理函数：清除定时器
  return () => clearInterval(timer);

}, [isRunning]); // 依赖数组

// 3. 监听特定状态变化
useEffect(() => {
  if (stock.price > 185) {
    console.log("价格警告");
  }
}, [stock.price]); // 只在价格变化时执行`}
              </pre>
            </CardContent>
          </Card>
        </section>

        {/* ==================== useState 详解 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">1️⃣ useState 详解</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              管理不同类型的状态数据
            </p>
          </div>

          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">基础类型</TabsTrigger>
              <TabsTrigger value="object">对象</TabsTrigger>
              <TabsTrigger value="array">数组</TabsTrigger>
              <TabsTrigger value="tips">注意事项</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>基础类型 State（数字、字符串、布尔）</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* 数字 State */}
                  <div className="rounded-lg border p-4">
                    <h3 className="mb-3 font-semibold">数字 State</h3>
                    <div className="flex items-center gap-4">
                      <div className="text-3xl font-bold">{count}</div>
                      <div className="flex gap-2">
                        <Button onClick={() => setCount(count + 1)}>+1</Button>
                        <Button onClick={() => setCount(count - 1)} variant="outline">-1</Button>
                        <Button onClick={() => setCount(0)} variant="secondary">重置</Button>
                      </div>
                    </div>
                    {message && (
                      <div className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                        {message}
                      </div>
                    )}
                  </div>

                  {/* 代码示例 */}
                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <pre className="text-xs">
{`// 创建数字 State
const [count, setCount] = useState(0);

// 更新方式 1：直接设置新值
setCount(5);

// 更新方式 2：使用函数（推荐）
setCount(prev => prev + 1);

// 点击按钮时更新
<Button onClick={() => setCount(count + 1)}>+1</Button>`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="object" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>对象 State</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-lg border p-4">
                    <h3 className="mb-3 font-semibold">用户信息</h3>
                    <div className="space-y-2">
                      <div>姓名：{user.name}</div>
                      <div>年龄：{user.age}</div>
                      <Button onClick={updateUser} className="mt-2">
                        过一年（年龄 +1）
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <pre className="text-xs">
{`// 创建对象 State
const [user, setUser] = useState({
  name: "张三",
  age: 25
});

// ⚠️ 错误：直接修改（不会触发更新）
user.age = 26; // ❌

// ✅ 正确：创建新对象
setUser({ ...user, age: user.age + 1 });

// ✅ 正确：完全替换
setUser({ name: "李四", age: 30 });`}
                    </pre>
                  </div>

                  <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-900 dark:bg-yellow-950/30">
                    <div className="mb-2 font-semibold text-yellow-900 dark:text-yellow-300">
                      ⚠️ 重要提示
                    </div>
                    <div className="text-sm text-yellow-800 dark:text-yellow-200">
                      • 对象 State 必须创建新对象才能触发更新<br/>
                      • 使用展开运算符 <code className="rounded bg-yellow-100 px-1 dark:bg-yellow-900">{"...user"}</code> 复制对象<br/>
                      • 直接修改属性不会触发重新渲染
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="array" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>数组 State</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-lg border p-4">
                    <h3 className="mb-3 font-semibold">待办事项列表</h3>
                    <div className="space-y-2">
                      {todos.map((todo, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Badge>{index + 1}</Badge>
                          <span>{todo}</span>
                        </div>
                      ))}
                      <Button onClick={addTodo} className="mt-2">
                        添加任务
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <pre className="text-xs">
{`// 创建数组 State
const [todos, setTodos] = useState(["任务1", "任务2"]);

// ⚠️ 错误：直接修改（不会触发更新）
todos.push("任务3"); // ❌

// ✅ 添加元素
setTodos([...todos, "新任务"]);

// ✅ 删除元素（删除索引为 i 的元素）
setTodos(todos.filter((_, index) => index !== i));

// ✅ 修改元素
setTodos(todos.map((item, index) =>
  index === i ? "修改后" : item
));

// ✅ 清空数组
setTodos([]);`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tips" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>useState 注意事项</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950/30">
                      <div className="mb-2 font-semibold text-green-900 dark:text-green-300">
                        ✅ 最佳实践
                      </div>
                      <ul className="list-inside list-disc space-y-1 text-sm text-green-800 dark:text-green-200">
                        <li>使用函数式更新：<code>setState(prev =&gt; prev + 1)</code></li>
                        <li>不要直接修改 State（对象和数组）</li>
                        <li>State 更新是异步的，不会立即生效</li>
                        <li>相同的值不会触发重新渲染</li>
                      </ul>
                    </div>

                    <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30">
                      <div className="mb-2 font-semibold text-red-900 dark:text-red-300">
                        ❌ 常见错误
                      </div>
                      <ul className="list-inside list-disc space-y-1 text-sm text-red-800 dark:text-red-200">
                        <li>直接修改对象：<code>user.age = 26</code></li>
                        <li>直接修改数组：<code>arr.push(item)</code></li>
                        <li>在循环中调用 useState</li>
                        <li>在条件语句中调用 useState</li>
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <pre className="text-xs">
{`// ❌ 错误示例
const [user, setUser] = useState({ name: "张三" });
user.name = "李四"; // 不会触发更新

// ✅ 正确示例
setUser({ ...user, name: "李四" });

// ❌ 错误：State 更新不是立即的
setCount(count + 1);
console.log(count); // 还是旧值

// ✅ 正确：使用函数式更新
setCount(prev => {
  console.log(prev); // 当前值
  return prev + 1;
});`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* ==================== useEffect 详解 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">2️⃣ useEffect 详解</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              处理副作用和组件生命周期
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>计时器示例</CardTitle>
              <CardDescription>演示 useEffect、依赖数组和清理函数</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-6">
                <div className="mb-4 text-center">
                  <div className="text-5xl font-bold">{seconds}秒</div>
                  <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {isTimerRunning ? "⏱️ 计时中..." : "⏸️ 已暂停"}
                  </div>
                </div>
                <div className="flex justify-center gap-2">
                  <Button
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    variant={isTimerRunning ? "secondary" : "default"}
                  >
                    {isTimerRunning ? "暂停" : "开始"}
                  </Button>
                  <Button
                    onClick={() => {
                      setIsTimerRunning(false);
                      setSeconds(0);
                    }}
                    variant="outline"
                  >
                    重置
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="rounded-lg bg-zinc-900 p-4 text-white">
                <div className="mb-2 text-sm font-semibold">💻 实现代码</div>
                <pre className="text-xs">
{`const [seconds, setSeconds] = useState(0);
const [isRunning, setIsRunning] = useState(false);

useEffect(() => {
  // 如果没有运行，不执行
  if (!isRunning) return;

  // 创建定时器
  const timer = setInterval(() => {
    setSeconds(s => s + 1);
  }, 1000);

  // ⚠️ 清理函数：组件卸载或依赖变化时执行
  return () => {
    clearInterval(timer);
    console.log("定时器已清理");
  };

}, [isRunning]); // 依赖数组：只在 isRunning 变化时执行`}
                </pre>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>依赖数组详解</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border p-4">
                    <div className="mb-2 font-semibold">不传依赖</div>
                    <code className="text-xs">useEffect(() =&gt; {"{}"})</code>
                    <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      每次渲染都执行
                    </div>
                  </div>

                  <div className="rounded-lg border p-4">
                    <div className="mb-2 font-semibold">空数组</div>
                    <code className="text-xs">useEffect(() =&gt; {"{}"}, [])</code>
                    <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      只在挂载时执行一次
                    </div>
                  </div>

                  <div className="rounded-lg border p-4">
                    <div className="mb-2 font-semibold">指定依赖</div>
                    <code className="text-xs">useEffect(() =&gt; {"{}"}, [a, b])</code>
                    <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      a 或 b 变化时执行
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-zinc-900 p-4 text-white">
                  <pre className="text-xs">
{`// 1. 不传依赖：每次渲染都执行
useEffect(() => {
  console.log("每次渲染都执行");
});

// 2. 空数组：只在组件挂载时执行一次
useEffect(() => {
  console.log("组件挂载");
  return () => console.log("组件卸载");
}, []);

// 3. 指定依赖：依赖变化时执行
useEffect(() => {
  console.log(\`count 变成了 \${count}\`);
}, [count]);

// 4. 多个依赖
useEffect(() => {
  console.log("count 或 name 变化了");
}, [count, name]);`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ==================== 练习任务 ==================== */}
        <section>
          <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/30">
            <CardHeader>
              <CardTitle className="text-green-900 dark:text-green-300">
                🎮 练习任务
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-green-800 dark:text-green-200">
              <div>
                <h3 className="mb-2 font-semibold">初级任务 ⭐</h3>
                <ul className="list-inside list-disc space-y-1 text-sm">
                  <li>创建一个计数器，每秒自动增加</li>
                  <li>修改实时股票追踪器的更新间隔</li>
                  <li>添加一个待办事项列表，可以添加和删除任务</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold">中级任务 ⭐⭐</h3>
                <ul className="list-inside list-disc space-y-1 text-sm">
                  <li>创建一个倒计时器（从 60 秒倒数到 0）</li>
                  <li>添加多只股票的实时追踪</li>
                  <li>实现数据持久化（localStorage）</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold">高级任务 ⭐⭐⭐</h3>
                <ul className="list-inside list-disc space-y-1 text-sm">
                  <li>创建一个实时图表显示价格变化</li>
                  <li>实现价格预警功能（到达目标价格时提示）</li>
                  <li>添加历史数据导出功能</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ==================== Day 4 总结 ==================== */}
        <section>
          <Card className="border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/30">
            <CardContent className="pt-6">
              <h2 className="mb-4 text-xl font-semibold text-blue-900 dark:text-blue-300">
                🎯 Day 4 学习总结
              </h2>
              <div className="space-y-3 text-blue-800 dark:text-blue-200">
                <div>✅ <strong>useState</strong> - 可以管理任何类型的数据，对象和数组需要创建新的引用</div>
                <div>✅ <strong>useEffect</strong> - 用于处理副作用，如定时器、数据获取、订阅等</div>
                <div>✅ <strong>依赖数组</strong> - 控制 effect 执行时机，空数组只执行一次</div>
                <div>✅ <strong>清理函数</strong> - 返回的函数用于清理资源，防止内存泄漏</div>
                <div>✅ <strong>实战应用</strong> - 实现了实时股票价格追踪器</div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ========== 学习导航 ========== */}
        <LessonNav
          prevLesson={{
            title: "Day 3: Shadcn UI 组件",
            href: "/components-demo"
          }}
          nextLesson={{
            title: "Day 5: 服务端与客户端组件",
            href: "/rsc-demo"
          }}
        />

      </div>
    </div>
  );
}

/**
 * ==================== React Hooks 学习总结 ====================
 *
 * 1. useState 管理状态
 *    - 基础类型：数字、字符串、布尔
 *    - 复杂类型：对象、数组
 *    - 更新方式：直接赋值或函数式更新
 *
 * 2. useEffect 处理副作用
 *    - 组件挂载、更新、卸载时执行
 *    - 依赖数组控制执行时机
 *    - 清理函数防止内存泄漏
 *
 * 3. 最佳实践
 *    - 对象和数组使用展开运算符
 *    - 优先使用函数式更新
 *    - 正确设置依赖数组
 *    - 及时清理副作用
 */
