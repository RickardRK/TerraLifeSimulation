/* 标准基线录制器：node tools/record-baseline.mjs */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';

const FILE = 'tests/fixtures/phase0-baseline.json';
const base = JSON.parse(readFileSync(FILE, 'utf8'));
const h = s => createHash('sha256').update(s).digest('hex').slice(0, 16);
base.events = h(EVENTS.map(e => e.id).sort().join('|'));
base.eventCount = EVENTS.length;
base.campaigns = h(Object.keys(CAMPAIGNS).sort().join('|'));
base.campaignCount = Object.keys(CAMPAIGNS).length;
for (const country of ['乌萨斯', '维多利亚']) {
  for (const row of base.runs[country]) {
    const s = createLife({ country, seed: row.seed, birthYear: 1060 });
    const picks = [];
    let guard = 0;
    while (s.alive && guard++ < 1500) {
      const r = tick(s);
      if (r.kind === 'event') {
        const list = resolveChoices(r.ev, s);
        if (!list.length) { s.pending = null; continue; }
        picks.push(r.ev.id + ':' + list[0].t);
        choose(s, 0, list);
      } else if (!s.alive) break;
    }
    const e = makeEnding(s);
    row.h = h([s.country, s.career, s.place, s.alive ? '1' : '0', s.deathCause, e.title, picks.join('|')].join('~'));
    row.picks = picks.length;
  }
}
writeFileSync(FILE, JSON.stringify(base, null, 2) + '\n');
console.log('baseline updated', base.eventCount, base.events);
