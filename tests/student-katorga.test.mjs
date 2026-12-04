/* 学生舞会：不管站前面还是发牌子，都应该接上卡托加学生线。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const e = EVENTS.find(x => x.id === 'student_dance');
const s = createLife({ country: '乌萨斯', seed: 'student-dance-path', birthYear: 1081 });
s.year = 1101; s.month = 12; s.age = 20; s.place = '圣骏堡'; s.career = '学生'; s.careerCountry = '乌萨斯';
if (!e) problems.push('缺少 student_dance');
else {
  const list = resolveChoices(e, s);
  const idx = list.findIndex(c => c.t.includes('发牌子'));
  if (idx < 0) problems.push('缺少发牌子选项');
  else { s.pending = e; choose(s, idx, list); if (!s.campaign || s.campaign.id !== 'katorga') problems.push('发牌子后没有进入卡托加战役'); }
}
if (problems.length) {
  console.log('✗ 学生卡托加线回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 学生卡托加线回归通过：发牌子也进入卡托加战役');
