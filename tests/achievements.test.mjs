/* 「见过世面」必须真的离开出生地：exiled 旗标不能单独解锁。 */
import { createLife } from '../dist/engine/index.js';
import { ACHIEVEMENTS } from '../dist/data/core/achievements.js';

const problems = [];
const ev = ACHIEVEMENTS.find(a => a.id === 'anywhere');
if (!ev) problems.push('缺少 anywhere 成就');
else {
  const s = createLife({ country: '乌萨斯', place: '无名小镇', seed: 'ach-anywhere', birthYear: 1060 });
  s.age = 20; s.district = '无名小镇'; s.place = '无名小镇'; s.flags.add('exiled');
  if (ev.cond(s)) problems.push('同地但带 exiled 旗标仍解锁「见过世面」');
  s.place = '乡下';
  if (!ev.cond(s)) problems.push('真的离开出生地后没有解锁「见过世面」');
  s.country = '维多利亚';
  if (!ev.cond(s)) problems.push('跨国后没有解锁「见过世面」');
}
if (problems.length) {
  console.log('✗ 成就回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 成就回归通过：「见过世面」要求实际离开出生地');
