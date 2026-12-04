/* 引擎级 fuzz 不变式：退休、地点寿命、聚落与事件 settlement 一致。 */
import { createLife, tick, resolveChoices, choose } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';

const byId = new Map(EVENTS.map(e => [e.id, e]));
const problems = [];
for (let i = 0; i < 300; i++) {
  const country = i % 2 === 0 ? '维多利亚' : '乌萨斯';
  const s = createLife({ country, seed: 'fuzz-inv-' + i, birthYear: 1040 + (i * 7) % 40 });
  let guard = 0;
  while (s.alive && guard++ < 8000) {
    const r = tick(s);
    if (r.kind !== 'event') continue;
    const list = resolveChoices(r.ev, s);
    if (!list.length) { s.pending = null; continue; }
    choose(s, Math.floor(s.rng() * list.length), list);
  }
  if (s.has('retired') && s.career) problems.push(s.seed + ' 退休后仍有职业 ' + s.career);
  if (s.alive && s.place === '切尔诺伯格' && s.year >= 1097) problems.push(s.seed + ' 1097 后仍在切尔诺伯格');
  for (const tr of s.trace) {
    if (tr.campaign || tr.eventId.startsWith('camp_')) continue;
    const e = byId.get(tr.eventId);
    if (!e || !e.settlement || !tr.settlement) continue;
    if (!e.settlement.includes(tr.settlement)) {
      problems.push(s.seed + ' ' + tr.eventId + ' 以 ' + tr.settlement + ' 触发，但事件限定 ' + e.settlement.join('/'));
      break;
    }
  }
  let last = -1;
  for (const e of s.log) {
    const key = e.year * 12 + (e.month || 1);
    if (key < last) { problems.push(s.seed + ' 日志时间倒序'); break; }
    last = key;
  }
  if (problems.length > 12) break;
}
if (problems.length) {
  console.log('✗ fuzz 不变式问题：');
  for (const p of [...new Set(problems)].slice(0, 20)) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ fuzz 不变式通过：退休/地点寿命/聚落一致性/日志顺序');
