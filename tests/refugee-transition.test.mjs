/* 降为流民时给出一次转业提示。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices } from '../dist/engine/index.js';

const e = EVENTS.find(x => x.id === 'refugee_job_search');
const problems = [];
const s = createLife({ country: '乌萨斯', seed: 'refugee-hint', birthYear: 1074 });
s.career = '工人'; s.year = 1100; s.age = 26; s.place = '圣骏堡';
s.setCareer('流民', 0);
if (!s.has('refugee_transition')) problems.push('降为流民没有设置提示标记');
if (!e) problems.push('缺少 refugee_job_search');
else {
  const text = e.text(s);
  if (!text.includes('刚失去')) problems.push('转业事件没有使用降级提示文本');
  const list = resolveChoices(e, s);
  if (!list.length) problems.push('转业事件没有选项');
}
if (problems.length) { console.log('✗ 流民转业提示'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 降为流民提示通过');
