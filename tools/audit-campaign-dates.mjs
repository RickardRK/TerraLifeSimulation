// 战役日期审计：检查事件里的 startCampaign 与 CampaignDef 的年份/月份是否对得上。
// 用法：node tools/audit-campaign-dates.mjs
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';

const errors = [];
const warns = [];
const refs = [];
for (const e of EVENTS) {
  if (!e || typeof e.choices === 'function' || !Array.isArray(e.choices)) continue;
  const src = e.choices.map(c => [c.t, c.when, c.r].filter(Boolean).map(v => v.toString()).join(' ')).join('\n');
  const ids = [...src.matchAll(/startCampaign\('([a-z_0-9]+)'\)/g)].map(m => m[1]);
  if (!ids.length) continue;
  const cond = typeof e.cond === 'function' ? e.cond.toString() : String(e.cond || '');
  const condYears = [...cond.matchAll(/year\s*===\s*(\d{4})/g)].map(m => +m[1]);
  const monthEq = [...cond.matchAll(/month\s*===\s*(\d+)/g)].map(m => +m[1]);
  const monthGe = [...cond.matchAll(/month\s*>=\s*(\d+)/g)].map(m => +m[1]);
  const monthLe = [...cond.matchAll(/month\s*<=\s*(\d+)/g)].map(m => +m[1]);
  for (const id of new Set(ids)) {
    const c = CAMPAIGNS[id];
    if (!c) { errors.push('事件 ' + e.id + ' 启动了不存在的战役 ' + id); continue; }
    refs.push({ event: e.id, campaign: id, eventMonth: e.month, condYears, c });
    if (e.month && c.month && e.month !== c.month) {
      if (c.month < e.month) errors.push('日期回拨｜' + e.id + '（月 ' + e.month + '）启动 ' + id + '（' + c.year + '.' + c.month + '）');
      else warns.push('日期前跳｜' + e.id + '（月 ' + e.month + '）启动 ' + id + '（' + c.year + '.' + c.month + '）');
    }
    if (condYears.length && !condYears.includes(c.year)) {
      warns.push('年份不一致｜' + e.id + '（条件 ' + condYears.join('/') + '）启动 ' + id + '（' + c.year + '.' + c.month + '）');
    }
    if (monthEq.length && !monthEq.includes(c.month)) {
      if (monthEq.some(m => m > c.month)) errors.push('月份回拨｜' + e.id + '（月 ' + monthEq.join('/') + '）启动 ' + id + '（' + c.year + '.' + c.month + '）');
      else warns.push('月份前跳｜' + e.id + '（月 ' + monthEq.join('/') + '）启动 ' + id + '（' + c.year + '.' + c.month + '）');
    }
    const lo = monthGe.length ? Math.max(...monthGe) : null;
    const hi = monthLe.length ? Math.min(...monthLe) : null;
    if (lo !== null && c.month < lo) {
      errors.push('窗口回拨｜' + e.id + '（窗口 >= ' + lo + '）启动 ' + id + '（' + c.year + '.' + c.month + '）');
    } else if (hi !== null && c.month > hi) {
      warns.push('窗口前跳｜' + e.id + '（窗口 <= ' + hi + '）启动 ' + id + '（' + c.year + '.' + c.month + '）');
    } else if ((hi !== null && c.month < hi) || (lo !== null && c.month > lo)) {
      warns.push('窗口内会调月｜' + e.id + '（窗口 ' + [lo ?? '', hi ?? ''].join('-') + '）启动 ' + id + '（' + c.year + '.' + c.month + '）');
    }
  }
}
// 同月多战役只做提示，不算错：可能是互斥视角（如小丘郡三线）
const byMonth = {};
for (const c of Object.values(CAMPAIGNS)) byMonth[c.year + '.' + c.month] = [...(byMonth[c.year + '.' + c.month] || []), c.id];
const shared = Object.entries(byMonth).filter(([k, v]) => v.length > 1);
console.log('战役日期审计：检查 ' + refs.length + ' 条 startCampaign 接线｜错误 ' + errors.length + '｜提醒 ' + warns.length);
for (const x of errors) console.log('  ✗ ' + x);
for (const x of warns) console.log('  · ' + x);
if (shared.length) console.log('  · 同月多战役（可能是互斥视角）：' + shared.map(([k, v]) => k + ' = ' + v.join('/')).join('；'));
if (errors.length) process.exitCode = 1; else console.log('✓ 事件与战役日期没有硬冲突');
