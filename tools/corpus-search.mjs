/* 剧情语料检索：在 corpus/ 目录下的 JSON 里搜关键词，输出文件、上下文。
   语料来自 ArknightsSearch（剧情搜索）项目的 text_data.json。
   用法：node tools/corpus-search.mjs 内卫 意志 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname, basename } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CORPUS = join(ROOT, 'corpus');
const terms = process.argv.slice(2).filter(Boolean);
if (!terms.length) {
  console.log('用法：node tools/corpus-search.mjs 关键词 [关键词2 ...]');
  process.exit(0);
}
if (!existsSync(CORPUS)) {
  console.log('没有 corpus/ 目录。先运行 tools/fetch-corpus.ps1 下载剧情语料（见 corpus/README.md）。');
  process.exit(0);
}

/* 把所有 JSON 里的字符串抽出来（不关心具体结构） */
function* strings(node, path = '') {
  if (typeof node === 'string') { yield [path, node]; return; }
  if (Array.isArray(node)) { for (let i = 0; i < node.length; i++) yield* strings(node[i], `${path}[${i}]`); return; }
  if (node && typeof node === 'object') {
    for (const k of Object.keys(node)) yield* strings(node[k], path ? `${path}.${k}` : k);
  }
}

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.json')) files.push(p);
  }
})(CORPUS);

let hits = 0;
for (const file of files) {
  let json;
  let raw = readFileSync(file, 'utf8');
  if (raw.charCodeAt(0) === 0xFEFF) raw = raw.slice(1);
  try { json = JSON.parse(raw); } catch { continue; }
  for (const [path, text] of strings(json)) {
    if (!terms.every(t => text.includes(t))) continue;
    hits++;
    console.log(`\n[${basename(file)}] ${path}`);
    console.log('  ' + text.replace(/\s+/g, ' ').slice(0, 160));
    if (hits >= 60) { console.log('\n…已到 60 条，收住。'); process.exit(0); }
  }
}
console.log(`\n共 ${hits} 条命中（${files.length} 个文件）`);
