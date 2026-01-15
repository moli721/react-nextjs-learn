/**
 * 学习导航组件
 *
 * 在每个学习页面底部显示上一课/下一课导航
 * 帮助新手按照顺序学习
 */

"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LessonNavProps {
  prevLesson?: {
    title: string;
    href: string;
  };
  nextLesson?: {
    title: string;
    href: string;
  };
}

export function LessonNav({ prevLesson, nextLesson }: LessonNavProps) {
  return (
    <nav className="border-t pt-8">
      <div className="mb-3 text-center">
        <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">学习导航</span>
      </div>
      <div className="grid gap-4 md:grid-cols-3">

        {/* 上一课 */}
        <div>
          {prevLesson ? (
            <Link href={prevLesson.href} className="block h-full">
              <div className="group flex h-full flex-col gap-2 rounded-lg border border-zinc-200 bg-white p-4 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700">
                <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <ChevronLeft className="h-4 w-4" />
                  <span>上一课</span>
                </div>
                <div className="font-semibold text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                  {prevLesson.title}
                </div>
              </div>
            </Link>
          ) : (
            <div className="flex h-full items-center justify-center rounded-lg border border-dashed border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50">
              这是第一课
            </div>
          )}
        </div>

        {/* 回到首页 */}
        <div className="flex items-center justify-center">
          <Link href="/">
            <Button variant="outline" size="lg" className="gap-2">
              <Home className="h-4 w-4" />
              <span>回到首页</span>
            </Button>
          </Link>
        </div>

        {/* 下一课 */}
        <div>
          {nextLesson ? (
            <Link href={nextLesson.href} className="block h-full">
              <div className="group flex h-full flex-col gap-2 rounded-lg border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white p-4 transition-all hover:border-blue-300 hover:shadow-lg dark:border-blue-900 dark:from-blue-950 dark:to-zinc-900 dark:hover:border-blue-800">
                <div className="flex items-center justify-end gap-2 text-sm text-blue-600 dark:text-blue-400">
                  <span>下一课</span>
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div className="text-right font-semibold text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
                  {nextLesson.title}
                </div>
              </div>
            </Link>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-green-200 bg-gradient-to-br from-green-50 to-white p-4 dark:border-green-900 dark:from-green-950 dark:to-zinc-900">
              <span className="text-2xl">🎉</span>
              <div className="text-center text-sm font-semibold text-green-600 dark:text-green-400">
                恭喜完成全部课程！
              </div>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}
