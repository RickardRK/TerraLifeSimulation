/* 矿工罢工后不能再当普通矿工反复刷同类事件。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const e = EVENTS.find(x => x.id === 'ursus_mine_1101');
const up = EVENTS.find(x => x.id === 'miner_uprising');
const march = EVENTS.find(x => x.id === 'miner_march');
const s = createLife({ country: '乌萨斯', seed: 'miner-strike-path', birthYear: 1081 });
s.year = 1101; s.month = 7; s.age = 20; s.place = '远北矿区'; s.career = '矿工';
const list = resolveChoices(e, s);
const i = list.findIndex(c => c.t.includes('跟着罢工的人走'));
if (i < 0) problems.push('缺少跟着罢工选项');
else { s.pending = e; choose(s, i, list); }
if (s.career !== '起义矿工') problems.push('罢工后职业不是起义矿工：' + s.career);
if (!s.has('strike')) problems.push('罢工后没有 strike flag');
if (up && up.cond(s)) problems.push('罢工后还能重复触发 miner_uprising');
if (march && !march.cond(s)) problems.push('罢工后接不上 miner_march');
/* 早期定额罢工只是本地停工，不能消耗 1101 起义入口。 */
{
  const q = EVENTS.find(x => x.id === 'ursus_quota');
  const up2 = EVENTS.find(x => x.id === 'miner_uprising');
  const early = createLife({ country: '乌萨斯', seed: 'miner-quota-1066', birthYear: 1050 });
  early.year = 1066; early.month = 6; early.age = 16; early.place = '远北矿区'; early.career = '矿工';
  const ql = resolveChoices(q, early);
  const qi = ql.findIndex(c => c.t.includes('带头把人都叫住'));
  if (qi < 0) problems.push('缺少定额罢工选项');
  else { early.pending = q; choose(early, qi, ql); }
  if (early.career !== '矿工') problems.push('早期定额罢工不应转起义矿工：' + early.career);
  if (early.has('strike')) problems.push('早期定额罢工不应消耗 strike 入口');
  early.year = 1101; early.month = 1; early.age = 51;
  if (!up2.cond(early)) problems.push('1066 定额罢工后 1101 起义入口消失');
}
/* 15 岁矿工在 1101.7 跟罢工后，必须能接上 miner_march（旧版 age>=16 会断线）。 */
{
  const mine1101 = EVENTS.find(x => x.id === 'ursus_mine_1101');
  const march2 = EVENTS.find(x => x.id === 'miner_march');
  const young = createLife({ country: '乌萨斯', seed: 'miner-young-1101', birthYear: 1086 });
  young.year = 1101; young.month = 7; young.age = 15; young.place = '远北矿区'; young.career = '矿工';
  const ml = resolveChoices(mine1101, young);
  const mi = ml.findIndex(c => c.t.includes('跟着罢工的人走'));
  const tooYoung = createLife({ country: '乌萨斯', seed: 'miner-young-14', birthYear: 1087 });
  tooYoung.year = 1101; tooYoung.month = 7; tooYoung.age = 14; tooYoung.place = '远北矿区'; tooYoung.career = '矿工';
  const yl = resolveChoices(mine1101, tooYoung);
  const yi = yl.findIndex(c => c.t.includes('跟着罢工的人走'));
  if (yi < 0) problems.push('14 岁看不到跟罢工选项');
  else { tooYoung.pending = mine1101; choose(tooYoung, yi, yl); }
  if (tooYoung.career !== '矿工') problems.push('14 岁被拦下后职业不应变：' + tooYoung.career);
  if (tooYoung.has('strike')) problems.push('14 岁被拦下后不应有 strike');
  if (mi < 0) problems.push('缺少 15 岁可选罢工入口');
  else { young.pending = mine1101; choose(young, mi, ml); }
  if (young.career !== '起义矿工') problems.push('15 岁罢工后没转起义矿工');
  if (!young.has('strike')) problems.push('15 岁罢工后没有 strike');
  if (!march2.cond(young)) problems.push('15 岁罢工后接不上 miner_march');
}
if (problems.length) { console.log('✗ 矿工罢工状态回归：'); for(const p of problems) console.log('  · '+p); process.exit(1); }
console.log('✓ 矿工罢工状态回归通过：罢工转起义矿工 / 不重复普通罢工 / 接上 march');
