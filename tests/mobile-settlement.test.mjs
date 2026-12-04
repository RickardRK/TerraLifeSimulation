/* 移动城市不能触发乡野/城镇事件（例如拦路打劫）。 */
import { settlementOf } from '../dist/engine/state.js';
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';

const problems = [];
function u(place) {
  const s = createLife({ country: '乌萨斯', seed: 'mobile-' + place, birthYear: 1060 });
  s.place = place; s.settlement = place === '某座移动城市' ? 'mobile' : 'town';
  return s;
}
for (const place of ['某座移动城市','圣骏堡','切尔诺伯格']) {
  if (settlementOf(u(place)) !== 'mobile') problems.push(place + ' 没有被识别为 mobile');
}
const bandit = EVENTS.find(e => e.id === 'bandit');
if (!bandit) problems.push('缺少 bandit');
else {
  if (!bandit.settlement || !bandit.settlement.includes('town')) problems.push('bandit 没有 town 限制');
  if (settlementOf(u('某座移动城市')) === 'town') problems.push('某座移动城市仍被当成 town，bandit 会触发');
}
if (problems.length) {
  console.log('✗ 移动城市聚落回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 移动城市聚落回归通过：某座移动城市/圣骏堡/切尔诺伯格均不算 town，打劫不会出现');
