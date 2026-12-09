/* 职业链连续性审计：T3 是否回读 T2 留下的 flag/状态。只读。 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const PACKS = { ursus: '乌萨斯', victoria: '维多利亚', kjerag: '谢拉格' };
const rows = [];
for (const [slug, country] of Object.entries(PACKS)) {
  const root = join('src/data/packs', slug, 'events', 'careers');
  if (!existsSync(root)) continue;
  for (const dir of readdirSync(root)) {
    const f = join(root, dir, 'tier3.ts');
    if (!existsSync(f)) continue;
    const src = readFileSync(f, 'utf8');
    const flags = [...src.matchAll(/s\.has\(['"]([^'"]+)['"]\)/g)].map(m => m[1]);
    const ids = [...src.matchAll(/id:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
    if (!flags.length) rows.push({ country, career: dir, t3: ids, flags: [], issue: 'T3 没有 s.has(...) 前置 flag 回读' });
  }
}
console.log(JSON.stringify({ checked: rows.length ? 'ok' : 'all', noFlag: rows }, null, 2));
