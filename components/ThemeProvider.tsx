/**
 * Day 7: 主题提供者组件
 *
 * 这个组件用于：
 * 1. 包裹整个应用，提供主题上下文
 * 2. 配置 next-themes
 * 3. 防止主题闪烁
 */

"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
