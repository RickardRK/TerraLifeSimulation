/* 编造检测：把事件正文切成 4 字片段，看有多少比例在剧情语料里出现过。
   比例过低 = 这段很可能是自己编的，需要人工确认是否「合理」。
   用法：node tools/audit-fabrication.mjs [目标数量] */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENTS } from '../dist/data/events/index.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const corpusPath = process.env.CORPUS_PATH || join(ROOT, 'corpus', 'text_data.json');
if (!existsSync(corpusPath)) {
  console.log('corpus not found: ' + corpusPath + ' (set CORPUS_PATH to enable fabrication audit)');
  process.exit(0);
}
const raw = readFileSync(corpusPath, 'utf8');
const c = JSON.parse(raw.charCodeAt(0) === 0xFEFF ? raw.slice(1) : raw).zh_CN;
const text = Object.values(c).join('\n');

const grams = new Set();
for (let i = 0; i + 4 <= text.length; i++) grams.add(text.slice(i, i + 4));

/* 机构类专名抽检：只挑「X集团军 / X骑士团 / X议会 / X研究所 / X学院 / X事务所」这种 */
const NOUN_RE = /[\u4e00-\u9fa5]{2,4}(?:集团军|骑士团|议会|公爵府|研究所|学院|事务所)/g;
const unknown = new Map();
for (const e of EVENTS) {
  const body = (typeof e.text === 'function' ? e.text.toString() : String(e.text));
  for (const m of body.matchAll(NOUN_RE)) {
    const w = m[0];
    if (!text.includes(w)) {
      if (!unknown.has(w)) unknown.set(w, new Set());
      unknown.get(w).add(e.id);
    }
  }
}
if (unknown.size) {
  console.log('语料里查不到的机构专名：');
  for (const [w, ids] of [...unknown].slice(0, 20)) console.log('  ' + w + ' ← ' + [...ids].slice(0, 3).join(','));
} else {
  console.log('机构专名全部能在语料里找到');
}

const rows = [];
for (const e of EVENTS) {
  const body = (typeof e.text === 'function' ? e.text.toString() : String(e.text))
    .replace(/[^\u4e00-\u9fa5]/g, '');
  if (body.length < 20) continue;
  let hit = 0, total = 0;
  for (let i = 0; i + 4 <= body.length; i += 2) {
    total++;
    if (grams.has(body.slice(i, i + 4))) hit++;
  }
  rows.push({ id: e.id, ratio: hit / Math.max(1, total), text: body.slice(0, 26) });
}
rows.sort((a, b) => a.ratio - b.ratio);
const N = Number(process.argv[2] || 20);
console.log(`事件 ${rows.length} 条，与语料重合度最低的 ${N} 条：`);
for (const r of rows.slice(0, N)) {
  console.log(String((r.ratio * 100).toFixed(0)).padStart(3) + '%  ' + r.id.padEnd(22) + r.text);
}
const lowRows = rows.filter(r => r.ratio < 0.12);
const low = lowRows.length;
const report = ['# 低语料重合事件报告', '', '> `audit-fabrication.mjs` 自动生成；4-gram 与 corpus 重合度 < 12%。', '> 低重合 = 文本新颖/自创，不等于错误；用于抽审专名、时代、地点。', '', '| 重合度 | id | 正文摘要 |', '|---:|---|---|'];
for (const r of lowRows) report.push('| ' + (r.ratio * 100).toFixed(0) + '% | ' + r.id + ' | ' + r.text.replace(/\|/g, '/') + ' |');
writeFileSync('docs/FABRICATION_REPORT.md', report.join('\n') + '\n', 'utf8');
console.log(`\n重合度低于 12% 的共 ${low} 条（详见 docs/FABRICATION_REPORT.md）`);
