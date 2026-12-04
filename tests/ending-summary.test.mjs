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
