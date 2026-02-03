# 天津春节三日游攻略（天津 + 北京）

这个仓库用于发布一个可直接访问的静态攻略页面，并保留可二次编辑的源代码。

## 目录结构

- `docs/`：已构建的静态站点（用于 GitHub Pages 发布）
- `app/`：源代码（React + TypeScript + Vite）
- `攻略cx.md`：同内容的 Markdown 版本

## 本地查看

- 直接打开 `docs/index.html`（无需安装依赖）

或启动开发服务器（需要 Node.js）：

```bash
cd app
npm ci
npm run dev
```

## 更新发布内容（重新构建）

```bash
cd app
npm ci
npm run build
rm -rf ../docs
mkdir -p ../docs
cp -R dist/* ../docs/
touch ../docs/.nojekyll
```

## GitHub Pages 部署

在 GitHub 仓库页面：

1. `Settings` -> `Pages`
2. `Build and deployment` 选择 `Deploy from a branch`
3. `Branch` 选 `main`，`Folder` 选 `/docs`
4. 保存后等待 1-2 分钟生效

