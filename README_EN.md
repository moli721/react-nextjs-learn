# 🚀 React + Next.js + Shadcn UI Learning Journey

> Master Modern React Full-Stack Development in 7 Days Through Hands-On Projects

English | [简体中文](./README.md)

## 📖 Project Overview

A **beginner-friendly**, progressive learning project designed specifically for **React newcomers**. Learn React, Next.js, and Shadcn UI core concepts by building a complete investment platform prototype.

### ✨ Why Choose This Project?

- 🎯 **Progressive Learning**: 7-day structured path from basics to advanced
- 💡 **Practice-Driven**: Every concept paired with runnable code examples
- 📚 **Detailed Comments**: Every file documented with explanations
- 🎨 **Modern Tech Stack**: Latest React 19, Next.js 16, Shadcn UI
- 🌙 **Dark Mode**: Complete theme switching system
- 🧭 **Smart Navigation**: Previous/Next lesson navigation on every page

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [React](https://react.dev) | 19.2.3 | UI Library |
| [Next.js](https://nextjs.org) | 16.1.2 | React Full-Stack Framework |
| [TypeScript](https://www.typescriptlang.org) | 5.x | Type Safety |
| [Tailwind CSS](https://tailwindcss.com) | 4.x | Styling Framework |
| [Shadcn UI](https://ui.shadcn.com) | Latest | Component Library |
| [React Hook Form](https://react-hook-form.com) | 7.71.1 | Form Management |
| [Zod](https://zod.dev) | 4.3.5 | Form Validation |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.6 | Theme Switching |

---

## 🎓 Learning Path

### 📚 Day 1: React Fundamentals
**Path**: `/`  
**Topics**: Components, Props, State, Conditional Rendering, Event Handling  
**Practice**: 6 Interactive Stock Cards

### 📊 Day 2: Next.js Routing
**Path**: `/portfolio`, `/market`  
**Topics**: File-System Routing, Link Component, Shared Layouts, Dynamic Routes  
**Practice**: Portfolio Page + Market Data Page

### 🎨 Day 3: Shadcn UI Components
**Path**: `/components-demo`  
**Topics**: Card, Badge, Avatar, Tabs, Progress, Separator  
**Practice**: Complete Component Showcase

### 🎣 Day 4: React Hooks Deep Dive
**Path**: `/hooks-demo`  
**Topics**: Advanced useState, useEffect, Dependency Arrays, Cleanup Functions  
**Practice**: Real-time Stock Price Tracker

### ⚡ Day 5: Server vs Client Components
**Path**: `/rsc-demo`  
**Topics**: RSC Concepts, "use client" Directive, Component Selection Strategy  
**Practice**: Side-by-side Component Comparison

### 📝 Day 6: Form Handling & Validation
**Path**: `/form-demo`  
**Topics**: React Hook Form, Zod Validation, Real-time Error Feedback  
**Practice**: Complete Trading Form

### 🌓 Day 7: Dark Mode + Knowledge Integration
**Path**: `/theme-demo`  
**Topics**: next-themes Configuration, Tailwind Dark Mode, Review  
**Practice**: Theme Switcher + 7-Day Summary

---

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.17
- pnpm >= 8.0 (recommended) or npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/moli721/react-nextjs-learn.git
cd react-nextjs-learn

# 2. Install dependencies
pnpm install
# or
npm install

# 3. Start development server
pnpm dev
# or
npm run dev

# 4. Open browser
# http://localhost:3000
```

### Start Learning

1. Visit `/` to start Day 1
2. Follow "Next Lesson" button at bottom of each page
3. Read source code and understand comments
4. Modify code and observe changes

---

## 📂 Project Structure

```
react-nextjs-learn/
├── app/                      # Next.js App Router Pages
│   ├── page.tsx             # Day 1: React Basics
│   ├── portfolio/           # Day 2: Portfolio
│   ├── market/              # Day 2: Market Data
│   ├── components-demo/     # Day 3: Shadcn UI
│   ├── hooks-demo/          # Day 4: Hooks
│   ├── rsc-demo/            # Day 5: RSC
│   ├── form-demo/           # Day 6: Forms
│   ├── theme-demo/          # Day 7: Theme
│   └── layout.tsx           # Root Layout
│
├── components/              # Reusable Components
│   ├── ui/                 # Shadcn UI Components
│   ├── Navbar.tsx          # Navigation (Learning Path)
│   ├── LessonNav.tsx       # Lesson Navigation
│   ├── ThemeProvider.tsx   # Theme Provider
│   ├── ThemeToggle.tsx     # Theme Switcher
│   └── ...
│
├── lib/                    # Utilities
├── LEARNING_GUIDE.md       # Detailed Learning Guide
├── README.md               # Chinese Documentation
└── README_EN.md            # This File
```

---

## 🎯 Learning Tips

### 1. Follow the Order
Start from Day 1. Don't skip chapters. Each day builds on previous content.

### 2. Hands-On Practice
- Modify code and observe changes
- Try adding new features
- Create your own components
- Experiment with different styles

### 3. Understand the "Why"
Don't just memorize syntax. Ask yourself:
- Why is it written this way?
- Are there alternatives?
- What are the trade-offs?

### 4. Read Source Code
Every component has detailed comments. Combine with official docs for best results.

---

## 🌟 Features

### ✅ Implemented

- [x] Complete 7-day learning path
- [x] Consistent Day badges on all pages
- [x] Previous/Next lesson smart navigation
- [x] Full dark mode support
- [x] Responsive design (mobile/tablet/desktop)
- [x] Detailed code comments
- [x] TypeScript type safety
- [x] Real-time data simulation
- [x] Complete form validation system

### 🚧 Extensible Features (Exercise Suggestions)

- [ ] Add user authentication (NextAuth.js)
- [ ] Integrate real APIs (Yahoo Finance, Alpha Vantage)
- [ ] Add data persistence (Prisma + PostgreSQL)
- [ ] Implement data visualization (Recharts, Chart.js)
- [ ] Add unit tests (Vitest + React Testing Library)
- [ ] SEO optimization
- [ ] Internationalization (i18n)

---

## 🚀 Deploy to Vercel

This project is pre-configured for Vercel deployment. Deploy with one click!

### Method 1: One-Click Deploy (Recommended)

Click the button below to deploy directly to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/moli721/react-nextjs-learn)

### Method 2: Manual Deployment

1. **Fork this repository**
   - Click the Fork button in the top-right corner

2. **Log in to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with your GitHub account

3. **Import project**
   - Click "New Project"
   - Select your forked repository
   - Click "Import"

4. **Configure project**
   - Framework Preset: `Next.js` (auto-detected)
   - Root Directory: `./` (keep default)
   - Build Command: `pnpm build` (auto-configured)
   - Output Directory: `.next` (auto-configured)

5. **Deploy**
   - Click the "Deploy" button
   - Wait a few minutes for deployment!

6. **Access your site**
   - After deployment, Vercel provides a URL
   - Format: `https://react-nextjs-learn.vercel.app`

### Automatic Deployment

After configuration, Vercel automatically redeploys whenever you push to the main branch on GitHub.

### Environment Variables (Optional)

To add environment variables (e.g., API keys):

1. Go to Vercel project settings
2. Select "Environment Variables"
3. Add required variables
4. Redeploy the project

---

## 🤝 Contributing

All contributions are welcome!

### How to Contribute

1. Fork this repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Contribution Types

- 🐛 Fix Bugs
- ✨ Add Features
- 📝 Improve Documentation
- 🎨 Enhance UI/UX
- ♻️ Refactor Code
- ✅ Add Tests
- 🌐 Translate Documentation

---

## 📖 Resources

### Official Documentation
- [React Documentation](https://react.dev)
- [Next.js Documentation](https://nextjs.org/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Recommended Tutorials
- [React Official Tutorial](https://react.dev/learn)
- [Next.js Official Tutorial](https://nextjs.org/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Community
- [React Discord](https://discord.gg/react)
- [Next.js Discord](https://nextjs.org/discord)
- [Dev.to - React Tag](https://dev.to/t/react)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 💬 Contact

- **Issues**: [GitHub Issues](https://github.com/moli721/react-nextjs-learn/issues)
- **Discussions**: [GitHub Discussions](https://github.com/moli721/react-nextjs-learn/discussions)
- **Live Demo**: [https://react-nextjs-learn.vercel.app](https://react-nextjs-learn.vercel.app) (update after deployment)

---

## 🙏 Acknowledgments

Thanks to these amazing open-source projects:

- [Next.js](https://nextjs.org) - React Full-Stack Framework
- [Shadcn UI](https://ui.shadcn.com) - Beautiful UI Component Library
- [Tailwind CSS](https://tailwindcss.com) - Utility-First CSS Framework
- [Lucide Icons](https://lucide.dev) - Beautiful Icon Library

---

## ⭐ Star History

If this project helps you, please give it a Star ⭐

---

<div align="center">

**📚 Start Your React Learning Journey!**

Made with ❤️ for React Beginners

[⬆ Back to Top](#-react--nextjs--shadcn-ui-learning-journey)

</div>
