/* 生成 docs/事件总览.md：编年史 / 战役 / 职业事件 / 普通事件 / 无选项日常句，分类列出。
   用法：node tools/dump-events.mjs */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENTS } from '../dist/data/events/index.js';
import { TIMELINE } from '../dist/data/core/timeline.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
import {
  DAILY_BABY, DAILY_YOUNG, DAILY_ADULT, DAILY_OLD, DAILY_WORLD,
  SETTLEMENT_DAILY, TAG_DAILY, WORLD_EGGS, VICTORIA_DAILY, DISTRICTS_DAILY,
  SEASON_DAILY
} from '../dist/data/world/misc.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = [];
const p = (s = '') => out.push(s);

const years = (cond) => {
  const m = cond.match(/year\s*>=\s*(\d{4})/);
  const n = cond.match(/year\s*<=\s*(\d{4})/);
  const e = cond.match(/year\s*===\s*(\d{4})/);
  if (e) return e[1];
  if (m && n) return m[1] + '–' + n[1];
  if (m) return m[1] + '+';
  if (n) return '≤' + n[1];
  return '';
};

const FACTION_PREFIX = /^(reunion_|tulin_|tara_|deep_pool|hilda_|miner_|student_|blade_|vic_selfsave|vic_sarkaz|dead_mire|fire_return|tara_nasrsha)/;

const faction = [], career = [], normal = [];
for (const e of EVENTS) {
  const cond = String(e.cond);
  if (FACTION_PREFIX.test(e.id)) faction.push(e);
  else if (e.jobs || e.types || /career/.test(cond)) career.push(e);
  else normal.push(e);
}

p('# 事件总览');
p('');
p('> 自动生成：`node tools/dump-events.mjs`（每次 `bundle.mjs` 也会重跑）');
p('');
p('| 类别 | 数量 |');
p('|---|---|');
p(`| 编年史条目 | ${TIMELINE.length} |`);
p(`| 战役 | ${Object.keys(CAMPAIGNS).length} 场 / ${Object.values(CAMPAIGNS).reduce((a, c) => a + c.stages.length, 0)} 段 |`);
p(`| 阵营事件 | ${faction.length} |`);
p(`| 职业事件 | ${career.length} |`);
p(`| 普通事件 | ${normal.length} |`);
p(`| 无选项日常句池 | ${[DAILY_BABY, DAILY_YOUNG, DAILY_ADULT, DAILY_OLD, DAILY_WORLD].reduce((a, x) => a + x.length, 0)} 条（另有按聚落/标签/地区/国家的池） |`);
p('');

p('## 一、编年史');
p('');
p('| 年 | 月 | 事件 | 限定国家 |');
p('|---|---|---|---|');
for (const t of [...TIMELINE].sort((a, b) => a.y - b.y || (a.m || 6) - (b.m || 6))) {
  p(`| ${t.y} | ${t.m || ''} | ${t.t} | ${(t.c || []).join('、') || '全泰拉'} |`);
}
p('');

p('## 二、战役');
p('');
p('| 战役 | 年份 | 烈度 | 段数 | 视角分支 |');
p('|---|---|---|---|---|');
for (const [id, c] of Object.entries(CAMPAIGNS)) {
  const withBy = c.stages.filter(s => s.choicesBy).length;
  p(`| ${c.name}（${id}） | ${c.year}.${c.month} | ${c.intensity || 2} | ${c.stages.length} | ${withBy} 段整段替换 |`);
}
p('');

p('## 三、阵营事件');
p('');
p('| 事件 | 年份 | 职业限定 | 开头一句 |');
p('|---|---|---|---|');
for (const e of faction) {
  const cond = String(e.cond);
  const car = (cond.match(/career\s*===\s*'([^']+)'/) || [])[1] || (cond.match(/\['([^']+)'[^\]]*\]\.includes\(s\.career\)/) || [])[1] || '';
  const txt = (typeof e.text === 'function' ? e.text({ place: '', year: 0, age: 20, career: '', stats: { vit: 40, fars: 40, arts: 40, know: 40, will: 40, fame: 3, wealth: 0 }, flags: new Set(), has: () => false, rng: () => 0.5, chance: () => false, add: () => {}, risk: () => false }) : String(e.text));
  p(`| \`${e.id}\` | ${years(cond)} | ${car || '—'} | ${String(txt).slice(0, 34).replace(/\n/g, ' ')} |`);
}
p('');

p('## 四、职业事件');
p('');
p('| 事件 | 年份 | 职业/大类 | 开头一句 |');
p('|---|---|---|---|');
for (const e of career) {
  const cond = String(e.cond);
  const car = (cond.match(/career\s*===\s*'([^']+)'/) || [])[1] || (e.jobs || []).join('/') || (e.types || []).join('/') || '';
  p(`| \`${e.id}\` | ${years(cond)} | ${car || '—'} | ${String(e.text).slice(0, 34).replace(/\n/g, ' ')} |`);
}
p('');

p('## 五、普通事件');
p('');
p('| 事件 | 年份 | 地点/标签 | 开头一句 |');
p('|---|---|---|---|');
for (const e of normal) {
  const cond = String(e.cond);
  const where = [].concat(e.cities || [], e.cityTags ? ['标签:' + e.cityTags.join('/')] : [], e.settlement ? ['聚落:' + e.settlement.join('/')] : []).join(' ');
  p(`| \`${e.id}\` | ${years(cond)} | ${where || '不限'} | ${String(e.text).slice(0, 34).replace(/\n/g, ' ')} |`);
}
p('');

p('## 六、无选项日常句');
p('');
p('| 池子 | 条数 | 例句 |');
p('|---|---|---|');
const pools = [
  ['婴儿', DAILY_BABY], ['少年', DAILY_YOUNG], ['成年', DAILY_ADULT], ['老年', DAILY_OLD], ['世界见闻', DAILY_WORLD],
  ...Object.entries(SETTLEMENT_DAILY).map(([k, v]) => ['聚落·' + k, v]),
  ...Object.entries(TAG_DAILY).map(([k, v]) => ['标签·' + k, v]),
  ...Object.entries(SEASON_DAILY).map(([k, v]) => ['气候·' + k + '（按季节）', Object.values(v).flat()]),
  ['世界彩蛋', WORLD_EGGS.map(x => x.t)],
  ...Object.entries(VICTORIA_DAILY).map(([k, v]) => ['维多利亚·' + k, v]),
  ...Object.entries(DISTRICTS_DAILY).map(([k, v]) => ['地区·' + k, v]),
  ...Object.entries(COUNTRIES).map(([k, v]) => ['国家日常·' + k, v.daily])
];
for (const [name, list] of pools) {
  if (!list || !list.length) continue;
  p(`| ${name} | ${list.length} | ${String(list[0]).slice(0, 30)} |`);
}
p('');

mkdirSync(join(ROOT, 'docs'), { recursive: true });
writeFileSync(join(ROOT, 'docs', '事件总览.md'), out.join('\n'), 'utf8');
console.log('已生成 docs/事件总览.md');
console.log(`编年史 ${TIMELINE.length}｜战役 ${Object.keys(CAMPAIGNS).length}｜阵营事件 ${faction.length}｜职业事件 ${career.length}｜普通事件 ${normal.length}`);
