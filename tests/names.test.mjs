/* 乌萨斯/北地女名：姓氏应使用 -娃/-诺娃 等女性形式，不应直接套男性 -夫。 */
import { makeName } from '../dist/engine/state.js';

const problems = [];
for (let i = 0; i < 500; i++) {
  const female = makeName(() => i / 500, 'north', '女');
  if (!/[娃娅]$/.test(female.split('·')[1] || '')) problems.push('女性姓氏不是女性形式：' + female);
  const male = makeName(() => i / 500, 'north', '男');
  if (/[娃娅]$/.test(male.split('·')[1] || '')) problems.push('男性姓氏用了女性形式：' + male);
}
if (problems.length) {
  console.log('✗ 人名回归：');
  for (const p of [...new Set(problems)].slice(0, 10)) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 人名回归通过：北地女性姓氏使用 -娃/-娅 形式');
