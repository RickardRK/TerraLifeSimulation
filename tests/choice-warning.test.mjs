/* 选项危险提示：带 die 的选项必须在 describeChoice 里出现 ☠。 */
import { EVENTS } from '../dist/data/events/index.js';
import { describeChoice } from '../dist/engine/events.js';
const inj = EVENTS.find(e => e.id === 'injury');
const list = inj && Array.isArray(inj.choices) ? inj.choices : [];
const ch = list.find(c => c.t === '就这样吧，听天由命');
if (!ch) { console.log('✗ 找不到受伤事件选项'); process.exit(1); }
const text = describeChoice(ch);
if (!text.includes('☠')) { console.log('✗ 死亡选项没有 ☠ 提示：' + text); process.exit(1); }
console.log('✓ 死亡选项警告通过');
