/* 谢拉格自然跑局审计：从出生跑到死亡/1104，不注入状态。
   目的：看新族院事件、战役、家族路线是否真的能进。 */
import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';

const OUT = 'docs/kjerag-audit';
fs.mkdirSync(OUT, { recursive: true });

const K_EVENTS = EVENTS.filter(e => e.id.startsWith('kjerag_'));
const K_CAMPAIGNS = Object.values(CAMPAIGNS).filter(c => c.id.startsWith('kjerag_'));
const NEW_IDS = [
  'kjerag_silverash_rail_1092', 'kjerag_silverash_mine_1094',
  'kjerag_paleroche_hunt_1093', 'kjerag_paleroche_saint_1095',
  'kjerag_ratatos_ledger_1095', 'kjerag_ratatos_caravan_1099',
  'kjerag_mountain_tax_1092', 'kjerag_mountain_winter_1096',
  'kjerag_mazhu_novice_1094', 'kjerag_mazhu_debate_1096',
  'kjerag_mazhu_saint_1098', 'kjerag_three_families_1096',
  'kjerag_mazhu_open_1101', 'kjerag_mountain_after_1101'
];

const hash = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

function chooseIndex(ev, list, s, mode) {
  let best = 0, bestScore = -1e9;
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    let src = '';
    try { src = c.r.toString(); } catch (e) {}
    let sc = (hash(s.seed + ':' + (ev.id || '') + ':' + c.t) % 1000) / 1000;
    if (/startCampaign\('kjerag_/.test(src)) sc += 80;
    else if (/startCampaign/.test(src)) sc -= 70;
    if (/setCareer/.test(src)) sc += 12;
    if (/s\.die\(/.test(src)) sc -= 80;
    if (/risk\(0\.[4-9]/.test(src)) sc -= 10;
    if (/谢拉格|希瓦艾什|佩尔罗契|布朗陶|蔓珠院|圣山|山民/.test(c.t + src)) sc += 3;
    if (/\b(exile|exiled)\b|离开谢拉格|出国/.test(src + c.t)) sc -= 10;
    if (mode === 'explore') sc += (hash(s.seed + ':' + (ev.id || '') + ':' + i) % 100) / 50;
    if (sc > bestScore) { bestScore = sc; best = i; }
  }
  return best;
}

const lives = [];
const fired = new Set();
const campaigns = new Set();
const families = {};
const careers = {};
const reachedNew = new Set();

for (let i = 0; i < 30; i++) {
  const mode = i % 3 === 0 ? 'explore' : 'safe';
  const birthYear = 1058 + (i % 12) * 2;
  const s = createLife({ country: '谢拉格', seed: 'kj-audit-' + i, birthYear });
  const picks = [];
  let guard = 0;
  while (s.alive && s.year < 1104 && guard++ < 14000) {
    const r = tick(s);
    if (r.kind !== 'event') continue;
    const list = resolveChoices(r.ev, s);
    if (!list.length) { s.pending = null; continue; }
    const idx = chooseIndex(r.ev, list, s, mode);
    picks.push({ id: r.ev.id, choice: list[idx].t });
    choose(s, idx, list);
  }
  const ending = makeEnding(s);
  for (const e of s.fired) fired.add(e);
  for (const tr of s.trace) { if (tr.campaign) campaigns.add(tr.campaign); if (NEW_IDS.includes(tr.eventId)) reachedNew.add(tr.eventId); }
  families[s.family || '无家族'] = (families[s.family || '无家族'] || 0) + 1;
  careers[s.career || '无业'] = (careers[s.career || '无业'] || 0) + 1;
  lives.push({
    seed: s.seed,
    mode,
    family: s.family || '无家族',
    birthYear,
    final: { year: s.year, month: s.month, age: s.age, alive: s.alive, career: s.career, place: s.place, army: s.army, ending: ending.title },
    picks,
    trace: s.trace,
    log: s.log
  });
}

const firedK = new Set([...fired].filter(id => id.startsWith('kjerag_')));
const unreachedNew = NEW_IDS.filter(id => !firedK.has(id));
const firedEvents = K_EVENTS.filter(e => firedK.has(e.id)).map(e => e.id);
const missingEvents = K_EVENTS.filter(e => !firedK.has(e.id)).map(e => e.id);
const missingCampaigns = K_CAMPAIGNS.filter(c => !campaigns.has(c.id)).map(c => c.id);
const early = lives.filter(l => l.final.year < 1103).length;
const data = {
  generatedAt: new Date().toISOString(),
  lives: lives.length,
  families,
  careers,
  campaigns: [...campaigns].sort(),
  kEventsReached: firedEvents.length,
  kEventsTotal: K_EVENTS.length,
  newEventsReached: [...reachedNew].sort(),
  missingNewEvents: unreachedNew,
  missingEvents,
  missingCampaigns,
  early,
  runs: lives.map(l => ({ seed:l.seed, mode:l.mode, family:l.family, birthYear:l.birthYear, final:l.final, picks:l.picks.length }))
};
fs.writeFileSync(OUT + '/lives6.json', JSON.stringify(data, null, 2));

const lines = [
  '# 谢拉格自然跑局审计（30 条）',
  '',
  '- 来源：' + data.generatedAt,
  '- 家族分布：' + Object.entries(families).map(([k,v]) => k + ' ' + v).join('｜'),
  '- 终局职业：' + Object.entries(careers).map(([k,v]) => k + ' ' + v).join('｜'),
  '- K 事件覆盖：' + data.kEventsReached + '/' + data.kEventsTotal,
  '- 战役：' + (data.campaigns.join('、') || '无'),
  '- 未到 1103 的样本：' + early,
  '',
  '## 新补 14 事件命中',
  '',
  '已命中：' + (data.newEventsReached.join('、') || '无'),
  '',
  '未命中：' + (data.missingNewEvents.join('、') || '无'),
  '',
  '## 未覆盖 K 战役',
  '',
  data.missingCampaigns.join('、') || '无',
  '',
  '## 样本',
  '',
  '| seed | family | 终局 |',
  '|---|---|---|'
];
for (const r of data.runs) lines.push('| ' + r.seed + ' | ' + r.family + ' | ' + r.final.year + ' / ' + r.final.age + '岁 / ' + r.final.career + ' / ' + r.final.ending + ' |');
fs.writeFileSync(OUT + '/lives6.md', lines.join('\n') + '\n');
console.log(JSON.stringify({ lives: data.lives, families, careers, campaigns:data.campaigns, kEventsReached:data.kEventsReached, newEventsReached:data.newEventsReached, missingNewEvents:data.missingNewEvents, missingCampaigns:data.missingCampaigns, early }, null, 2));
