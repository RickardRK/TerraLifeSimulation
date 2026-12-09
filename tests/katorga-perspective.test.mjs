/* 卡托加：学生/工人双视角 + 入口限制。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, pickEvent, resolveChoices } from '../dist/engine/index.js';

const problems = [];
for (const [career, mustHave, mustNot] of [['工人','夜班刚下','集会那天'], ['学生','集会那天','夜班刚下']]) {
  const s = createLife({ country: '乌萨斯', seed: 'katorga-persp-' + career, birthYear: 1080 });
  s.career = career; s.year = 1101; s.month = 12; s.age = 21; s.place = '圣骏堡';
  s.startCampaign('katorga');
  const e = pickEvent(s);
  const text = e && e.text ? e.text(s) : '';
  if (!text.includes(mustHave)) problems.push(career + ' 视角正文不对：' + text.slice(0, 40));
  if (mustNot && text.includes(mustNot)) problems.push(career + ' 串到另一视角：' + text.slice(0, 40));
  const list = e ? resolveChoices(e, s) : [];
  if (!list.length) problems.push(career + ' 卡托加没有选项');
}
const strike = EVENTS.find(e => e.id === 'ursus_worker_strike');
for (const [career, want] of [['工人', true], ['矿工', false], ['农人', false]]) {
  const s = createLife({ country: '乌萨斯', seed: 'katorga-entry-' + career, birthYear: 1080 });
  s.career = career; s.year = 1101; s.month = 11; s.age = 21; s.place = '圣骏堡';
  if (!!strike.cond(s) !== want) problems.push('ursus_worker_strike ' + career + ' 入口错误');
}
const trouble = EVENTS.find(e => e.id === 'ursus_1101_trouble');
for (const [career, want] of [['工人', true], ['学生', true], ['矿工', false], ['流民', false]]) {
  const s = createLife({ country: '乌萨斯', seed: 'katorga-trouble-' + career, birthYear: 1080 });
  s.career = career; s.year = 1101; s.month = 11; s.age = 21; s.place = '圣骏堡';
  const has = resolveChoices(trouble, s).some(c => c.t === '去卡托加');
  if (has !== want) problems.push('ursus_1101_trouble ' + career + ' 去卡托加入口错误');
}
if (problems.length) { console.log('✗ 卡托加视角/入口'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 卡托加视角通过：学生/工人双视角，矿工/农人不再进入');
