/* 13–15 在读/家学状态与 teen_work 年龄门禁。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const school = EVENTS.find(e => e.id === 'school');
const teen = EVENTS.find(e => e.id === 'teen_work');
const schoolDay = EVENTS.find(e => e.id === 'school_teen_day');
const nobleHome = EVENTS.find(e => e.id === 'noble_teen_home');
if (!school || !teen || !schoolDay || !nobleHome) problems.push('缺少教育事件');
else {
  const s = createLife({ country: '乌萨斯', seed: 'edu-school', birthYear: 1090 });
  s.age = 10; s.year = 1100; s.place = '圣骏堡'; s.estate = '平民';
  s.pending = school;
  const list = resolveChoices(school, s);
  choose(s, 0, list);
  if (!s.has('school_enrolled')) problems.push('去旁听没有设置 school_enrolled');
  const enrolled = createLife({ country: '乌萨斯', seed: 'edu-enrolled', birthYear: 1086 });
  enrolled.age = 14; enrolled.year = 1100; enrolled.place = '圣骏堡'; enrolled.flag('school_enrolled');
  if (teen.cond(enrolled)) problems.push('在读 14 岁仍能触发 teen_work');
  if (!schoolDay.cond(enrolled)) problems.push('在读 14 岁不能触发校园事件');
  enrolled.age = 16;
  if (!teen.cond(enrolled)) problems.push('在读 16 岁不能触发择业');
  const noble = createLife({ country: '乌萨斯', seed: 'edu-noble', birthYear: 1086 });
  noble.age = 14; noble.year = 1100; noble.place = '圣骏堡'; noble.estate = '贵族'; noble.flag('home_tutored');
  if (teen.cond(noble)) problems.push('家学 14 岁仍能触发 teen_work');
  if (!nobleHome.cond(noble)) problems.push('家学 14 岁不能触发家学事件');
  noble.age = 16;
  if (!teen.cond(noble)) problems.push('家学 16 岁不能触发择业');
  const plain = createLife({ country: '乌萨斯', seed: 'edu-plain', birthYear: 1086 });
  plain.age = 14; plain.year = 1100; plain.place = '圣骏堡'; plain.estate = '平民';
  if (!teen.cond(plain)) problems.push('未在读 14 岁不能打工');
  const k = createLife({ country: '谢拉格', seed: 'edu-kjerag', birthYear: 1086 });
  k.age = 10; k.year = 1100; k.place = '图里卡姆';
  if (school.cond(k)) problems.push('谢拉格平民仍能触发 school');
  const kn = createLife({ country: '谢拉格', seed: 'edu-kjerag-noble', birthYear: 1086 });
  kn.estate = '贵族'; kn.flag('home_tutored'); kn.age = 14; kn.year = 1100; kn.place = '图里卡姆';
  if (schoolDay.cond(kn)) problems.push('谢拉格贵族刷平民校园事件');
  if (!nobleHome.cond(kn)) problems.push('谢拉格贵族家学事件不可触发');
}
if (problems.length) { console.log('✗ 13–15 教育状态'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 13–15 教育状态通过');
