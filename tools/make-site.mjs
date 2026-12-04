// 把单文件构建拆成可静态托管的多文件版本：release/index.html + assets/
import fs from 'node:fs';
const ROOT = process.cwd();
const html = fs.readFileSync(ROOT + '/泰拉一生.html', 'utf8');
const style = html.match(/<style>([\s\S]*?)<\/style>/);
const scriptTag = html.match(/<script>([\s\S]*?)<\/script>/);
if (!style || !scriptTag) throw new Error('单文件构建里找不到内联 style/script');
const label = (html.match(/h-build">([^<]+)/) || [])[1] || '';
const hash = (label.match(/·\s*([0-9a-f]{8})/) || [])[1] || 'dev';
const rel = ROOT + '/release';
fs.rmSync(rel, { recursive: true, force: true });
fs.mkdirSync(rel + '/assets', { recursive: true });
fs.writeFileSync(rel + '/assets/styles.css', style[1].trim() + '\n', 'utf8');
fs.writeFileSync(rel + '/assets/app.js', scriptTag[1].trim() + '\n', 'utf8');
const shell = html
  .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="./assets/styles.css?v=' + hash + '" />')
  .replace(/<script>[\s\S]*?<\/script>/, '<script src="./assets/app.js?v=' + hash + '"></script>');
fs.writeFileSync(rel + '/index.html', shell, 'utf8');
const readme = '# 泰拉一生 · 首批测试版（多文件）\n\n' +
  '这是拆分后的静态站点：HTML 外壳 + CSS + 一个应用 JS。比单文件更适合托管和缓存。\n\n' +
  '## 本地\n\n    npx serve release\n\n' +
  '## GitHub Pages\n\n把以下内容放到仓库根目录（保持相对路径）：\n\n    index.html\n    assets/styles.css\n    assets/app.js\n\n' +
  '然后 Settings -> Pages -> Deploy from a branch -> main / root。\n\n' +
  '## Netlify / Cloudflare Pages / Vercel\n\n- 构建命令：留空\n- 输出目录：release\n\n' +
  '## 说明\n\n- index.html 只有几 KB；\n- assets/app.js 是应用与数据；\n- assets/styles.css 独立缓存；\n- 单文件离线版仍保留在仓库根目录的 泰拉一生.html。\n\n构建：' + label + '\n';
fs.writeFileSync(rel + '/robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://rickardrk.github.io/TerraLifeSimulation/sitemap.xml\n', 'utf8');
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(rel + '/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  '  <url><loc>https://rickardrk.github.io/TerraLifeSimulation/</loc><lastmod>' + today + '</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n' +
  '</urlset>\n', 'utf8');
fs.writeFileSync(rel + '/README.md', readme, 'utf8');
console.log(JSON.stringify({ label, hash, html: fs.statSync(rel + '/index.html').size, js: fs.statSync(rel + '/assets/app.js').size, css: fs.statSync(rel + '/assets/styles.css').size }, null, 2));
