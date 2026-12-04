/* 明确写死的死亡选项不能被「体魄硬朗」的鬼门关检定救回来。 */
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';

const problems = [];
function take(eventId, choiceText, overrides = {}) {
  const e = EVENTS.find(x => x.id === eventId);
  if (!e) { problems.push('缺少事件 ' + eventId); return null; }
  const s = createLife({ country: '乌萨斯', seed: 'death-' + eventId, birthYear: 1054 });
  s.year = 1102; s.month = 4; s.age = 48; s.place = '圣骏堡';
  Object.assign(s, overrides);
  s.stats.vit = 99; s.stats.arts = 99; s.stats.will = 99;
  const list = resolveChoices(e, s);
  const i = list.findIndex(c => c.t === choiceText);
  if (i < 0) { problems.push(eventId + ' 缺少选项：' + choiceText); return s; }
  s.pending = e;
  choose(s, i, list);
  return s;
}
const s = take('blade_after_empire', '走进雪原深处', { career: '内卫', stats: { vit: 99, arts: 99, will: 99 } });
if (s && s.alive) problems.push('高体魄内卫选择走进雪原后仍然活着');
const tara = take('dead_mire_execution', '报上自己的名字，不跑', { country: '维多利亚', flags: new Set(['dp_fled', 'dp_officer']) });
if (tara && tara.alive) problems.push('高体魄者选择向深池报名字后仍然活着');

if (problems.length) {
  console.log('✗ 死亡选项回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 死亡选项回归通过：必死选项不再被体魄检定救回');
