/**
 * Day 6: 投资交易表单
 *
 * 这个组件演示：
 * 1. React Hook Form 的使用
 * 2. Zod 表单验证
 * 3. Shadcn Form 组件集成
 * 4. 表单提交处理
 * 5. 错误处理和显示
 */

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// ==================== 1. 定义表单验证规则（Zod Schema） ====================
const tradeFormSchema = z.object({
  // 股票代码：必填，大写字母，1-5位
  symbol: z
    .string()
    .min(1, { message: "请输入股票代码" })
    .max(5, { message: "股票代码不能超过5位" })
    .regex(/^[A-Z]+$/, { message: "股票代码只能包含大写字母" }),

  // 交易类型：买入或卖出
  tradeType: z.enum(["buy", "sell"], {
    required_error: "请选择交易类型",
  }),

  // 数量：必填，正整数，最少10股
  quantity: z
    .number({
      required_error: "请输入数量",
      invalid_type_error: "数量必须是数字",
    })
    .int({ message: "数量必须是整数" })
    .min(10, { message: "最少交易10股" })
    .max(10000, { message: "单次交易不能超过10000股" }),

  // 价格：必填，正数，最多2位小数
  price: z
    .number({
      required_error: "请输入价格",
      invalid_type_error: "价格必须是数字",
    })
    .positive({ message: "价格必须大于0" })
    .max(999999, { message: "价格不能超过999999" }),

  // 备注：可选，最多200字
  notes: z
    .string()
    .max(200, { message: "备注不能超过200字" })
    .optional(),

  // 同意条款：必须勾选
  agreeToTerms: z
    .boolean()
    .refine((val) => val === true, {
      message: "必须同意交易条款",
    }),
});

// 从 Schema 推导类型
type TradeFormValues = z.infer<typeof tradeFormSchema>;

// ==================== 2. 表单组件 ====================
export function TradeForm() {
  const [submittedData, setSubmittedData] = useState<TradeFormValues | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ==================== 3. 创建表单实例 ====================
  const form = useForm<TradeFormValues>({
    // 使用 Zod 验证器
    resolver: zodResolver(tradeFormSchema),
    // 默认值
    defaultValues: {
      symbol: "",
      tradeType: "buy",
      quantity: 100,
      price: 0,
      notes: "",
      agreeToTerms: false,
    },
    // 验证模式：onChange = 输入时验证，onBlur = 失焦时验证
    mode: "onChange",
  });

  // ==================== 4. 表单提交处理 ====================
  async function onSubmit(values: TradeFormValues) {
    setIsSubmitting(true);

    // 模拟 API 调用
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("表单数据:", values);
    setSubmittedData(values);
    setIsSubmitting(false);

    // 重置表单
    form.reset();
  }

  // 计算总金额
  const quantity = form.watch("quantity");
  const price = form.watch("price");
  const totalAmount = (quantity || 0) * (price || 0);

  return (
    <div className="space-y-6">
      {/* 表单 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>交易下单表单</CardTitle>
              <CardDescription>填写股票交易信息</CardDescription>
            </div>
            <Badge variant="outline">React Hook Form + Zod</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

              {/* ========== 股票代码 ========== */}
              <FormField
                control={form.control}
                name="symbol"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>股票代码 *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="例如：AAPL"
                        {...field}
                        onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                      />
                    </FormControl>
                    <FormDescription>
                      输入股票代码（1-5位大写字母）
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ========== 交易类型 ========== */}
              <FormField
                control={form.control}
                name="tradeType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>交易类型 *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="选择交易类型" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="buy">买入</SelectItem>
                        <SelectItem value="sell">卖出</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      选择买入或卖出
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ========== 数量和价格（横排） ========== */}
              <div className="grid gap-4 md:grid-cols-2">
                {/* 数量 */}
                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>数量（股）*</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="100"
                          {...field}
                          onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                        />
                      </FormControl>
                      <FormDescription>
                        最少10股，最多10000股
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* 价格 */}
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>价格（$）*</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          placeholder="182.52"
                          {...field}
                          onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                        />
                      </FormControl>
                      <FormDescription>
                        输入交易价格
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* ========== 总金额显示 ========== */}
              {totalAmount > 0 && (
                <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-950/30">
                  <div className="flex justify-between">
                    <span className="font-semibold text-blue-900 dark:text-blue-300">
                      预计总金额：
                    </span>
                    <span className="text-xl font-bold text-blue-900 dark:text-blue-300">
                      ${totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              )}

              {/* ========== 备注 ========== */}
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>备注（可选）</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="输入交易备注..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      最多200字 ({field.value?.length || 0}/200)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ========== 同意条款 ========== */}
              <FormField
                control={form.control}
                name="agreeToTerms"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        我已阅读并同意交易条款 *
                      </FormLabel>
                      <FormDescription>
                        提交即表示您同意我们的服务条款和隐私政策
                      </FormDescription>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              {/* ========== 提交按钮 ========== */}
              <div className="flex gap-3">
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "提交中..." : "提交交易"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                  disabled={isSubmitting}
                >
                  重置
                </Button>
              </div>

            </form>
          </Form>
        </CardContent>
      </Card>

      {/* ========== 提交结果显示 ========== */}
      {submittedData && (
        <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/30">
          <CardHeader>
            <CardTitle className="text-green-900 dark:text-green-300">
              ✅ 交易提交成功！
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-green-800 dark:text-green-200">
              <div>股票代码：<strong>{submittedData.symbol}</strong></div>
              <div>交易类型：<strong>{submittedData.tradeType === "buy" ? "买入" : "卖出"}</strong></div>
              <div>数量：<strong>{submittedData.quantity} 股</strong></div>
              <div>价格：<strong>${submittedData.price.toFixed(2)}</strong></div>
              <div>总金额：<strong>${(submittedData.quantity * submittedData.price).toFixed(2)}</strong></div>
              {submittedData.notes && (
                <div>备注：<strong>{submittedData.notes}</strong></div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* ========== 表单状态信息 ========== */}
      <Card>
        <CardHeader>
          <CardTitle>📊 表单状态信息</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>表单是否有效：</span>
              <Badge variant={form.formState.isValid ? "default" : "destructive"}>
                {form.formState.isValid ? "有效" : "无效"}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span>表单是否修改：</span>
              <Badge variant={form.formState.isDirty ? "default" : "secondary"}>
                {form.formState.isDirty ? "已修改" : "未修改"}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span>提交次数：</span>
              <span className="font-bold">{form.formState.submitCount}</span>
            </div>
            <div className="flex justify-between">
              <span>错误数量：</span>
              <span className="font-bold text-red-600">
                {Object.keys(form.formState.errors).length}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/**
 * ==================== 表单处理核心概念 ====================
 *
 * 1. React Hook Form
 *    - 使用 useForm Hook 创建表单实例
 *    - 通过 register 注册字段
 *    - handleSubmit 处理表单提交
 *
 * 2. Zod 验证
 *    - 定义验证规则（Schema）
 *    - 类型安全的表单数据
 *    - 自动错误提示
 *
 * 3. Shadcn Form 组件
 *    - FormField：字段包装器
 *    - FormItem：字段容器
 *    - FormLabel：字段标签
 *    - FormControl：表单控件
 *    - FormDescription：字段描述
 *    - FormMessage：错误消息
 *
 * 4. 表单状态
 *    - isValid：表单是否有效
 *    - isDirty：表单是否被修改
 *    - isSubmitting：是否正在提交
 *    - errors：验证错误
 */
