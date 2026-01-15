/**
 * Day 7: 主题切换器组件
 *
 * 这个组件演示：
 * 1. next-themes 的使用
 * 2. 深色/浅色模式切换
 * 3. 系统主题跟随
 * 4. 主题持久化
 */

"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">切换主题</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          ☀️ 浅色
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          🌙 深色
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          💻 跟随系统
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * ==================== next-themes 使用说明 ====================
 *
 * 1. useTheme Hook
 *    const { theme, setTheme, systemTheme } = useTheme();
 *    - theme: 当前主题 ("light" | "dark" | "system")
 *    - setTheme: 切换主题函数
 *    - systemTheme: 系统主题
 *
 * 2. 主题切换
 *    - setTheme("light"): 浅色模式
 *    - setTheme("dark"): 深色模式
 *    - setTheme("system"): 跟随系统
 *
 * 3. 自动特性
 *    - 主题持久化（localStorage）
 *    - 避免闪烁
 *    - 系统主题同步
 */
