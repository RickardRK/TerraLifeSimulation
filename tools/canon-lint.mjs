/* 教义检查：把「时间线 / 地点 / 组织 / 制度」四类设定硬编码成规则，
   扫全库事件与日常句，输出一份可读报告。用法：node tools/canon-lint.mjs */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { EVENTS } from '../dist/data/events/index.js';
import { TIMELINE } from '../dist/data/core/timeline.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
import { ARMIES } from '../dist/data/core/armies.js';
import {
  DAILY_YOUNG, DAILY_ADULT, DAILY_OLD, DAILY_WORLD,
  DISTRICTS_DAILY, SEASON_DAILY
} from '../dist/data/world/misc.js';

const issues = [];
const add = (level, id, msg, sample) => issues.push({ level, id, msg, sample });

/* ───────── 1. 时间锚点 ───────── */
const ANCHORS = [
  { word: '大叛乱', from: 1073, to: 1080 },
  { word: '血峰', from: 1072, to: 1092 },
  { word: '石棺', from: 1070, to: 1085 },
  { word: '万国会议', from: 1099, to: 1099 },
  { word: '特蕾西娅', from: 1094, to: 1096 },
  { word: '巴别塔', from: 1086, to: 1094 },
  { word: '罗德岛', from: 1094, to: 1200 },
  { word: '莱茵生命', from: 1090, to: 1200 },
  { word: '喀兰贸易', from: 1090, to: 1200 },
  { word: '整合运动', from: 1093, to: 1200 },
  { word: '新整合', from: 1098, to: 1200 },
  { word: '扎莫列斯', from: 1102, to: 1103 },
  { word: '泽尔格勒出了事', from: 1102, to: 1103 },
  { word: '伦蒂尼姆', from: 1094, to: 1099 }
];

function windowOf(cond) {
  const ge = /s\.year\s*>=\s*(\d{4})/.exec(cond);
  const le = /s\.year\s*<=\s*(\d{4})/.exec(cond);
  const eq = /s\.year\s*===\s*(\d{4})/.exec(cond);
  return { from: ge ? +ge[1] : (eq ? +eq[1] : null), to: le ? +le[1] : (eq ? +eq[1] : null) };
}

for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const body = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  const cond = e.cond.toString();
  const { from, to } = windowOf(cond);
  for (const a of ANCHORS) {
    if (!body.includes(a.word)) continue;
    if (e.must !== undefined) {
      if (e.must < a.from || e.must > a.to) add('时间', e.id, `must ${e.must} 与「${a.word}」(${a.from}-${a.to}) 不符`);
      continue;
    }
    if (from === null && to === null) { add('时间', e.id, `提到「${a.word}」但没有年份窗口`); continue; }
    if (to !== null && to < a.from) add('时间', e.id, `窗口到 ${to}，但「${a.word}」最早 ${a.from}`);
    if (from !== null && from > a.to) add('时间', e.id, `窗口从 ${from}，但「${a.word}」最晚 ${a.to}`);
  }
  /* 地点随时间出现/消失 */
  if (body.includes('新城') && from !== null && from < 1097) add('时间', e.id, `提到新城，窗口却从 ${from}（1097 年才建）`);
  if (body.includes('切尔诺伯格') && to !== null && to > 1096 && !/aftermath|1096/.test(e.id)) {
    add('时间', e.id, `提到切尔诺伯格，窗口到 ${to}（1096 年城毁）`);
  }
}

/* ───────── 2. 时代词出现在没有年份的池子里 ───────── */
const ERA = /纠察|帝国|皇帝|沙皇|集团军|游击队/;
const pools = [
  ['通用少年', DAILY_YOUNG], ['通用成年', DAILY_ADULT], ['通用老年', DAILY_OLD], ['通用世界', DAILY_WORLD],
  ...Object.entries(DISTRICTS_DAILY).map(([k, v]) => ['地区·' + k, v]),
  ...Object.entries(COUNTRIES).map(([k, c]) => ['国别·' + k, c.daily])
];
for (const [name, arr] of pools) {
  for (const line of arr || []) {
    if (ERA.test(line)) add('时代词', name, `日常句含时代词：「${line.slice(0, 24)}」`);
  }
}

