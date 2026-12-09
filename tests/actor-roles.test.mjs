/* 角色过滤：选项 roles 之外的身份看不到该选项。 */
import { createLife, resolveChoices } from '../dist/engine/index.js';
import { actorOf } from '../dist/data/core/actors.js';
import { EVENTS } from '../dist/data/events/index.js';

const problems = [];
const soldier = createLife({ country: '乌萨斯', seed: 'actor-soldier', birthYear: 1075 });
soldier.career = '军人'; soldier.year = 1102; soldier.month = 2; soldier.age = 27;
const civilian = createLife({ country: '乌萨斯', seed: 'actor-civilian', birthYear: 1075 });
civilian.year = 1102; civilian.month = 2; civilian.age = 27;
if (!actorOf(soldier).has('soldier')) problems.push('军人 actorOf 缺少 soldier');
if (!actorOf(civilian).has('civilian')) problems.push('平民 actorOf 缺少 civilian');
const ev = {
  id: 'actor-dummy', w: 1, once: true,
  cond: () => true,
  text: () => '',
  choices: [
    { t: '军人选项', roles: ['soldier'], r: () => '' },
    { t: '平民选项', roles: ['civilian'], r: () => '' }
  ]
};
const soldierList = resolveChoices(ev, soldier).map(c => c.t);
const civilianList = resolveChoices(ev, civilian).map(c => c.t);
if (soldierList.includes('平民选项')) problems.push('军人看到了平民选项');
if (civilianList.includes('军人选项')) problems.push('平民看到了军人选项');
if (!soldierList.includes('军人选项')) problems.push('军人看不到自己的选项');
if (!civilianList.includes('平民选项')) problems.push('平民看不到自己的选项');
const inspector = EVENTS.find(e => e.id === 'ursus_inspector');
if (!inspector) problems.push('缺少 ursus_inspector');
else {
  const make = (career) => {
    const s = createLife({ country: '乌萨斯', seed: 'inspector-' + career, birthYear: 1083 });
    s.year = 1098; s.month = 2; s.age = 15; s.place = '新城'; s.career = career;
    return s;
  };
  const sol = make('军人');
  const civ = make('矿工');
  const nobleSol = make('军人'); nobleSol.estate = '贵族';
  const solChoices = resolveChoices(inspector, sol).map(c => c.t);
  if (resolveChoices(inspector, nobleSol).some(c => c.t === '把隔壁的人藏进地窖')) problems.push('贵族军人仍看到平民选项');
  const civChoices = resolveChoices(inspector, civ).map(c => c.t);
  if (solChoices.includes('把隔壁的人藏进地窖')) problems.push('军人仍看到藏人的平民选项');
  if (civChoices.includes('回营报告，让军需官去处理')) problems.push('平民看到军人选项');
  if (!solChoices.some(x => x.includes('回营'))) problems.push('军人没有军队视角选项');
  if (String(inspector.text(sol)).includes('整条街的窗户')) problems.push('军人仍使用平民视角正文');
}

if (problems.length) {
  console.log('✗ 角色过滤回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 角色过滤回归通过：军人与平民选项互斥');
