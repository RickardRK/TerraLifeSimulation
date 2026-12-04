/* 乌萨斯语义回归：年份地点、撤职后职业、移动文案。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
import { placesAt } from '../dist/data/misc.js';

const problems = [];
if (placesAt(1075).includes('泽尔格勒')) problems.push('1075 年 placesAt 仍有泽尔格勒');
if (!placesAt(1102).includes('泽尔格勒')) problems.push('1102 年 placesAt 缺少泽尔格勒');

const move = EVENTS.find(e => e.id === 'ursus_move');
if (!move) problems.push('缺少 ursus_move');
else {
  const s = createLife({ country: '乌萨斯', seed: 'move-year', birthYear: 1057 });
  s.year = 1075; s.month = 4; s.age = 18; s.place = '无名小镇'; s.career = '矿工';
  const list = resolveChoices(move, s);
  if (list.some(x => x.t.includes('泽尔格勒'))) problems.push('1075 年移动选项仍能搬到泽尔格勒');
  if (!list.some(x => x.t.includes('留在原地'))) problems.push('ursus_move 缺少留下选项');
}

const jobless = EVENTS.find(e => e.id === 'infected_jobless');
if (!jobless) problems.push('缺少 infected_jobless');
else {
  const s = createLife({ country: '乌萨斯', seed: 'jobless-fail', birthYear: 1057 });
  s.year = 1075; s.month = 9; s.age = 18; s.place = '无名小镇';
  s.career = '矿工'; s.careerTier = 0; s.infected = true;
  if (!jobless.cond(s)) problems.push('矿工感染者无法触发感染失业事件');
  const list = resolveChoices(jobless, s);
  const idx = list.findIndex(x => x.t.includes('争') || x.t.includes('说清楚'));
  if (idx < 0) problems.push('感染失业事件缺少争辩选项');
  else {
    s.rng = () => 0.99;
    s.pending = jobless;
    choose(s, idx, list);
    if (s.career === '矿工') problems.push('被撤职后职业仍然是矿工');
  }
}

if (problems.length) {
  console.log('✗ 乌萨斯语义回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 乌萨斯语义回归通过：1075 无泽尔格勒 / 撤职改职业 / 移动文案可渲染');
