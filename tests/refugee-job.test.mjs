/* 流民转业：候选必须过本地表门禁。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const e = EVENTS.find(x => x.id === 'refugee_job_search');
const problems = [];
if (!e) problems.push('缺少 refugee_job_search');
else {
  const s = createLife({ country: '乌萨斯', seed: 'refugee-job', birthYear: 1074 });
  s.career = '流民'; s.year = 1100; s.age = 26; s.place = '圣骏堡'; s.settlement = 'town';
  s.stats = { ...s.stats, know: 60, vit: 60, will: 60, fame: 10, wealth: 10 };
  const list = resolveChoices(e, s);
  const labels = list.map(c => c.t);
  if (!labels.some(t => t.includes('去当'))) problems.push('没有给出任何职业入口');
  if (labels.some(t => t.includes('学生')) ) problems.push('学生 rare 仍被流民转业选中');
  if (labels.some(t => t.includes('商人')) ) problems.push('贵族限定商人被平民流民选中');
  s.pending = e;
  const idx = list.findIndex(c => c.t.startsWith('去当'));
  const r = choose(s, idx, list);
  if (s.career === '流民') problems.push('选择后职业没有变化');
  if (!s.has('refugee_job_' + s.year)) problems.push('没有记录本年度已找过');
  if (!r || !r.text) problems.push('结果文本缺失');
}
if (problems.length) { console.log('✗ 流民转业'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 流民转业通过：候选过门禁，不选 rare/贵族限定');
