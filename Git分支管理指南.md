# 🚀 Git 分支管理指南 — 多人协作开发

> 适用项目：`vue3-router-demo`
> 策略：**GitHub Flow**（轻量高效，适合前端团队）

---

## 📋 目录

1. [前置准备：初始化 Git 并推送 GitHub](#1-前置准备初始化-git-并推送-github)
2. [分支策略总览](#2-分支策略总览)
3. [分支命名规范](#3-分支命名规范)
4. [日常开发完整流程](#4-日常开发完整流程)
5. [Pull Request 与 Code Review](#5-pull-request-与-code-review)
6. [冲突解决指南](#6-冲突解决指南)
7. [Git 提交规范](#7-git-提交规范)
8. [常见场景速查](#8-常见场景速查)
9. [团队协作最佳实践](#9-团队协作最佳实践)
10. [常用命令速查表](#10-常用命令速查表)

---

## 1. 前置准备：初始化 Git 并推送 GitHub

### 1.1 本地初始化

```bash
# 进入项目目录
cd vue3-router-demo

# 初始化 Git 仓库
git init

# 确保 .gitignore 已配置（你的项目已有，确认内容正确）
cat .gitignore
```

**`.gitignore` 应包含：**

```gitignore
node_modules/
dist/
.env
.env.local
*.local
.DS_Store
```

### 1.2 首次提交

```bash
# 查看当前状态
git status

# 暂存所有文件
git add .

# 首次提交
git commit -m "chore: 初始化项目 — Vue 3 + Vue Router 侧边栏导航"
```

### 1.3 推送到 GitHub

```bash
# 分支重命名为 main（GitHub 默认主分支）
git branch -M main

# 关联远程仓库（替换 <你的仓库地址>）
git remote add origin https://github.com/<你的用户名>/<仓库名>.git

# 推送到 GitHub
git push -u origin main
```

> **💡 提示**：在 GitHub 上先创建一个**空仓库**（不要勾选 README / .gitignore / License），然后再执行以上推送命令。

---

## 2. 分支策略总览

采用 **GitHub Flow** 模型，核心原则：

```
main ────────────────────────────────────────────── ▶ (生产就绪)
  │
  ├── feat/sidebar-nav ───── ▶ PR ── ▶ merge ── ✕ (删除)
  │
  ├── fix/router-404 ─────── ▶ PR ── ▶ merge ── ✕ (删除)
  │
  └── feat/user-profile ──── ▶ PR ── ▶ merge ── ✕ (删除)
```

### 两种长期分支

| 分支 | 用途 | 保护规则 |
|------|------|----------|
| `main` | 生产就绪代码，始终可部署 | ✅ 必须保护 |
| `develop` | 集成分支（可选，小团队可省略） | 建议保护 |

### 短期分支（功能 / 修复）

| 类型 | 从哪个分支创建 | 合并回哪个分支 | 生命周期 |
|------|---------------|---------------|----------|
| `feat/*` | `main` | `main` | 功能完成后删除 |
| `fix/*` | `main` | `main` | 修复完成后删除 |
| `hotfix/*` | `main` | `main` + 同步到 `develop` | 紧急修复后删除 |

> **🔑 关键原则**：`main` 分支永远是稳定可发布的代码。所有开发都在功能分支上进行，通过 PR 合并。

---

## 3. 分支命名规范

### 命名格式

```
<type>/<描述>-<可选编号>
```

### Type 前缀

| 前缀 | 用途 | 示例 |
|------|------|------|
| `feat/` | 新功能 | `feat/sidebar-navigation` |
| `fix/` | Bug 修复 | `fix/router-redirect-loop` |
| `hotfix/` | 紧急线上修复 | `hotfix/login-crash` |
| `refactor/` | 代码重构 | `refactor/api-service-layer` |
| `docs/` | 文档更新 | `docs/api-usage-guide` |
| `chore/` | 杂项（构建、依赖） | `chore/update-vite-to-v8` |
| `test/` | 测试相关 | `test/add-navbar-unit-tests` |
| `style/` | 样式调整 | `style/sidebar-color-theme` |

### 命名规则

- ✅ 全部小写
- ✅ 用短横线 `-` 分隔单词
- ✅ 简洁有含义，一句话说清做什么
- ❌ 不要用拼音
- ❌ 不要用自己名字
- ❌ 不要超过 4 个单词

**好例子：**
```
feat/user-login-form
fix/header-responsive-layout
refactor/router-config-split
```

**差例子：**
```
feat/zhangsan                     ← 用名字无意义
fix/bug123                        ← 不说清修了什么
feat/something_awesome_and_cool   ← 太长
```

---

## 4. 日常开发完整流程

### 场景一：开发新功能（以"添加用户管理页面"为例）

```bash
# ① 确保在 main 分支且是最新代码
git checkout main
git pull origin main

# ② 创建功能分支
git checkout -b feat/user-management

# ③ 开发 → 小步提交
git add src/views/UserList.vue
git commit -m "feat: 添加用户列表页面布局"

git add src/router/index.js
git commit -m "feat: 注册用户管理路由"

git add src/components/UserTable.vue
git commit -m "feat: 实现用户数据表格组件"

# ④ 推送到远程（备份 + 协作可见）
git push -u origin feat/user-management

# ⑤ 开发过程中保持与 main 同步
git checkout main
git pull origin main
git checkout feat/user-management
git merge main          # 或使用 git rebase main
# 解决冲突（如有）→ 继续开发

# ⑥ 功能完成 → 去 GitHub 发起 Pull Request
```

### 场景二：紧急修复线上 Bug

```bash
# ① 从 main 创建 hotfix 分支
git checkout main
git pull origin main
git checkout -b hotfix/sidebar-crash-on-mobile

# ② 修复 → 提交 → 推送
git add src/components/Sidebar.vue
git commit -m "fix: 修复移动端侧边栏崩溃问题"
git push -u origin hotfix/sidebar-crash-on-mobile

# ③ 立即发起 PR，标注为紧急
# ④ 合并后通知团队拉取最新 main
```

### 场景三：代码审查后需要修改

```bash
# 当 reviewer 提出修改意见时：

# ① 在同一个功能分支上继续修改
git checkout feat/user-management

# ② 修改代码后提交
git add src/views/UserList.vue
git commit -m "refactor: 根据 PR 审查意见优化列表渲染逻辑"

# ③ 推送到远程（PR 会自动更新）
git push origin feat/user-management
```

---

## 5. Pull Request 与 Code Review

### 5.1 发起 PR 的时机

- ✅ 功能开发完成，本地测试通过
- ✅ 代码已自审（自己先过一遍 diff）
- ✅ 没有遗留的 `console.log` 或调试代码
- ✅ 相关文档已更新

### 5.2 PR 标题格式

```
<type>(<scope>): <简短描述>

示例：
feat(router): 添加用户管理模块路由
fix(sidebar): 修复移动端菜单折叠动画
refactor(api): 统一错误处理中间件
```

### 5.3 PR 描述模板

在项目根目录创建 `.github/PULL_REQUEST_TEMPLATE.md`：

```markdown
## 📝 变更描述
<!-- 简要描述这个 PR 做了什么 -->

## ✅ 变更类型
- [ ] 新功能 (feat)
- [ ] Bug 修复 (fix)
- [ ] 重构 (refactor)
- [ ] 文档 (docs)
- [ ] 样式 (style)
- [ ] 其他

## 🧪 测试
<!-- 如何测试这些变更？ -->

- [ ] 本地 `npm run dev` 测试通过
- [ ] 构建 `npm run build` 无报错
- [ ] 功能验证截图（如有）

## 📸 截图
<!-- UI 变更请附上前后对比截图 -->

## 🔗 相关 Issue
<!-- 关联 Issue：#123 -->
```

### 5.4 Code Review 流程

```
开发者发起 PR  ──▶  指定 Reviewer  ──▶  Reviewer 审查
                                              │
                              ┌── 通过 ────────┤
                              │                │
                              ▼                ▼
                          合并到 main      提出修改意见
                          删除功能分支          │
                                               ▼
                                          开发者修改
                                          重新提交审查
```

### 5.5 合并策略选择

| 策略 | 适用场景 | 命令 |
|------|---------|------|
| **Squash and Merge**（推荐） | 功能分支，保持 main 历史干净 | GitHub 界面选择 |
| **Merge Commit** | 需要保留完整分支历史 | GitHub 界面选择 |
| **Rebase and Merge** | 线性历史，无合并提交 | GitHub 界面选择 |

> **💡 推荐**：前端小功能用 **Squash and Merge**，将整个功能的所有提交压缩成一个提交并入 main，保持主分支历史干净。

---

## 6. 冲突解决指南

### 6.1 冲突是如何产生的？

```
main:     A ── B ── C ── D
                \         \
feat/x:          E ── F ── ❌ 冲突！

队友修改了同一个文件的同一行
```

### 6.2 解决冲突的标准流程

```bash
# ① 切换到 main 并拉取最新
git checkout main
git pull origin main

# ② 切回功能分支，合并 main
git checkout feat/user-management
git merge main

# 此时终端会提示冲突文件：
# CONFLICT (content): Merge conflict in src/router/index.js
```

### 6.3 冲突标记解读

在编辑器中打开冲突文件，你会看到：

```javascript
// src/router/index.js
const routes = [
  { path: '/', component: Home },
<<<<<<< HEAD                    // ← 你当前分支的代码
  { path: '/users', component: UserList },
=======                          // ← 分隔线
  { path: '/members', component: MemberList },
>>>>>>> main                    // ← main 分支的代码
  { path: '/about', component: About },
];
```

### 6.4 解决冲突步骤

```bash
# ① 手动编辑文件，删除冲突标记，保留正确的代码
# 上面例子中，可能需要保留两行路由：

# ② 标记冲突已解决
git add src/router/index.js

# ③ 完成合并提交
git commit -m "merge: 解决与 main 分支路由配置冲突"

# ④ 推送到远程
git push origin feat/user-management
```

### 6.5 VSCode 中解决冲突（推荐）

VSCode 内置了冲突解决工具：
1. 打开冲突文件，看到彩色标记
2. 点击 `Accept Current` / `Accept Incoming` / `Accept Both`
3. 手动微调后保存
4. `git add` + `git commit`

---

## 7. Git 提交规范

采用 **Conventional Commits**（约定式提交）规范。

### 格式

```
<type>(<scope>): <subject>

<body>（可选）

<footer>（可选）
```

### 常用 Type

| Type | 说明 | 示例 |
|------|------|------|
| `feat` | 新功能 | `feat(router): 添加嵌套路由支持` |
| `fix` | Bug 修复 | `fix(sidebar): 修复折叠时图标错位` |
| `refactor` | 重构 | `refactor(api): 提取公共请求拦截器` |
| `docs` | 文档 | `docs: 添加组件使用说明` |
| `style` | 样式 | `style(sidebar): 调整菜单间距` |
| `chore` | 构建/依赖 | `chore: 升级 Vite 到 v8.1` |
| `test` | 测试 | `test(navbar): 添加导航组件单元测试` |
| `perf` | 性能优化 | `perf(list): 虚拟滚动优化长列表` |

### Scope 建议（本项目）

```
router   — 路由相关
sidebar  — 侧边栏
navbar   — 导航栏
layout   — 布局
api      — 接口
config   — 配置
```

### 好的提交消息

```bash
git commit -m "feat(router): 添加用户详情页路由及参数传递"
git commit -m "fix(sidebar): 修复移动端菜单无法收起的问题"
git commit -m "refactor(api): 统一请求拦截器和错误处理"
git commit -m "docs: 完善组件 Props 注释说明"
```

### 差的提交消息

```bash
git commit -m "fix"              ← 不知道修了什么
git commit -m "update"           ← 不知道更新了什么
git commit -m "改了一些东西"       ← 用中文且不具体
git commit -m "aaaaaaaa"         ← 无效信息
```

---

## 8. 常见场景速查

### 8.1 队友更新了 main，我要同步

```bash
git checkout main
git pull origin main
git checkout feat/my-feature
git merge main
```

### 8.2 提交错了，想撤销最近一次提交（保留改动）

```bash
git reset --soft HEAD~1
# 文件改动回到暂存区，可以重新修改后提交
```

### 8.3 提交错了，想完全撤销（丢弃改动）⚠️ 危险

```bash
git reset --hard HEAD~1
# 改动彻底丢失，谨慎使用！
```

### 8.4 暂存当前工作，临时切换到其他分支

```bash
# 暂存当前改动
git stash

# 切换去做其他事情
git checkout hotfix/urgent-fix
# ... 处理完切回来 ...

git checkout feat/my-feature

# 恢复之前暂存的改动
git stash pop
```

### 8.5 查看分支合并图

```bash
git log --graph --oneline --all --decorate
```

### 8.6 删除已合并的远程分支

```bash
# 删除远程分支
git push origin --delete feat/old-feature

# 删除本地分支
git branch -d feat/old-feature
```

### 8.7 把某次提交应用到当前分支

```bash
# 从其他分支"摘取"某次提交
git cherry-pick <commit-hash>
```

---

## 9. 团队协作最佳实践

### ✅ DO — 应该做的

1. **每天开始工作前拉取最新代码**
   ```bash
   git checkout main && git pull origin main
   ```

2. **一个分支只做一件事**
   - ❌ 一个分支里又修 Bug 又加新功能又改样式
   - ✅ 每个分支职责单一

3. **小步提交，频繁推送**
   - 每完成一个小逻辑就 commit
   - 每天结束前 push 到远程（备份）

4. **合并前先同步 main**
   ```bash
   git checkout main && git pull
   git checkout feat/xxx && git merge main
   ```

5. **PR 描述写清楚**
   - 做了什么、为什么这样做、如何测试

6. **Code Review 时保持友好**
   - 提建议而不是命令
   - 指出问题的同时给出理由

### ❌ DON'T — 不应该做的

1. **不要直接在 main 上开发**
   - main 只接受 PR 合并

2. **不要 force push 到共享分支**
   ```bash
   git push --force origin feat/shared-branch   ← 会覆盖队友的代码！
   ```

3. **不要提交大文件**
   - `node_modules/`、`dist/`、视频、PSD 不要提交

4. **不要提交密钥**
   - API Key、Token、密码等敏感信息绝不上传

5. **不要积累大量改动再一次提交**
   - 一个 PR 改动超过 500 行就很难审查

6. **不要在公共分支上 rebase**
   - 如果分支只有你自己在用，可以 rebase
   - 如果有队友也在用这个分支，不要 rebase

---

## 10. 常用命令速查表

### 分支操作

| 操作 | 命令 |
|------|------|
| 查看所有分支 | `git branch -a` |
| 创建分支 | `git checkout -b feat/xxx` |
| 切换分支 | `git checkout feat/xxx` |
| 删除本地分支 | `git branch -d feat/xxx` |
| 删除远程分支 | `git push origin --delete feat/xxx` |
| 重命名分支 | `git branch -m old-name new-name` |

### 同步操作

| 操作 | 命令 |
|------|------|
| 拉取远程更新 | `git pull origin main` |
| 推送本地分支 | `git push -u origin feat/xxx` |
| 推送已有分支 | `git push origin feat/xxx` |
| 强制推送 ⚠️ | `git push --force-with-lease origin feat/xxx` |

### 提交操作

| 操作 | 命令 |
|------|------|
| 查看状态 | `git status` |
| 查看差异 | `git diff` |
| 暂存文件 | `git add <file>` |
| 提交 | `git commit -m "feat: 描述"` |
| 修改最后一次提交 | `git commit --amend` |
| 查看提交历史 | `git log --oneline --graph` |

### 撤销操作

| 操作 | 命令 |
|------|------|
| 取消暂存 | `git restore --staged <file>` |
| 丢弃工作区改动 | `git restore <file>` |
| 撤销提交（保留改动） | `git reset --soft HEAD~1` |
| 撤销提交（丢弃改动）⚠️ | `git reset --hard HEAD~1` |

### 合并操作

| 操作 | 命令 |
|------|------|
| 合并分支 | `git merge <branch>` |
| 变基 | `git rebase main` |
| 终止合并 | `git merge --abort` |
| 暂存当前工作 | `git stash` |
| 恢复暂存 | `git stash pop` |

---

## 📊 团队开发全景流程图

```
                        ┌─────────────────────────────────┐
                        │          GitHub 仓库              │
                        │                                 │
                        │   main ◀── PR ── feat/a         │
                        │     ▲                           │
                        │     └──── PR ── feat/b          │
                        │     ▲                           │
                        │     └──── PR ── feat/c          │
                        └─────────────────────────────────┘
                              ▲              ▲
                              │              │
                         git push        git push
                              │              │
                        ┌─────┴──────┐ ┌────┴──────┐
                        │  开发者 A   │ │  开发者 B  │
                        │            │ │            │
                        │ feat/a     │ │ feat/b     │
                        │ feat/c     │ │            │
                        └────────────┘ └────────────┘
```

### 一天的工作节奏

```
09:00  git pull origin main              ← 拉取最新代码
09:05  git checkout -b feat/xxx          ← 创建功能分支
09:30  开发中...                          ← 小步提交
10:00  git commit -m "feat: xxx"         ← 完成一个小功能点
12:00  git push origin feat/xxx          ← 午休前推送（备份）
14:00  继续开发...
16:00  git merge main                    ← 同步主分支最新代码
17:00  git push origin feat/xxx          ← 推送最终版本
17:10  在 GitHub 发起 PR                  ← 请求代码审查
17:30  根据 Review 修改 → Push → 合并     ← 完成合并
```

---

## 🔧 GitHub 仓库设置建议

完成首次推送后，建议在 GitHub 仓库做以下设置：

### 分支保护规则（Settings → Branches → Add rule）

1. **`main` 分支保护：**
   - ✅ Require a pull request before merging
   - ✅ Require approvals（至少 1 人审查通过）
   - ✅ Require status checks to pass before merging
   - ✅ Require conversation resolution before merging

2. **`develop` 分支保护（如有）：**
   - ✅ Require a pull request before merging
   - ✅ Require approvals（至少 1 人）

### 团队成员权限设置（Settings → Collaborators）

| 角色 | 权限 |
|------|------|
| **Maintainer** | 管理仓库、合并 PR |
| **Developer** | 创建分支、发起 PR、审查代码 |
| **Read-only** | 仅查看代码 |

---

> **📌 总结**：Git 分支管理的核心思想是 **"隔离开发，审核合并"**。每个人在自己的分支上工作，通过 PR 机制确保代码质量，最终集成到稳定的 main 分支。这就像多条河流各自流淌，最终汇入主干 —— 互不干扰，秩序井然。

---

*文档创建日期：2026-06-25*
*适用项目：vue3-router-demo*
