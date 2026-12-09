/* 学生校园三年 + 贵族私教文本。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const first = EVENTS.find(e => e.id === 'student_first_year');
const second = EVENTS.find(e => e.id === 'student_second_year');
const third = EVENTS.find(e => e.id === 'student_third_year');
const daily = EVENTS.find(e => e.id === 'student_campus_day');
for (const [e, year, age, name] of [[first,1096,16,'第一年'],[second,1097,17,'第二年'],[third,1098,18,'第三年']]) {
  if (!e) { problems.push('缺少 ' + name); continue; }
  const s = createLife({ country: '乌萨斯', seed: 'life-' + year, birthYear: 1080 });
  s.career = '学生'; s.careerSince = 1096; s.year = year; s.age = age; s.place = '圣骏堡'; s.stats.know = 50;
  if (!e.cond(s)) problems.push(name + ' 校园事件不可触发');
}
if (!daily) problems.push('缺少 student_campus_day');
const noble = createLife({ country: '乌萨斯', seed: 'noble-tutor', birthYear: 1080 });
noble.age = 16; noble.year = 1096; noble.estate = '贵族'; noble.stats.know = 50;
const teen = EVENTS.find(e => e.id === 'teen_work');
const list = resolveChoices(teen, noble);
const idx = list.findIndex(c => c.t === '去学院读书');
if (idx < 0) problems.push('贵族看不到去学院读书');
else {
  noble.pending = teen;
  const result = choose(noble, idx, list);
  if (!result || !String(result.text || '').includes('私教')) problems.push('贵族学者文本没有提到私教');
}
if (problems.length) { console.log('✗ 学生校园/贵族私教'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 学生校园三年 + 贵族私教文本通过');
