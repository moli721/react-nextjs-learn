# 🚀 React + Next.js + Shadcn UI 学习之旅

> 7 天从零开始，通过实战项目掌握现代 React 全栈开发

[English](./README_EN.md) | 简体中文

## 📖 项目简介

这是一个专为 **React 新手** 设计的渐进式学习项目，通过构建一个完整的投资平台原型，带你系统学习 React、Next.js 和 Shadcn UI 的核心概念。

### ✨ 为什么选择这个项目？

- 🎯 **循序渐进**：7 天学习路径，从基础到进阶
- 💡 **实战驱动**：每个概念都配有真实可运行的代码示例
- 📚 **详细注释**：每个文件都有中文注释，解释原理和用法
- 🎨 **现代技术栈**：使用最新的 React 19、Next.js 16、Shadcn UI
- 🌙 **深色模式**：完整的主题切换系统
- 🧭 **智能导航**：每个页面都有上一课/下一课导航

---

## 🛠️ 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| [React](https://react.dev) | 19.2.3 | UI 库 |
| [Next.js](https://nextjs.org) | 16.1.2 | React 全栈框架 |
| [TypeScript](https://www.typescriptlang.org) | 5.x | 类型安全 |
| [Tailwind CSS](https://tailwindcss.com) | 4.x | 样式框架 |
| [Shadcn UI](https://ui.shadcn.com) | Latest | 组件库 |
| [React Hook Form](https://react-hook-form.com) | 7.71.1 | 表单管理 |
| [Zod](https://zod.dev) | 4.3.5 | 表单验证 |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.6 | 主题切换 |

---

## 🎓 学习路径

### 📚 Day 1: React 基础概念
**路径**: `/`  
**学习内容**: 组件、Props、State、条件渲染、事件处理  
**实战**: 6 个交互式股票卡片

### 📊 Day 2: Next.js 路由系统
**路径**: `/portfolio`, `/market`  
**学习内容**: 文件系统路由、Link 组件、共享布局、动态路由  
**实战**: 投资组合页面 + 市场数据页面

### 🎨 Day 3: Shadcn UI 组件库
**路径**: `/components-demo`  
**学习内容**: Card、Badge、Avatar、Tabs、Progress、Separator  
**实战**: 完整的组件展示和样式变体

### 🎣 Day 4: React Hooks 深入
**路径**: `/hooks-demo`  
**学习内容**: useState 进阶、useEffect 详解、依赖数组、清理函数  
**实战**: 实时股票价格追踪器

### ⚡ Day 5: 服务端组件 vs 客户端组件
**路径**: `/rsc-demo`  
**学习内容**: RSC 概念、"use client" 标记、组件选择策略  
**实战**: 并排对比两种组件的特点

### 📝 Day 6: 表单处理与验证
**路径**: `/form-demo`  
**学习内容**: React Hook Form、Zod 验证、实时错误提示  
**实战**: 完整的交易表单

### 🌓 Day 7: 深色模式 + 知识整合
**路径**: `/theme-demo`  
**学习内容**: next-themes 配置、Tailwind 深色模式、知识回顾  
**实战**: 主题切换器 + 7 天学习总结

---

## 🚀 快速开始

### 前置要求

- Node.js >= 18.17
- pnpm >= 8.0（推荐）或 npm

### 安装步骤

```bash
# 1. 克隆仓库
git clone https://github.com/moli721/react-nextjs-learn.git
cd react-nextjs-learn

# 2. 安装依赖
pnpm install
# 或
npm install

# 3. 启动开发服务器
pnpm dev
# 或
npm run dev

# 4. 打开浏览器访问
# http://localhost:3000
```

### 开始学习

1. 访问首页 `/` 开始 Day 1 学习
2. 按照页面底部的"下一课"按钮顺序学习
3. 查看源代码，理解每一行注释
4. 尝试修改代码，观察变化

---

## 📂 项目结构

```
react-nextjs-learn/
├── app/                      # Next.js App Router 页面
│   ├── page.tsx             # Day 1: React 基础
│   ├── portfolio/           # Day 2: 投资组合
│   ├── market/              # Day 2: 市场数据
│   ├── components-demo/     # Day 3: Shadcn UI
│   ├── hooks-demo/          # Day 4: Hooks
│   ├── rsc-demo/            # Day 5: RSC
│   ├── form-demo/           # Day 6: 表单
│   ├── theme-demo/          # Day 7: 主题
│   └── layout.tsx           # 根布局
│
├── components/              # 可复用组件
│   ├── ui/                 # Shadcn UI 组件
│   ├── Navbar.tsx          # 导航栏（学习路径）
│   ├── LessonNav.tsx       # 学习导航组件
│   ├── ThemeProvider.tsx   # 主题提供者
│   ├── ThemeToggle.tsx     # 主题切换器
│   └── ...
│
├── lib/                    # 工具函数
├── LEARNING_GUIDE.md       # 详细学习指南
├── CONTRIBUTING.md         # 贡献指南
├── README.md               # 本文件（中文）
├── README_EN.md            # 英文文档
├── LICENSE                 # MIT 开源协议
└── vercel.json             # Vercel 部署配置
```

---

## 🎯 学习建议

### 1. 按顺序学习
从 Day 1 开始，不要跳过任何章节。每一天的内容都是建立在前一天的基础上。

### 2. 动手实践
- 修改代码，观察变化
- 尝试添加新功能
- 创建自己的组件
- 实验不同的样式

### 3. 理解原理
不要只记语法，要理解：
- 为什么要这样写？
- 还有其他方法吗？
- 各种方法的优缺点是什么？

### 4. 查看源码
每个组件都有详细的中文注释，配合官方文档一起学习效果更好。

---

## 🌟 核心特性

### ✅ 已实现

- [x] 7 天完整学习路径
- [x] 每个页面都有统一的 Day 标识
- [x] 上一课/下一课智能导航
- [x] 完整的深色模式支持
- [x] 响应式设计（手机/平板/桌面）
- [x] 详细的代码注释
- [x] TypeScript 类型安全
- [x] 实时数据模拟
- [x] 完整的表单验证系统

### 🚧 可扩展功能（练习建议）

- [ ] 添加用户认证（NextAuth.js）
- [ ] 集成真实 API（Yahoo Finance、Alpha Vantage）
- [ ] 添加数据持久化（Prisma + PostgreSQL）
- [ ] 实现图表可视化（Recharts、Chart.js）
- [ ] 添加单元测试（Vitest + React Testing Library）
- [ ] 添加 SEO 优化
- [ ] 国际化支持（i18n）

---

## 🚀 部署到 Vercel

本项目已配置好 Vercel 部署，一键即可部署！

### 方式一：一键部署（推荐）

点击下方按钮直接部署到 Vercel：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/moli721/react-nextjs-learn)

### 方式二：手动部署

1. **Fork 本仓库**
   - 点击右上角 Fork 按钮

2. **登录 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录

3. **导入项目**
   - 点击 "New Project"
   - 选择你 Fork 的仓库
   - 点击 "Import"

4. **配置项目**
   - Framework Preset: `Next.js` (自动检测)
   - Root Directory: `./` (保持默认)
   - Build Command: `pnpm build` (自动配置)
   - Output Directory: `.next` (自动配置)

5. **部署**
   - 点击 "Deploy" 按钮
   - 等待几分钟，部署完成！

6. **访问网站**
   - 部署成功后，Vercel 会提供一个网址
   - 格式：`https://你的项目名.vercel.app`

### 自动部署

配置完成后，每次推送到 GitHub 主分支时，Vercel 会自动重新部署。

### 环境变量（可选）

如果需要添加环境变量（例如 API 密钥）：

1. 进入 Vercel 项目设置
2. 选择 "Environment Variables"
3. 添加所需的环境变量
4. 重新部署项目

---

## 🤝 贡献指南

欢迎所有形式的贡献！

### 如何贡献

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 贡献类型

- 🐛 修复 Bug
- ✨ 添加新功能
- 📝 改进文档
- 🎨 优化 UI/UX
- ♻️ 重构代码
- ✅ 添加测试
- 🌐 翻译文档

---

## 📖 相关资源

### 官方文档
- [React 官方文档](https://react.dev)
- [Next.js 文档](https://nextjs.org/docs)
- [Shadcn UI 文档](https://ui.shadcn.com)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

### 推荐教程
- [React 官方教程](https://react.dev/learn)
- [Next.js 官方教程](https://nextjs.org/learn)
- [TypeScript 手册](https://www.typescriptlang.org/docs/)

### 社区
- [React 中文社区](https://react.docschina.org/)
- [Next.js 中文文档](https://www.nextjs.cn/)
- [掘金 - 前端专区](https://juejin.cn/frontend)

---

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。

---

## 💬 联系方式

- **Issues**: [GitHub Issues](https://github.com/moli721/react-nextjs-learn/issues)
- **讨论**: [GitHub Discussions](https://github.com/moli721/react-nextjs-learn/discussions)
- **在线演示**: [https://react-nextjs-learn.vercel.app](https://react-nextjs-learn.vercel.app) (部署后更新)

---

## 🙏 致谢

感谢以下开源项目：

- [Next.js](https://nextjs.org) - React 全栈框架
- [Shadcn UI](https://ui.shadcn.com) - 精美的 UI 组件库
- [Tailwind CSS](https://tailwindcss.com) - 实用的 CSS 框架
- [Lucide Icons](https://lucide.dev) - 漂亮的图标库

---

## ⭐ Star History

如果这个项目对你有帮助，请给一个 Star ⭐

---

<div align="center">

**📚 开始你的 React 学习之旅吧！**

Made with ❤️ for React Beginners

[⬆ 回到顶部](#-react--nextjs--shadcn-ui-学习之旅)

</div>
