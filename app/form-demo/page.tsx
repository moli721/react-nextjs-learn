/**
 * Day 6: 表单处理 - Shadcn Form 组件
 *
 * 这个页面演示：
 * 1. React Hook Form 基础
 * 2. Zod 表单验证
 * 3. Shadcn Form 组件使用
 * 4. 表单提交和错误处理
 * 5. 实战表单示例
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { TradeForm } from "@/components/TradeForm";
import { LessonNav } from "@/components/LessonNav";

export default function FormDemoPage() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl space-y-12">

        {/* ========== 页面标题 ========== */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            <span>📝</span>
            <span>Day 6</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            表单处理
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            学习 React Hook Form + Zod + Shadcn Form 完整方案
          </p>
        </div>

        {/* ==================== 核心概念 ==================== */}
        <Card className="border-purple-200 bg-purple-50 dark:border-purple-900 dark:bg-purple-950/30">
          <CardHeader>
            <CardTitle className="text-purple-900 dark:text-purple-300">
              📚 核心技术栈
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-purple-800 dark:text-purple-200">
            <div>
              <h3 className="mb-2 font-semibold">React Hook Form</h3>
              <p className="text-sm">
                高性能的表单库，使用 Hook 管理表单状态，最小化重渲染，提供优秀的开发体验
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">Zod</h3>
              <p className="text-sm">
                TypeScript 优先的模式验证库，提供类型安全的表单验证和错误提示
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">Shadcn Form</h3>
              <p className="text-sm">
                基于 Radix UI 的表单组件，与 React Hook Form 完美集成，提供一致的 UI
              </p>
            </div>
          </CardContent>
        </Card>

        {/* ==================== 实战示例 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">🎮 实战示例：投资交易表单</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              一个完整的表单实现，包含验证、错误处理和提交
            </p>
          </div>

          <TradeForm />
        </section>

        {/* ==================== 技术详解 ==================== */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold">📖 技术详解</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              深入理解表单处理的各个环节
            </p>
          </div>

          <Tabs defaultValue="rhf" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="rhf">React Hook Form</TabsTrigger>
              <TabsTrigger value="zod">Zod 验证</TabsTrigger>
              <TabsTrigger value="shadcn">Shadcn Form</TabsTrigger>
              <TabsTrigger value="submit">提交处理</TabsTrigger>
            </TabsList>

            {/* ========== React Hook Form ========== */}
            <TabsContent value="rhf" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>React Hook Form 基础</CardTitle>
                  <CardDescription>使用 useForm Hook 管理表单</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">

                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <div className="mb-2 text-sm font-semibold">💻 基础用法</div>
                    <pre className="text-xs">
{`import { useForm } from "react-hook-form";

function MyForm() {
  // 1. 创建表单实例
  const form = useForm({
    defaultValues: {
      username: "",
      email: "",
    },
  });

  // 2. 提交处理
  function onSubmit(data) {
    console.log(data);
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* 表单字段 */}
    </form>
  );
}`}
                    </pre>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="mb-3 font-semibold">核心 API</h3>
                    <div className="space-y-2">
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">useForm()</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          创建表单实例，返回表单方法和状态
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">register()</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          注册表单字段，自动绑定值和事件
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">handleSubmit()</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          处理表单提交，验证通过后调用回调
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">watch()</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          监听字段变化，用于计算或联动
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">reset()</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          重置表单到初始状态
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="mb-3 font-semibold">表单状态</h3>
                    <div className="rounded-lg bg-zinc-900 p-4 text-white">
                      <pre className="text-xs">
{`// 获取表单状态
const { formState } = useForm();

// 常用状态
formState.isValid      // 表单是否有效
formState.isDirty      // 表单是否被修改
formState.isSubmitting // 是否正在提交
formState.errors       // 验证错误
formState.submitCount  // 提交次数`}
                      </pre>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </TabsContent>

            {/* ========== Zod 验证 ========== */}
            <TabsContent value="zod" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Zod 表单验证</CardTitle>
                  <CardDescription>类型安全的验证方案</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">

                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <div className="mb-2 text-sm font-semibold">💻 定义 Schema</div>
                    <pre className="text-xs">
{`import * as z from "zod";

// 1. 定义验证规则
const formSchema = z.object({
  // 字符串验证
  username: z
    .string()
    .min(3, "用户名至少3个字符")
    .max(20, "用户名最多20个字符"),

  // 邮箱验证
  email: z
    .string()
    .email("请输入有效的邮箱地址"),

  // 数字验证
  age: z
    .number()
    .int("年龄必须是整数")
    .min(18, "年龄必须大于18岁")
    .max(120, "年龄不能超过120岁"),

  // 枚举验证
  role: z.enum(["user", "admin"], {
    required_error: "请选择角色",
  }),

  // 布尔验证
  agreeToTerms: z
    .boolean()
    .refine((val) => val === true, {
      message: "必须同意条款",
    }),
});

// 2. 从 Schema 推导类型
type FormValues = z.infer<typeof formSchema>;`}
                    </pre>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="mb-3 font-semibold">常用验证方法</h3>
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium text-sm">字符串</div>
                        <code className="text-xs">
                          .min() .max() .email() .url() .regex()
                        </code>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium text-sm">数字</div>
                        <code className="text-xs">
                          .int() .positive() .min() .max()
                        </code>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium text-sm">可选</div>
                        <code className="text-xs">
                          .optional() .nullable() .default()
                        </code>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium text-sm">自定义</div>
                        <code className="text-xs">
                          .refine() .transform()
                        </code>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="mb-3 font-semibold">集成到 React Hook Form</h3>
                    <div className="rounded-lg bg-zinc-900 p-4 text-white">
                      <pre className="text-xs">
{`import { zodResolver } from "@hookform/resolvers/zod";

const form = useForm<FormValues>({
  // 使用 zodResolver
  resolver: zodResolver(formSchema),
  defaultValues: {
    username: "",
    email: "",
    age: 0,
  },
});`}
                      </pre>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </TabsContent>

            {/* ========== Shadcn Form ========== */}
            <TabsContent value="shadcn" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Shadcn Form 组件</CardTitle>
                  <CardDescription>优雅的表单 UI 组件</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">

                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <div className="mb-2 text-sm font-semibold">💻 完整示例</div>
                    <pre className="text-xs">
{`<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)}>
    <FormField
      control={form.control}
      name="username"
      render={({ field }) => (
        <FormItem>
          <FormLabel>用户名</FormLabel>
          <FormControl>
            <Input placeholder="请输入用户名" {...field} />
          </FormControl>
          <FormDescription>
            用户名用于登录系统
          </FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />

    <Button type="submit">提交</Button>
  </form>
</Form>`}
                    </pre>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="mb-3 font-semibold">组件结构</h3>
                    <div className="space-y-2">
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">{"<Form>"}</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          表单容器，传递表单实例
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">{"<FormField>"}</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          字段包装器，连接表单状态
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">{"<FormItem>"}</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          字段容器，提供间距和布局
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">{"<FormLabel>"}</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          字段标签，自动关联输入框
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">{"<FormControl>"}</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          表单控件包装器（Input、Select 等）
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">{"<FormDescription>"}</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          字段描述，提供帮助信息
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">{"<FormMessage>"}</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          错误消息，自动显示验证错误
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="mb-3 font-semibold">可用的表单控件</h3>
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">Input</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          文本输入框
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">Select</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          下拉选择框
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">Textarea</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          多行文本框
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">Checkbox</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          复选框
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">RadioGroup</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          单选按钮组
                        </p>
                      </div>
                      <div className="rounded-lg border p-3">
                        <div className="mb-1 font-medium">Switch</div>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400">
                          开关按钮
                        </p>
                      </div>
                    </div>
                  </div>

                </CardContent>
              </Card>
            </TabsContent>

            {/* ========== 提交处理 ========== */}
            <TabsContent value="submit" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>表单提交处理</CardTitle>
                  <CardDescription>提交、验证和错误处理</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">

                  <div className="rounded-lg bg-zinc-900 p-4 text-white">
                    <div className="mb-2 text-sm font-semibold">💻 提交流程</div>
                    <pre className="text-xs">
{`async function onSubmit(values: FormValues) {
  try {
    // 1. 设置提交状态
    setIsSubmitting(true);

    // 2. 调用 API
    const response = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    // 3. 处理响应
    if (!response.ok) {
      throw new Error("提交失败");
    }

    const data = await response.json();

    // 4. 成功提示
    toast.success("提交成功");

    // 5. 重置表单
    form.reset();

  } catch (error) {
    // 6. 错误处理
    toast.error("提交失败，请重试");
  } finally {
    // 7. 恢复状态
    setIsSubmitting(false);
  }
}`}
                    </pre>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="mb-3 font-semibold">错误处理</h3>
                    <div className="rounded-lg bg-zinc-900 p-4 text-white">
                      <pre className="text-xs">
{`// 1. 设置字段错误
form.setError("email", {
  type: "manual",
  message: "该邮箱已被注册",
});

// 2. 清除错误
form.clearErrors("email");

// 3. 获取错误
const error = form.formState.errors.email;

// 4. 根错误（表单级别）
form.setError("root", {
  type: "manual",
  message: "服务器错误，请稍后重试",
});`}
                      </pre>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="mb-3 font-semibold">提交按钮状态</h3>
                    <div className="rounded-lg bg-zinc-900 p-4 text-white">
                      <pre className="text-xs">
{`<Button
  type="submit"
  disabled={isSubmitting || !form.formState.isValid}
>
  {isSubmitting ? "提交中..." : "提交"}
</Button>`}
                      </pre>
                    </div>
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
                    <strong>使用 Zod Schema 定义验证规则</strong>
                    <p className="text-sm">既保证类型安全，又提供运行时验证</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>2️⃣</span>
                  <div>
                    <strong>设置合适的验证模式</strong>
                    <p className="text-sm">onChange 实时验证，onBlur 失焦验证，onSubmit 提交验证</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>3️⃣</span>
                  <div>
                    <strong>提供清晰的错误提示</strong>
                    <p className="text-sm">使用 FormDescription 和 FormMessage 引导用户</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>4️⃣</span>
                  <div>
                    <strong>禁用提交按钮</strong>
                    <p className="text-sm">提交中或表单无效时禁用，防止重复提交</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span>5️⃣</span>
                  <div>
                    <strong>优化用户体验</strong>
                    <p className="text-sm">自动聚焦、实时计算、智能提示等</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ==================== Day 6 总结 ==================== */}
        <section>
          <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/30">
            <CardContent className="pt-6">
              <h2 className="mb-4 text-xl font-semibold text-green-900 dark:text-green-300">
                🎯 Day 6 学习总结
              </h2>
              <div className="space-y-3 text-green-800 dark:text-green-200">
                <div>✅ <strong>React Hook Form</strong> - 高性能表单库，最小化重渲染</div>
                <div>✅ <strong>Zod</strong> - TypeScript 优先的验证方案，类型安全</div>
                <div>✅ <strong>Shadcn Form</strong> - 优雅的表单 UI 组件</div>
                <div>✅ <strong>表单验证</strong> - 实时验证、错误提示、用户引导</div>
                <div>✅ <strong>提交处理</strong> - 异步提交、错误处理、状态管理</div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* ========== 学习导航 ========== */}
        <LessonNav
          prevLesson={{
            title: "Day 5: 服务端与客户端组件",
            href: "/rsc-demo"
          }}
          nextLesson={{
            title: "Day 7: 深色模式 + 知识整合",
            href: "/theme-demo"
          }}
        />

      </div>
    </div>
  );
}

/**
 * ==================== 表单处理总结 ====================
 *
 * 1. 技术栈
 *    - React Hook Form：表单状态管理
 *    - Zod：类型安全的验证
 *    - Shadcn Form：UI 组件
 *
 * 2. 核心流程
 *    - 定义 Schema → 创建表单 → 渲染字段 → 提交处理
 *
 * 3. 验证规则
 *    - 字段级验证：每个字段独立验证
 *    - 表单级验证：整体验证规则
 *    - 自定义验证：refine 和 transform
 *
 * 4. 用户体验
 *    - 实时反馈
 *    - 清晰的错误提示
 *    - 智能的表单引导
 *    - 防止重复提交
 */
