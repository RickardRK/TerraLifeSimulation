/* 标记（flag）闭环检查：
   1. 只被设置、从没被任何条件读取 → 悬空（写了分支却没人用）
   2. 只被读取、从没被任何地方设置 → 拼错或漏写
   用法：node tools/audit-flags.mjs */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith('.js')) out.push(p);
  }
  return out;
}

const files = [
  ...walk(join(DIST, 'data', 'events')),
  ...walk(join(DIST, 'engine')),
  ...walk(join(DIST, 'data', 'campaigns')),
  ...walk(join(DIST, 'data', 'packs')),
  ...walk(join(DIST, 'ui')),
  join(DIST, 'data', 'world', 'stageExtras.js'),
  join(DIST, 'data', 'core', 'achievements.js'),
];
const sets = new Map();
const reads = new Map();

const where = new Map();
const note = (map, flag, file) => {
  if (!map.has(flag)) map.set(flag, new Set());
  map.get(flag).add(file);
};

for (const f of files) {
  const code = readFileSync(f, 'utf8');
  const rel = f.slice(ROOT.length + 1);
  for (const m of code.matchAll(/\.flag\(\s*'([^']+)'\s*\)/g)) { note(sets, m[1], rel); where.set(m[1], rel); }
  for (const m of code.matchAll(/\.flags\.add\(\s*'([^']+)'\s*\)/g)) note(sets, m[1], rel);
  for (const m of code.matchAll(/(?<!fired)\.has\(\s*'([^']+)'\s*\)/g)) note(reads, m[1], rel);
  for (const m of code.matchAll(/\.flags\.has\(\s*'([^']+)'\s*\)/g)) note(reads, m[1], rel);
}

/* 只由战役选项设置的标记（kt_ / zt_ / dp_ 之类）是记录性标记，不进悬空报告 */
const isRecord = (k) => /[\\/]campaigns[\\/][^\\/]+\.js$|(campaigns|stageExtras)\.js$/.test(where.get(k) || '');
const ALL = process.argv.includes('--all');
const orphanSet = [...sets.keys()].filter(k => !reads.has(k) && !isRecord(k));
const recordOnly = [...sets.keys()].filter(k => !reads.has(k) && isRecord(k));
const orphanRead = [...reads.keys()].filter(k => !sets.has(k));

console.log(`扫描 ${files.length} 个文件｜设置 ${sets.size} 个｜读取 ${reads.size} 个｜战役记录性 ${recordOnly.length} 个`);
if (orphanSet.length) {
  console.log(`\n只设置、从未被读取（悬空）${orphanSet.length} 个：`);
  orphanSet.sort().slice(0, ALL ? 999 : 25).forEach(k => console.log('  ' + k + '  ← ' + [...sets.get(k)].slice(0, 2).join(', ')));
  if (!ALL && orphanSet.length > 25) console.log('  ……其余 ' + (orphanSet.length - 25) + ' 个略（--all 看全部）');
}
if (orphanRead.length) {
  console.log(`\n只读取、从未被设置（可能拼错）${orphanRead.length} 个：`);
  orphanRead.sort().forEach(k => console.log('  ' + k + '  ← ' + [...reads.get(k)].slice(0, 3).join(', ')));
}
if (!orphanSet.length && !orphanRead.length) console.log('✓ 所有标记都有设置方与读取方');
/* 只有「读了却没人设」算严重错误；「设了没人读」多为记录性标记 */
if (orphanRead.length) process.exitCode = 1;
