/* 自动播报事件：不应弹选项，效果直接结算。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';

const problems = [];
const E = id => EVENTS.find(e => e.id === id);
function state() {
  const s = createLife({ country: '乌萨斯', seed: 'auto-test', birthYear: 1060 });
  s.age = 25; s.year = 1085; s.place = '圣骏堡'; s.career = '工人'; s.estate = '平民';
  s.stats.wealth = 5; s.stats.vit = 30; s.stats.will = 30; s.stats.know = 50;
  return s;
}
for (const [id, key, sign] of [
  ['bad_work_accident','vit',-1], ['bad_rent','wealth',-1], ['bad_debt','wealth',-1], ['bad_theft','wealth',-1],
  ['good_inheritance','wealth',1], ['good_contract','wealth',1], ['good_harvest','wealth',1], ['good_mentor','know',1]
]) {
  const e = E(id);
  if (!e) { problems.push('缺少 ' + id); continue; }
  if (typeof e.auto !== 'function') { problems.push(id + ' 没有 auto'); continue; }
  if (Array.isArray(e.choices) && e.choices.length) problems.push(id + ' 仍有选项');
  const s = state();
  const before = s.stats[key];
  e.auto(s);
  if (sign < 0 && !(s.stats[key] < before)) problems.push(id + ' 没有扣减 ' + key);
  if (sign > 0 && !(s.stats[key] > before)) problems.push(id + ' 没有增加 ' + key);
}
if (problems.length) {
  console.log('✗ 自动事件回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 自动事件回归通过：8 个播报事件无选项、直接大加/大减');
