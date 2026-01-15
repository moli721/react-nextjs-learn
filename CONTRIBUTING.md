# 贡献指南 / Contributing Guide

[English](#english) | [中文](#中文)

---

## 中文

感谢你考虑为这个项目做出贡献！

### 🤝 如何贡献

#### 报告问题 (Bug Report)

如果你发现了 Bug，请：

1. 检查 [Issues](https://github.com/moli721/react-nextjs-learn/issues) 确认问题是否已存在
2. 如果不存在，创建新 Issue
3. 使用清晰的标题和描述
4. 提供复现步骤
5. 附上截图（如果适用）
6. 说明你的环境（操作系统、Node 版本、浏览器）

#### 功能建议 (Feature Request)

如果你有新功能的想法：

1. 创建一个 Issue，标签为 "enhancement"
2. 清楚描述功能的用途和价值
3. 如果可能，提供使用示例或设计草图

#### 提交代码 (Pull Request)

1. **Fork 仓库**
   ```bash
   # 点击右上角 Fork 按钮
   ```

2. **克隆你的 Fork**
   ```bash
   git clone https://github.com/moli721/react-nextjs-learn.git
   cd project-name/myapp1
   ```

3. **创建分支**
   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/bug-description
   ```

4. **安装依赖**
   ```bash
   pnpm install
   ```

5. **开发**
   - 遵循现有代码风格
   - 添加必要的注释
   - 确保代码通过 TypeScript 检查
   - 测试你的更改

6. **提交**
   ```bash
   git add .
   git commit -m "feat: add some feature"
   # 或
   git commit -m "fix: fix some bug"
   ```

   提交信息格式：
   - `feat:` 新功能
   - `fix:` Bug 修复
   - `docs:` 文档更新
   - `style:` 代码格式调整
   - `refactor:` 重构
   - `test:` 添加测试
   - `chore:` 构建/工具变动

7. **推送**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **创建 Pull Request**
   - 访问你的 Fork 页面
   - 点击 "New Pull Request"
   - 填写 PR 描述，说明你的更改
   - 等待审核

### 📝 代码规范

- 使用 TypeScript
- 遵循 ESLint 规则
- 使用有意义的变量名
- 添加清晰的注释（中英文均可）
- 组件使用 PascalCase 命名
- 文件名使用 kebab-case 或 PascalCase

### 🧪 测试

在提交 PR 前，请确保：

- [ ] 代码可以正常运行
- [ ] 没有 TypeScript 错误
- [ ] 没有 ESLint 警告
- [ ] 在不同浏览器测试过
- [ ] 深色模式正常工作

### 💬 交流

- 不确定某个更改是否合适？先开 Issue 讨论
- 需要帮助？在 Discussions 中提问
- 想要认领某个 Issue？在 Issue 下留言

---

## English

Thank you for considering contributing to this project!

### 🤝 How to Contribute

#### Report Bugs

If you find a bug:

1. Check [Issues](https://github.com/moli721/react-nextjs-learn/issues) to see if it exists
2. If not, create a new Issue
3. Use clear title and description
4. Provide reproduction steps
5. Include screenshots if applicable
6. Mention your environment (OS, Node version, browser)

#### Suggest Features

If you have an idea for a new feature:

1. Create an Issue with "enhancement" label
2. Clearly describe the purpose and value
3. Provide examples or design mockups if possible

#### Submit Code (Pull Request)

1. **Fork the repository**
   ```bash
   # Click Fork button in top-right
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/moli721/react-nextjs-learn.git
   cd project-name/myapp1
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/bug-description
   ```

4. **Install dependencies**
   ```bash
   pnpm install
   ```

5. **Develop**
   - Follow existing code style
   - Add necessary comments
   - Ensure TypeScript checks pass
   - Test your changes

6. **Commit**
   ```bash
   git add .
   git commit -m "feat: add some feature"
   # or
   git commit -m "fix: fix some bug"
   ```

   Commit message format:
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation update
   - `style:` Code formatting
   - `refactor:` Code refactoring
   - `test:` Add tests
   - `chore:` Build/tool changes

7. **Push**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **Create Pull Request**
   - Visit your fork page
   - Click "New Pull Request"
   - Fill in PR description
   - Wait for review

### 📝 Code Standards

- Use TypeScript
- Follow ESLint rules
- Use meaningful variable names
- Add clear comments (Chinese or English)
- Use PascalCase for components
- Use kebab-case or PascalCase for filenames

### 🧪 Testing

Before submitting PR, ensure:

- [ ] Code runs without errors
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Tested in different browsers
- [ ] Dark mode works properly

### 💬 Communication

- Unsure if a change is appropriate? Open an Issue first
- Need help? Ask in Discussions
- Want to claim an Issue? Comment on it

---

Thank you for your contribution! 🙏
