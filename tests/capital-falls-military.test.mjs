/* 圣骏堡陷落：军人不应拿到平民逃跑选项，必须有军队视角。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices } from '../dist/engine/index.js';

const problems = [];
const e = EVENTS.find(x => x.id === 'ursus_capital_falls');
const s = createLife({ country: '乌萨斯', seed: 'capital-falls-military', birthYear: 1078 });
s.year = 1102; s.month = 2; s.age = 24; s.place = '圣骏堡'; s.career = '军人'; s.army = '第七集团军';
if (!e) problems.push('缺少 ursus_capital_falls');
else if (!e.cond(s)) problems.push('军人状态条件不成立');
else {
  const list = resolveChoices(e, s);
  const text = list.map(c => c.t);
  if (text.includes('守着家，哪也不去')) problems.push('军人仍能看到平民选项「守着家」');
  if (!text.some(x => x.includes('回营'))) problems.push('军人没有「回营」选项');
  if (!text.some(x => x.includes('调兵'))) problems.push('军人没有军队观察选项');
}
if (problems.length) {
  console.log('✗ 圣骏堡陷落军人视角回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 圣骏堡陷落军人视角回归通过：平民选项隐藏 / 军人有回营与调兵选项');
