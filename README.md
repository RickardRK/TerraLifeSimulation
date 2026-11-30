# 泰拉一生 · 首批测试版（多文件）

这是拆分后的静态站点：HTML 外壳 + CSS + 一个应用 JS。比单文件更适合托管和缓存。

## 本地

    npx serve release

## GitHub Pages

把以下内容放到仓库根目录（保持相对路径）：

    index.html
    assets/styles.css
    assets/app.js

然后 Settings -> Pages -> Deploy from a branch -> main / root。

## Netlify / Cloudflare Pages / Vercel

- 构建命令：留空
- 输出目录：release

## 说明

- index.html 只有几 KB；
- assets/app.js 是应用与数据；
- assets/styles.css 独立缓存；
- 单文件离线版仍保留在仓库根目录的 泰拉一生.html。

构建：2026-11-30 09:43:15 UTC+08 · b7af2203
