# 发布 / 开源迁移说明

当前 GitHub 仓库是**发布仓库**，只有：

```text
README.md
index.html
assets/styles.css
assets/app.js
```

目标是把它改成**源码仓库 + GitHub Pages 自动构建**。

## 一、清理旧发布文件

在 GitHub 仓库中删除旧的：

```text
assets/app.js
assets/styles.css
index.html
```

`docs/` 是本地生成目录，已加入 `.gitignore`，上传时不需要带上。

不要删除 `assets/logo-*.png`，它们是源码里的国家标志。

## 二、上传源码

把本目录下这些内容上传到仓库根目录：

```text
src/
tests/
tools/
assets/
.github/
LICENSE
LICENSE-CONTENT.md
NOTICE
README.md
CONTRIBUTING.md
PUBLISHING.md
package.json
build.mjs
bundle.mjs
serve.mjs
index.html
styles.css
.gitignore
```

不要上传：

```text
docs/            # 本地生成的规范/审计/预览，已 gitignore
corpus/          # 1.2GB 剧情语料，版权和体积都不适合仓库
release/         # CI 生成
dist/            # CI 生成
泰拉一生.html     # CI 生成
*.zip
```

## 三、开启 GitHub Actions Pages

仓库 Settings → Pages：

```text
Source: GitHub Actions
```

推送 `main` 后 workflow 会：

1. `npm run site` 构建
2. 上传 `release/`
3. 发布到 GitHub Pages

仓库里的 `.github/workflows/pages.yml` 已经写好。

## 四、本地命令

```bash
npm run build      # TS → dist
npm run bundle     # 单文件 HTML
npm run site       # release/ 站点
npm run check      # 全量回归
npm run audit-content
npm run audit-repeat
```

## 五、授权

- 代码：MIT
- 原创文字/文档：CC BY-NC-SA 4.0
- 《明日方舟》官方素材：权利归原权利人，见 NOTICE

如果没有 LICENSE，公开仓库不等于开源；现在这两个文件已经补齐。