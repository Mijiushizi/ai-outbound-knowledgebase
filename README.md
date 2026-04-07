# AI 外呼实战知识库 (AI Outbound Knowledgebase)

🔗 **线上知识库访问地址：[https://Mijiushizi.github.io/ai-outbound-knowledgebase/](https://Mijiushizi.github.io/ai-outbound-knowledgebase/)**

本项目是一个基于 [Quartz](https://quartz.jzhao.xyz/) 构建的静态知识库系统，专为 AI 外呼项目设计。系统集成了话术管理、数字员工配置、培训录音解析以及监控调度大盘等核心模块。

---

## 🛠️ 1. 本地开发与预览

在本地修改内容后，可以通过以下命令预览效果：

```bash
# 安装依赖（仅首次需要）
npm install

# 启动本地预览服务器 (默认访问 http://localhost:8080)
npx quartz build --serve
```

所有需要编辑的内容都在 `content/` 目录下。您可以使用 Obsidian 或其他 Markdown 编辑器直接修改该目录下的文件。

---

## 🔄 2. GitHub 代码同步与协作 (如何提交更新)

当您在本地新增了话术或修改了配置，需要将这些更改同步到 GitHub 仓库：

### 方法一：使用 Quartz 内置的同步命令（推荐）
Quartz 提供了一个快捷命令，可以一键完成 `git add`、`git commit` 和 `git push`：
```bash
npx quartz sync
```
*(注：如果出现冲突，系统会提示您先解决冲突。)*

### 方法二：使用标准的 Git 命令
如果您习惯使用 Git 命令行或图形化工具（如 GitHub Desktop）：
```bash
# 1. 暂存所有更改
git add .

# 2. 提交更改，并附带更新说明
git commit -m "feat: 更新了信贷电销促活话术及监控台配置"

# 3. 推送到 GitHub 远程仓库
git push origin main
```

---

## ⬇️ 3. 获取版本更新 (如何下载最新代码)

### 3.1 同步团队成员的最新内容
如果其他同事修改了内容并推送到了 GitHub，您需要在本地拉取最新代码：
```bash
# 获取并合并远程仓库的最新代码
git pull origin main
```
*(如果使用了 `npx quartz sync`，它在推送前也会自动尝试拉取最新代码。)*

### 3.2 升级底层 Quartz 引擎版本
当 Quartz 官方发布了新版本（包含新功能或 Bug 修复）时，您可以通过以下命令升级知识库的底层引擎，而不会丢失您的 `content/` 数据：
```bash
npx quartz update
```

---

## 🌐 4. 部署与网页端更新

本项目为纯静态网站，非常适合部署在 **Vercel**, **Cloudflare Pages**, **Netlify** 或 **GitHub Pages** 上。

### 网页内容是如何更新的？
现代的静态托管平台都支持 **CI/CD（持续集成/持续部署）**。这意味着您**不需要手动上传文件到服务器**，网页的更新流程如下：

1. **编辑内容**：在本地 `content/` 文件夹中修改或新增 Markdown 文档。
2. **推送到 GitHub**：使用 `npx quartz sync` 或 `git push` 将代码推送到 GitHub 的 `main` 分支。
3. **自动构建部署**：
   - 托管平台（如 Vercel/Cloudflare Pages）会自动监听到 GitHub 的代码更新。
   - 平台会在云端自动执行 `npx quartz build`。
   - 构建完成后（通常只需 1~2 分钟），线上的网页就会自动更新为您最新的内容。

### 手动部署（仅限无自动化平台的场景）
如果您必须手动部署到传统服务器（如 Nginx/Apache）：
```bash
# 1. 运行打包命令
npx quartz build

# 2. 将生成的 public/ 文件夹内的所有文件，上传到您的服务器根目录即可。
```

---

## 🚦 5. 常见问题排查

- **提交时报错 (Broken Link)**: 本项目配置了 `scripts/validate.mjs` 脚本。如果您在 Markdown 中写了死链（例如 `[[不存在的页面]]`），或者漏写了关键的 YAML 信息，提交前或构建时可能会报错。请根据终端提示修复链接后再推送。
- **页面未更新**: 推送代码后，请耐心等待 1-2 分钟。如果线上页面仍未更新，请登录您的托管平台（Vercel/Cloudflare）后台，检查 "Deployments" (部署日志) 是否有报错。
