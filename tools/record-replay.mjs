/* 标准回放录制器：node tools/record-replay.mjs [fixture] [seed] [country] [birthYear]
   默认会在候选种子里挑一个“活得久 + 战役覆盖多”的回放，避免录出 3 个选择就结束的样本。 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createLife, tick, resolveChoices, choose, choiceIdFor } from '../dist/engine/index.js';

const file = process.argv[2] || 'tests/fixtures/victoria-audit-9.json';
let old = {};
try { old = JSON.parse(readFileSync(file, 'utf8')); } catch {}
const explicitSeed = process.argv[3];
const country = process.argv[4] || old.country || '维多利亚';
const birthYear = Number(process.argv[5] || old.birthYear || 1068);

function record(seed) {
  const s = createLife({ country, seed, birthYear });
  const choices = [];
  let guard = 0;
  while (s.alive && guard++ < 12000) {
    const r = tick(s);
    if (r.kind !== 'event') continue;
    const list = resolveChoices(r.ev, s);
    if (!list.length) { s.pending = null; continue; }
    const c = list[0];
    choices.push({ id: r.ev.id, choiceId: c.id || choiceIdFor(r.ev.id, 0), choice: c.t });
    choose(s, 0, list);
  }
  const camps = [...new Set(s.trace.filter(t => t.campaign).map(t => t.campaign))];
  return { seed, country, birthYear, choices, expect: { age: s.age, career: s.career, camps } };
}

let best;
if (explicitSeed) {
  best = record(explicitSeed);
} else {
  const base = old.seed || 'auto-replay';
  for (let i = 0; i < 48; i++) {
    const seed = i === 0 ? base : base + '-' + i;
    const data = record(seed);
    const score = data.expect.camps.length * 100000 + data.expect.age * 1000 + data.choices.length;
    if (!best || score > best._score) { best = { ...data, _score: score }; }
    if (data.expect.camps.length >= 3 && data.expect.age >= 30) break;
  }
}
delete best._score;
writeFileSync(file, JSON.stringify(best, null, 2) + '\n');
console.log('replay updated', file, best.choices.length, best.expect.age, best.expect.career, best.expect.camps);
