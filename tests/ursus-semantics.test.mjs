/* 乌萨斯语义回归：年份地点、撤职后职业、移动文案。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
import { placesAt } from '../dist/data/world/misc.js';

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

const review = EVENTS.find(e => e.id === 'infected_job_review_ursus');
if (!review) problems.push('缺少 infected_job_review_ursus');
else {
  const s = createLife({ country: '乌萨斯', seed: 'jobless-review', birthYear: 1071 });
  s.year = 1101; s.month = 9; s.age = 30; s.place = '圣骏堡';
  s.career = '文官'; s.careerTier = 1; s.infected = true; s.stats.fame = 6;
  if (!review.cond(s)) problems.push('乌萨斯感染者文官无法触发就业审查');
  const list = resolveChoices(review, s);
  if (!list.some(x => x.t.includes('配合审查'))) problems.push('感染者审查缺少配合选项');
  const s2 = createLife({ country: '乌萨斯', seed: 'jobless-review-2', birthYear: 1071 });
  s2.year = 1102; s2.month = 9; s2.age = 31; s2.place = '圣骏堡';
  s2.career = '文官'; s2.careerTier = 1; s2.infected = true; s2.stats.fame = 6;
  if (review.cond(s2)) problems.push('新乌萨斯 1102 后仍触发感染者就业审查');
}

if (problems.length) {
  console.log('✗ 乌萨斯语义回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 乌萨斯语义回归通过：1075 无泽尔格勒 / 撤职改职业 / 移动文案可渲染');
