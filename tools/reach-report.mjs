/* 覆盖率体检：跑若干局，统计每条事件被触发的次数。
   输出 reach-report.md：从没触发过的、触发过多的、只在极少数局里出现的。 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { createLife, tick, choose, resolveChoices } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';

const RUNS = Number(process.argv[2] || 800);
const COUNTRIES = ['乌萨斯', '卡西尼亚', '卡西米尔', '维多利亚', '拉特兰', '莱塔尼亚', '哥伦比亚', '谢拉格', '萨米', '伊比利亚', '东', '炎', '叙拉古', '萨尔贡', '卡兹戴尔', '雷姆必拓', '玻利瓦尔', '阿戈尔', '荒地'];

const hits = new Map();   // id → 次数
const livesHit = new Map(); // id → 触发的局数

for (let i = 0; i < RUNS; i++) {
  const country = COUNTRIES[i % COUNTRIES.length] === '卡西尼亚' ? '乌萨斯' : COUNTRIES[i % COUNTRIES.length];
  const s = createLife({ country, seed: 'reach' + i });
  let g = 0;
  const seen = new Set();
  while (s.alive && g++ < 3000) {
    const r = tick(s);
    if (r.kind === 'event') {
      hits.set(r.ev.id, (hits.get(r.ev.id) || 0) + 1);
      if (!seen.has(r.ev.id)) { seen.add(r.ev.id); livesHit.set(r.ev.id, (livesHit.get(r.ev.id) || 0) + 1); }
      const ch = resolveChoices(r.ev, s);
      if (ch.length) choose(s, Math.floor(s.rng() * ch.length), ch);
      else s.pending = null;
    } else if (!s.alive) break;
  }
}

const all = EVENTS.filter(e => typeof e.choices !== 'function');
const never = all.filter(e => !hits.has(e.id));
const rare = all.filter(e => hits.has(e.id) && (livesHit.get(e.id) || 0) <= Math.max(1, Math.floor(RUNS * 0.002)) && !e.must);
const top = [...hits.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);

const fmtCond = e => e.cond.toString().replace(/\s+/g, ' ').replace(/\s*=>\s*/, ' => ').slice(0, 110);
const lines = ['# 事件覆盖率体检', '', `跑了 ${RUNS} 局（轮换 ${COUNTRIES.length} 个国家）｜事件 ${all.length} 条`, ''];

lines.push(`## 从没触发过（${never.length} 条）`, '');
lines.push('| 事件 | 条件 |', '|---|---|');
for (const e of never) lines.push(`| \`${e.id}\` | ${fmtCond(e)} |`);
lines.push('');

lines.push(`## 极少触发（${rare.length} 条，≤${Math.max(1, Math.floor(RUNS * 0.002))} 局）`, '');
for (const e of rare) lines.push(`- \`${e.id}\`　${fmtCond(e)}`);
lines.push('');

lines.push('## 触发最多', '', '| 事件 | 次数 | 局数 |', '|---|---|---|');
for (const [id, n] of top) lines.push(`| \`${id}\` | ${n} | ${livesHit.get(id) || 0} |`);
lines.push('');

const outPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'reach-report.md');
writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log(`事件 ${all.length}｜从未触发 ${never.length}｜极少 ${rare.length}｜报告 ${outPath}`);
console.log('从未触发的示例：', never.slice(0, 8).map(e => e.id).join(', '));
