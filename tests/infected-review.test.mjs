/* 感染者就业审查：国家严苛度 / 体面职业 / 冷却 / 变革后停刷。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';

const problems = [];
const u = EVENTS.find(e => e.id === 'infected_job_review_ursus');
const v = EVENTS.find(e => e.id === 'infected_job_review_victoria');
if (!u || !v) problems.push('缺少感染者审查事件');

function st(country, career, year, tier, fame) {
  const s = createLife({ country, seed: 'infected-review-' + country + career + year, birthYear: year - 30 });
  s.infected = true; s.career = career; s.careerTier = tier; s.year = year; s.age = 30;
  s.place = country === '乌萨斯' ? '圣骏堡' : '伦蒂尼姆';
  s.stats.fame = fame;
  return s;
}
const uOK = st('乌萨斯', '文官', 1101, 1, 6);
if (!u.cond(uOK)) problems.push('U 文官 1101 未触发');
if (u.cond(st('乌萨斯', '文官', 1102, 1, 6))) problems.push('U 变革后 1102 仍触发');
if (u.cond(st('乌萨斯', '工人', 1101, 1, 6))) problems.push('U 工人也触发体面职业审查');
const uCool = st('乌萨斯', '文官', 1101, 1, 6); uCool.lastInfectedJobYear = 1100;
if (u.cond(uCool)) problems.push('U 冷却 1 年仍触发');
const uReady = st('乌萨斯', '文官', 1101, 1, 6); uReady.lastInfectedJobYear = 1097;
if (!u.cond(uReady)) problems.push('U 冷却 4 年后未触发');
const vOK = st('维多利亚', '文官', 1098, 2, 10);
if (!v.cond(vOK)) problems.push('V 文官 1098 未触发');
if (v.cond(st('维多利亚', '文官', 1099, 2, 10))) problems.push('V 共和国后 1099 仍触发');
if (u.w <= v.w) problems.push('U 权重没有高于 V');
if (problems.length) { console.log('✗ 感染者就业审查'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 感染者就业审查通过：U严苛/V中等/变革后停刷/冷却/体面职业');
