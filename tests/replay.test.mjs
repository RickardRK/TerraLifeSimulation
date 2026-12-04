/* 回放审计局：seed + 全部选择必须重现同一场人生。
   P0 门禁调整后重新录制；含深池线与两场战役。 */
import { readFileSync } from 'node:fs';
import { replayLife } from '../tools/replay-life.mjs';

const data = JSON.parse(readFileSync(new URL('./fixtures/victoria-audit-9.json', import.meta.url), 'utf8'));
const s = replayLife(data);
const problems = [];
const expected = data.expect || {};
if (s.age !== expected.age) problems.push('回放寿命不是 ' + expected.age + '：' + s.age);
if (s.career !== expected.career) problems.push('回放终局职业不是' + expected.career + '：' + s.career);
const camps = [...new Set(s.trace.filter(t => t.campaign).map(t => t.campaign))];
for (const c of expected.camps || []) {
  if (!camps.includes(c)) problems.push('回放缺少战役：' + c);
}
if (problems.length) {
  console.log('✗ 回放回归问题：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 回放回归通过：seed + ' + data.choices.length + ' 个选择重现 ' + data.expect.career + ' / ' + data.expect.camps.length + ' 场战役');