/* ───────── 3. 季节词出现在没有季节的池子里 ───────── */
const SUMMER_ONLY = /晒裂|日头晒|酷热/;
const SNOW = /雪|冰/;
for (const [name, arr] of pools) {
  for (const line of arr || []) {
    if (SUMMER_ONLY.test(line)) add('季节', name, `日常句含夏季词：「${line.slice(0, 24)}」`);
    if (name.startsWith('国别·')) {
      const country = name.slice(3);
      const climate = (COUNTRIES[country] || {}).climate;
      if (['hot', 'warm'].includes(climate) && SNOW.test(line)) add('季节', name, `热带/暖带国家出现雪：「${line.slice(0, 24)}」`);
    }
  }
}

/* ───────── 4. 制度逻辑：需要人工看一眼的组合 ───────── */
const MANUAL = [
  { re: /感染者(不许|不得|禁止)/, why: '检查这个国家是不是「用感染者做耗材」的方向' },
  { re: /感染者(优先|可以下井|都能下井)/, why: '检查是否与上一类相反' },
  { re: /铳/, why: '确认这个国家允许铳械（拉特兰/维多利亚/哥伦比亚等）' },
  { re: /皇帝/, why: '确认这个国家是帝制' }
];
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const body = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  for (const m of MANUAL) {
    if (m.re.test(body)) add('待人工', e.id, m.why, body.slice(0, 30));
  }
}

/* ───────── 5. 世界线自洽 ───────── */
let last = 0;
for (const tl of TIMELINE) {
  if (tl.y < last) add('世界线', 'timeline', `年份倒退：${tl.y} 在 ${last} 之后`);
  last = Math.max(last, tl.y);
  if (tl.y < 1050 || tl.y > 1110) add('世界线', 'timeline', `年份异常 ${tl.y}`);
  if (tl.c && !tl.alt) add('世界线', 'timeline', `${tl.y} 有本地版却无外地版`);
  if (!tl.t || !tl.t.trim()) add('世界线', 'timeline', `${tl.y} 空条目`);
}

/* ───────── 6. 集团军存续 ───────── */
for (const a of ARMIES) {
  if (!a.until) continue;
  for (const e of EVENTS) {
    if (typeof e.choices === 'function') continue;
    const cond = e.cond.toString();
    if (!cond.includes(a.id)) continue;
    if (!/s\.year\s*<=\s*(\d{4})/.test(cond)) add('编制', e.id, `引用 ${a.id}（${a.until} 年裁撤）但没有年份上限`);
  }
}

/* ───────── 输出 ───────── */
const byLevel = {};
for (const i of issues) byLevel[i.level] = (byLevel[i.level] || 0) + 1;
const order = ['时间', '时代词', '季节', '世界线', '编制', '待人工'];
const lines = ['# 设定检查报告', '', `事件 ${EVENTS.length} 条｜世界线 ${TIMELINE.length} 条｜问题 ${issues.length} 条`, ''];
lines.push('| 类别 | 条数 |', '|---|---|');
for (const k of order) if (byLevel[k]) lines.push(`| ${k} | ${byLevel[k]} |`);
lines.push('');
for (const k of order) {
  const list = issues.filter(i => i.level === k);
  if (!list.length) continue;
  lines.push(`## ${k}`, '');
  for (const i of list) {
    lines.push(`- \`${i.id}\` ${i.msg}${i.sample ? `　← ${i.sample}` : ''}`);
  }
  lines.push('');
}
const outPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'canon-report.md');
writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log('报告写到', outPath);
console.log('问题', issues.length, JSON.stringify(byLevel));
for (const k of order) {
  const list = issues.filter(i => i.level === k).slice(0, 6);
  for (const i of list) console.log(`[${k}] ${i.id} ${i.msg}`);
}
