/* 整合运动乌卡农庄 1099–1101。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';
const problems = [];
const arrival = EVENTS.find(e => e.id === 'reunion_uka_arrival');
const winter = EVENTS.find(e => e.id === 'reunion_farm_winter');
const late = EVENTS.find(e => e.id === 'reunion_farm_1101');
if (!arrival || !winter || !late) problems.push('缺少农庄事件');
else {
  const s = createLife({ country: '乌萨斯', seed: 'farm-1099', birthYear: 1078 });
  s.career = '整合运动'; s.year = 1099; s.month = 2; s.age = 21; s.place = '乌卡边境'; s.flag('uk_farm');
  if (!arrival.cond(s)) problems.push('1099 农庄到达不可触发');
  s.year = 1100;
  if (!winter.cond(s)) problems.push('1100 农庄冬天不可触发');
  s.year = 1101; s.month = 9;
  if (!late.cond(s)) problems.push('1101 农庄压力不可触发');
  s.place = '圣骏堡';
  if (arrival.cond(s) || winter.cond(s) || late.cond(s)) problems.push('离庄后仍触发农庄事件');
}
if (problems.length) { console.log('✗ 整合运动农庄'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 整合运动农庄 1099–1101 通过');
