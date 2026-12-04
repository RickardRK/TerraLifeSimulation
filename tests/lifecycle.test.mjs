/* 高风险的余波/时代事件必须有独立于 cond 的生命周期硬窗。 */
import { EVENTS } from '../dist/data/events/index.js';

const REQUIRED = {
  vic_move: { maxAge: 23, to: [1099, 12] },
  deep_pool_call: { from: [1098, 6], to: [1098, 8] },
  deep_pool_after: { from: [1098, 12], to: [1098, 12] },
  deep_pool_ledger: { from: [1098, 11], to: [1098, 12] },
  dead_mire_reckoning: { from: [1099, 1], to: [1102, 12] },
  fire_return_rite: { to: [1102, 12] },
  deep_pool_deadmire: { to: [1100, 12] },
  deep_pool_nasrsha: { from: [1098, 11], to: [1098, 11] }
};
const problems = [];
for (const [id, want] of Object.entries(REQUIRED)) {
  const ev = EVENTS.find(e => e.id === id);
  if (!ev) { problems.push('缺少事件 ' + id); continue; }
  const l = ev.lifecycle;
  if (!l) { problems.push(id + ' 缺少 lifecycle'); continue; }
  for (const k of ['maxAge']) if (want[k] !== undefined && l[k] !== want[k]) problems.push(id + ' lifecycle.' + k + ' 不是 ' + want[k]);
  for (const k of ['from', 'to']) if (want[k] && JSON.stringify(l[k]) !== JSON.stringify(want[k])) problems.push(id + ' lifecycle.' + k + ' 不是 ' + JSON.stringify(want[k]));
  if (l.from && l.to) {
    const a = l.from[0] * 12 + l.from[1], b = l.to[0] * 12 + l.to[1];
    if (a > b) problems.push(id + ' lifecycle from 晚于 to');
  }
}
const lifecycleEvents = EVENTS.filter(e => e.lifecycle);
for (const e of lifecycleEvents) {
  const l = e.lifecycle;
  if (l.from && l.to && l.from[0] * 12 + l.from[1] > l.to[0] * 12 + l.to[1]) problems.push(e.id + ' 生命周期倒置');
  if (l.minAge !== undefined && l.maxAge !== undefined && l.minAge > l.maxAge) problems.push(e.id + ' 年龄窗倒置');
}
if (problems.length) {
  console.log('✗ 生命周期审计问题：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 生命周期审计通过：' + lifecycleEvents.length + ' 个事件带硬窗，' + Object.keys(REQUIRED).length + ' 个高风险事件已登记');
