/* 结算页人生总结：出生 / 职业 / 历史事件 / 死亡 / 身后事。 */
import { createLife } from '../dist/engine/index.js';
import { makeEnding } from '../dist/engine/ending.js';

const problems = [];
const s = createLife({ country: '乌萨斯', seed: 'ending-summary', birthYear: 1000 });
s.name = '伊万·彼得罗夫';
s.gender = '男';
s.year = 1040;
s.age = 40;
s.career = '矿工';
s.setCareer('军人');
s.logYear('泰拉历 1039 年的冬天，乌萨斯西境发生了一场起义。', 'worldSelf');
s.logYear('你转行了：矿工 → 军人', 'milestone');
s.trace.push({ eventId: 'conscript', year: 1030, month: 1, age: 30, career: '', place: '', army: '', choice: '去。至少管饭。' });
s.alive = false;
s.deathCause = '寿终';
const e = makeEnding(s);
if (!e.summary) problems.push('没有人生总结');
for (const token of ['伊万·彼得罗夫', '泰拉历1000年', '矿工', '军人', '40岁时，你去世了', '死因是衰老', '选择「去。至少管饭」'])  {
  if (e.summary && !e.summary.includes(token)) problems.push('总结缺少：' + token);
}
if (e.summary && !/泰拉历\d{4}年/.test(e.summary)) problems.push('总结没有年份');
if (e.summary && /undefined|null/.test(e.summary)) problems.push('总结出现空值');

if (problems.length) {
  console.log('✗ 人生总结回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 人生总结回归通过：出生 / 职业 / 事件 / 死亡');

/* 本国事件优先于外国新闻；战役选择优先于普通选择。 */
const k = createLife({ country: '谢拉格', seed: 'ending-local', birthYear: 1040 });
k.name = '本地人';
k.year = 1100; k.age = 60;
k.logYear('外国的天灾烧了半个城。', 'world');
k.logYear('谢拉格的大典结束了。', 'worldSelf');
k.alive = false; k.deathCause = '寿终';
const ke = makeEnding(k);
if (ke.summary && !ke.summary.includes('谢拉格的大典结束了')) problems.push('总结没有优先本国事件');
if (ke.summary && ke.summary.includes('外国的天灾烧了半个城')) problems.push('有本国事件时仍混入外国新闻');
const c = createLife({ country: '谢拉格', seed: 'ending-campaign', birthYear: 1040 });
c.year = 1100; c.age = 60; c.alive = false; c.deathCause = '寿终';
c.trace.push({ eventId: 'camp_kjerag_assembly_0', year: 1097, month: 12, age: 57, career: '', place: '', army: '', campaign: 'kjerag_assembly', choice: '跟着希瓦艾什的货车走' });
c.trace.push({ eventId: 'conscript', year: 1098, month: 1, age: 58, career: '', place: '', army: '', choice: '去。' });
const ce = makeEnding(c);
if (ce.summary && !ce.summary.includes('风雪过境')) problems.push('总结没有优先播报战役');
if (ce.summary && !ce.summary.includes('曾卷入')) problems.push('战役总结仍是活动名罗列');
if (ce.summary && ce.summary.includes('曾置身于')) problems.push('战役总结仍在使用活动标题');
