/* 已经是军人时，不应再看到「去当兵」选项。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
for (const country of ['乌萨斯', '维多利亚']) {
  for (const e of EVENTS) {
    const s = createLife({ country, seed: 'career-opt-' + country + e.id, birthYear: 1073 });
    s.year = 1098; s.month = 5; s.age = 25; s.career = '军人'; s.place = country === '乌萨斯' ? '圣骏堡' : '伦蒂尼姆';
    if (!e.cond(s)) continue;
    const list = resolveChoices(e, s);
    if (list.some(c => c.t === '去当兵')) problems.push(country + ' ' + e.id + ' 仍显示「去当兵」');
  }
}
if (problems.length) {
  console.log('✗ 已是军人仍出现「去当兵」：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
/* 谢拉格童工选项：按钮写「去蔓珠院当杂役」，落点就必须是蔓珠院，不能随机到谷地/图里卡姆。 */
{
  const s = createLife({ country: '谢拉格', seed: 'kj-teen-monk-place', birthYear: 1077 });
  s.year = 1090; s.month = 6; s.age = 13; s.place = '谷地'; s.district = '谷地'; s.career = ''; s.settlement = 'town';
  s.stats.will = 60;
  const ev = EVENTS.find(e => e.id === 'teen_work');
  const list = ev ? resolveChoices(ev, s) : [];
  const idx = list.findIndex(c => c.t.includes('蔓珠院'));
  if (idx < 0) problems.push('谢拉格 teen_work 缺少「去蔓珠院」选项');
  else {
    s.pending = ev;
    choose(s, idx, list);
    if (s.career !== '修士') problems.push('去蔓珠院做杂役后职业不是修士：' + s.career);
    if (s.place !== '蔓珠院') problems.push('去蔓珠院做杂役后地点不是蔓珠院：' + s.place);
  }
}
if (problems.length) {
  console.log('✗ 谢拉格童工落点回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 军人/当兵选项回归通过：现役军人不会重复「去当兵」');
console.log('✓ 谢拉格童工落点通过：修士选项落在蔓珠院');
