/* 第四集团军矿区事件：只在早期发生；哗变不等于加入整合运动。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const e = EVENTS.find(x => x.id === 'ursus_army_fourth');
function mk(year) {
  const s = createLife({ country: '乌萨斯', seed: 'fourth-' + year, birthYear: year - 25 });
  s.year = year; s.month = 5; s.age = 25; s.place = '乡下'; s.career = '军人';
  return s;
}
if (!e) problems.push('缺少 ursus_army_fourth');
else {
  if (e.cond(mk(1097))) problems.push('第四集团军事件在 1097 仍会触发');
  const s = mk(1096);
  if (!e.cond(s)) problems.push('第四集团军事件在 1096 触发不了');
  const list = resolveChoices(e, s);
  const i = list.findIndex(c => c.t.includes('跟着矿上的人一起闹'));
  if (i < 0) problems.push('缺少哗变选项');
  else {
    s.pending = e; choose(s, i, list);
    if (s.career === '整合运动') problems.push('哗变后仍加入整合运动');
    if (s.career !== '矿工') problems.push('哗变后没有转为矿工：' + s.career);
    if (!s.has('mutiny')) problems.push('哗变没有留下 mutiny flag');
  }
}
if (problems.length) {
  console.log('✗ 第四集团军事件回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 第四集团军事件回归通过：仅 1095–1096 / 哗变转矿工不转整合');
