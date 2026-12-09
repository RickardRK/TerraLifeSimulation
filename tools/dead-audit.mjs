/* 死事件审计：找出从没触发过的事件，并推断「为什么死」。
   用法：node tools/dead-audit.mjs [局数] */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { createLife, tick, choose, resolveChoices } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { CAREERS } from '../dist/data/career/careers.js';
import { LOCAL_CAREERS } from '../dist/data/career/careerTables.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
import { URSUS_DISTRICTS } from '../dist/data/world/misc.js';

const RUNS = Number(process.argv[2] || 1200);
const COUNTRIES_LIST = Object.keys(COUNTRIES);

/* 1) 跑一批局，记录触发过的事件 */
const fired = new Set();
for (let i = 0; i < RUNS; i++) {
  const country = COUNTRIES_LIST[i % COUNTRIES_LIST.length];
  const s = createLife({ country, seed: 'dead' + i });
  let g = 0;
  while (s.alive && g++ < 4000) {
    const r = tick(s);
    if (r.kind === 'event') {
      fired.add(r.ev.id);
      const ch = resolveChoices(r.ev, s);
      if (ch.length) choose(s, Math.floor(s.rng() * ch.length), ch);
      else s.pending = null;
    } else if (!s.alive) break;
  }
}

/* 2) 全库收集：哪些 flag 被设置过（事件选项 + 战役 onEnd/阶段选项） */
const setFlags = new Set();
const addFlags = (src) => {
  for (const m of String(src).matchAll(/\.flag\(\s*'([^']+)'\s*\)/g)) setFlags.add(m[1]);
  for (const m of String(src).matchAll(/\.flags\.add\(\s*'([^']+)'\s*\)/g)) setFlags.add(m[1]);
};
for (const e of EVENTS) {
  if (typeof e.choices === 'function') addFlags(e.choices.toString());
  else for (const c of (e.choices || [])) if (c.r) addFlags(c.r.toString());
}
for (const def of Object.values(CAMPAIGNS)) {
  if (typeof def.onEnd === 'function') addFlags(def.onEnd.toString());
  for (const stage of (def.stages || [])) {
    for (const c of (stage.choices || [])) if (c.r) addFlags(c.r.toString());
    for (const arr of Object.values(stage.choicesBy || {})) for (const c of arr) if (c.r) addFlags(c.r.toString());
  }
}

/* 3) 逐条诊断 */
const BIRTH_MIN = 1042, BIRTH_MAX = 1080, LAST_YEAR = 1103, MAX_AGE = 70;
const all = EVENTS.filter(e => typeof e.choices !== 'function');
const dead = all.filter(e => !fired.has(e.id));

const diagnose = (e) => {
  const cond = e.cond.toString();
  const reasons = [];
  const careers = Object.keys(CAREERS).filter(k => cond.includes("'" + k + "'"));
  const countries = Object.keys(COUNTRIES).filter(k => cond.includes("'" + k + "'"));
  const flags = [...cond.matchAll(/has\('([^']+)'\)/g)].map(m => m[1]);
  const geY = /s\.year\s*>=\s*(\d{4})/.exec(cond);
  const leY = /s\.year\s*<=\s*(\d{4})/.exec(cond);
  const eqY = /s\.year\s*===\s*(\d{4})/.exec(cond);
  const from = geY ? +geY[1] : (eqY ? +eqY[1] : null);
  const to = leY ? +leY[1] : (eqY ? +eqY[1] : null);
  const ageG = /s\.age\s*>=\s*(\d+)/.exec(cond);
  const ageL = /s\.age\s*<=\s*(\d+)/.exec(cond);
  const minAge = ageG ? +ageG[1] : null;
  const maxAge = ageL ? +ageL[1] : null;

  /* 职业 */
  for (const c of careers) {
    for (const country of countries) {
      const local = (LOCAL_CAREERS[country] || []).map(x => x.id);
      const pool = local.length ? local : ((COUNTRIES[country] || {}).careers || []);
      if (!pool.length) continue;
      if (!pool.includes(c)) reasons.push(`职业「${c}」不在${country}的职业池`);
    }
  }
  /* 地点 */
  for (const d of URSUS_DISTRICTS) {
    if (!cond.includes("'" + d + "'")) continue;
    if (d === '新城' && from !== null && from < 1097) reasons.push('要求新城，但时间窗在 1097 年之前');
    if (d === '切尔诺伯格' && to !== null && to > 1096) reasons.push('要求切尔诺伯格，但时间窗在 1096 年之后');
  }
  /* 年份 */
  if (from !== null && to !== null && from > to) reasons.push(`年份窗写反：${from}–${to}`);
  if (to !== null && to < BIRTH_MIN) reasons.push(`年份窗到 ${to}，早于最早出生年 ${BIRTH_MIN}`);
  if (from !== null && from > LAST_YEAR) reasons.push(`年份窗从 ${from}，晚于游戏终点 ${LAST_YEAR}`);
  /* 年龄 */
  if (minAge !== null && minAge > MAX_AGE) reasons.push(`要求 ${minAge} 岁以上，但游戏里活不到`);
  if (minAge !== null && minAge > 55) reasons.push(`要求 ${minAge} 岁以上，实际很少能达到`);
  /* flag */
  for (const f of flags) if (!setFlags.has(f)) reasons.push(`flag「${f}」从来不会被设置`);
  /* 其它 */
  if (e.month !== undefined) reasons.push(`锁定 ${e.month} 月，窗口太窄`);
  return { reasons, from, to, minAge, maxAge, careers, flags };
};

const rows = dead.map(e => ({ e, ...diagnose(e) }));

const lines = ['# 死事件审计', '', `跑 ${RUNS} 局｜事件 ${all.length} 条｜从未触发 ${dead.length} 条`, '',
  '| 事件 | 年份窗 | 推断原因 |', '|---|---|---|'];
for (const r of rows) {
  const win = r.from !== null || r.to !== null ? `${r.from ?? '?'}–${r.to ?? '?'}` : '—';
  lines.push(`| \`${r.e.id}\` | ${win} | ${r.reasons.join('；') || '未自动判明，需人工看'} |`);
}
lines.push('', '## 条件原文', '');
for (const r of rows) lines.push(`- \`${r.e.id}\`：${r.e.cond.toString().replace(/\s+/g, ' ').slice(0, 140)}`);

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'dead-report.md');
writeFileSync(out, lines.join('\n'), 'utf8');
console.log(`从未触发 ${dead.length} 条，报告写到 ${out}`);
for (const r of rows) console.log(r.e.id.padEnd(24), '|', (r.reasons[0] || '需人工').slice(0, 46));
