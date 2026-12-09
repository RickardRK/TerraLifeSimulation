/* 编年史起始：1007 年前出生要有说明；1058 年记录不能被年龄门槛藏起来。 */
import { createLife } from '../dist/engine/index.js';
import { TIMELINE } from '../dist/data/core/timeline.js';
import { logWorld } from '../dist/engine/tick.js';

const problems = [];
const first = Math.min(...TIMELINE.map(t => t.y));
if (first !== 1007) problems.push('编年史第一条年份变了：' + first);

const early = createLife({ country: '乌萨斯', seed: 'timeline-early', birthYear: 1000 });
if (!early.log.some(e => e.kind === 'world' && e.text.includes('编年史从'))) problems.push('1000 年出生没有编年史起始说明');

const atStart = createLife({ country: '乌萨斯', seed: 'timeline-start', birthYear: 1058 });
atStart.month = 12;
logWorld(atStart);
if (!atStart.log.some(e => e.kind === 'world' && e.year === 1058)) problems.push('1058 年第一条编年史没有出现');

if (problems.length) {
  console.log('✗ 编年史起始回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 编年史起始回归通过：1007 前有说明 / 1058 记录可见');
