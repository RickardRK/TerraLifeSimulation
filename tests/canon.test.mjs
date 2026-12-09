/* Canon 活跃期最小回归。 */
import { CANON_PLACES, CANON_PEOPLE, placeFallback, personAlive, spanAllows } from '../dist/data/core/canon.js';
import { EVENTS } from '../dist/data/events/index.js';

const problems = [];
if (placeFallback('切尔诺伯格', 1096, 12) !== null) problems.push('1096.12 切尔诺伯格不应迁移');
if (placeFallback('切尔诺伯格', 1097, 1) !== '新城') problems.push('1097.1 切尔诺伯格没有迁到新城');
if (placeFallback('泽尔格勒', 1075, 1) !== '乡下') problems.push('1075 泽尔格勒没有 fallback');
if (placeFallback('泽尔格勒', 1101, 1) !== null) problems.push('1101 泽尔格勒不应迁移');
if (!personAlive('阿勒黛', 1098, 2)) problems.push('阿勒黛 1098.2 应仍被判定活跃');
if (personAlive('阿勒黛', 1098, 11)) problems.push('阿勒黛 1098.11 被判定仍活跃');
if (personAlive('阿勒黛', 1099, 1)) problems.push('阿勒黛 1099 被判定仍活跃');
if (!spanAllows(CANON_PLACES['切尔诺伯格'], 1096, 12)) problems.push('spanAllows 边界错误');
const earlyAccountant = EVENTS.filter(e => (e.text.toString() + (e.choices ? e.choices.toString() : '')).includes('第七集团军的会计'));
if (earlyAccountant.length) problems.push('1097 军队事件仍写入 act55side 的第七集团军会计：' + earlyAccountant.map(e => e.id).join(','));

if (problems.length) {
  console.log('✗ canon 回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ canon 回归通过：切尔诺伯格/泽尔格勒迁移窗口、阿勒黛活跃期');
