/* 角色过滤：选项 roles 之外的身份看不到该选项。 */
import { createLife, resolveChoices } from '../dist/engine/index.js';
import { actorOf } from '../dist/data/actors.js';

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
if (problems.length) {
  console.log('✗ 角色过滤回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 角色过滤回归通过：军人与平民选项互斥');
