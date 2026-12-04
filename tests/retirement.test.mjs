/* 退休：收手后职业显示为退休，不再显示职业进度。 */
import { createLife } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
import { makeEnding } from '../dist/engine/ending.js';
import { resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const s = createLife({ country: '乌萨斯', seed: 'retire-test', birthYear: 1050 });
s.age = 45; s.year = 1095; s.career = '商人'; s.careerTier = 3; s.careerCountry = '乌萨斯';
s.flag('retired');
if (s.careerName() !== '退休') problems.push('退休后职业名不是退休：' + s.careerName());
if (s.careerProgress() !== null) problems.push('退休后仍有职业进度');
if (!s.has('retired')) problems.push('没有 retired flag');
const ev = EVENTS.find(e => e.id === 'retire');
if (!ev) problems.push('缺少 retire 事件');
else {
  const s2 = createLife({ country: '乌萨斯', seed: 'retire-choice', birthYear: 1050 });
  s2.age = 45; s2.year = 1095; s2.career = '商人'; s2.careerTier = 3; s2.careerCountry = '乌萨斯';
  const list = resolveChoices(ev, s2);
  const i = list.findIndex(c => c.t.includes('收手'));
  if (i < 0) problems.push('retire 事件缺少收手选项');
  else { s2.pending = ev; choose(s2, i, list); if (s2.careerName() !== '退休') problems.push('选择收手后没有退休'); }
}

/* 退休后三幕：住哪 / 留下什么 / 最后一件事，都必须可触发、可结算。 */
const s3 = createLife({ country: '维多利亚', seed: 'retire-arc', birthYear: 1030 });
s3.age = 60; s3.year = 1090; s3.career = ''; s3.flag('retired');
for (const id of ['retire_morning','retire_legacy','retire_last']) {
  const e = EVENTS.find(x => x.id === id);
  if (!e) { problems.push('缺少 ' + id); continue; }
  if (!e.cond(s3)) problems.push(id + ' 条件不成立');
  else if (!resolveChoices(e, s3).length) problems.push(id + ' 没有选项');
}
const legacy = EVENTS.find(e => e.id === 'retire_legacy');
if (legacy) {
  const list = resolveChoices(legacy, s3);
  const i = list.findIndex(c => c.t.includes('教给年轻人'));
  if (i < 0) problems.push('退休后缺少传授手艺选项');
  else { s3.pending = legacy; choose(s3, i, list); if (!s3.has('legacy_taught')) problems.push('传授手艺后没有 flag'); }
}
const ending = makeEnding(s3);
if (!ending.title.includes('教出来的人')) problems.push('退休结局没有按传承变化：' + ending.title);

/* 1104 的「史书之外」不能压过职业/退休结局。 */
{
  const s4 = createLife({ country: '维多利亚', seed: 'ending-career', birthYear: 1050 });
  s4.age = 56; s4.year = 1106; s4.career = '商人'; s4.careerTier = 3;
  s4.deathCause = '此后的事，史书上还没有写';
  const e = makeEnding(s4);
  if (e.title === '史书之外') problems.push('1104 后职业结局仍被史书之外覆盖：' + e.title);
  const s5 = createLife({ country: '维多利亚', seed: 'ending-retired', birthYear: 1050 });
  s5.age = 60; s5.year = 1110; s5.career = ''; s5.flag('retired');
  s5.deathCause = '此后的事，史书上还没有写';
  const e5 = makeEnding(s5);
  if (e5.title === '史书之外') problems.push('1104 后退休结局仍被史书之外覆盖：' + e5.title);
}

if (problems.length) {
  console.log('✗ 退休回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 退休回归通过：职业显示退休，职业进度停止');
