/* 5 个未自然命中的谢拉格族院事件：定向接续跑一遍。
   先自然 tick 到目标事件；找不到时记录 forced 状态，避免把“没命中”误当成“事件不可达”。 */
import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';

const OUT = 'docs/kjerag-audit';
fs.mkdirSync(OUT, { recursive: true });

const SCENARIOS = [
  { id:'kjerag_silverash_rail_1092', family:'希瓦艾什', startYear:1092, endYear:1095, age:18, place:'谷地', career:'工人', pick:0 },
  { id:'kjerag_silverash_mine_1094', family:'希瓦艾什', startYear:1093, endYear:1096, age:22, place:'矿区', career:'工人', pick:0 },
  { id:'kjerag_paleroche_hunt_1093', family:'佩尔罗契', startYear:1093, endYear:1097, age:20, place:'圣山', career:'猎人', pick:0 },
  { id:'kjerag_paleroche_saint_1095', family:'佩尔罗契', startYear:1095, endYear:1097, age:20, place:'蔓珠院', career:'修士', pick:0 },
  { id:'kjerag_ratatos_ledger_1095', family:'布朗陶', startYear:1094, endYear:1098, age:20, place:'布朗陶货栈', career:'商人', pick:0 },
  { id:'kjerag_ratatos_caravan_1099', family:'布朗陶', startYear:1098, endYear:1100, age:22, place:'图里卡姆', career:'商人', pick:0 },
  { id:'kjerag_mountain_tax_1092', family:'山民', startYear:1091, endYear:1096, age:18, place:'雪线猎村', career:'猎人', pick:0 },
  { id:'kjerag_mountain_winter_1096', family:'山民', startYear:1094, endYear:1098, age:20, place:'雪线猎村', career:'猎人', pick:0 },
  { id:'kjerag_mazhu_novice_1094', family:'山民', startYear:1093, endYear:1096, age:17, place:'蔓珠院', career:'修士', pick:0 },
  { id:'kjerag_mazhu_debate_1096', family:'希瓦艾什', startYear:1096, endYear:1097, age:19, place:'蔓珠院', career:'修士', pick:0 },
  { id:'kjerag_mazhu_saint_1098', family:'佩尔罗契', startYear:1098, endYear:1099, age:20, place:'蔓珠院', career:'修士', pick:0 },
  { id:'kjerag_three_families_1096', family:'希瓦艾什', startYear:1096, endYear:1097, age:20, place:'图里卡姆', career:'商人', pick:0 },
  { id:'kjerag_mazhu_open_1101', family:'希瓦艾什', startYear:1102, endYear:1103, age:22, place:'蔓珠院', career:'修士', pick:0 },
  { id:'kjerag_mountain_after_1101', family:'山民', startYear:1102, endYear:1103, age:20, place:'山区', career:'猎人', pick:0 }
];

const safeIndex = (list) => {
  let best = 0, bestScore = -1e9;
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    let src = '';
    try { src = c.r.toString(); } catch (e) {}
    let sc = i;
    if (/s\.die\(/.test(src)) sc -= 100;
    if (/risk\(0\.[4-9]/.test(src)) sc -= 10;
    if (!c.req || c.req ? false : true) sc -= 5;
    if (sc > bestScore) { bestScore = sc; best = i; }
  }
  return best;
};

const runs = [];
for (const sc of SCENARIOS) {
  const target = EVENTS.find(e => e.id === sc.id);
  if (!target) { runs.push({ ...sc, found:false, error:'missing event definition' }); continue; }
  let result = null;
  for (let attempt = 0; attempt < 40 && !result; attempt++) {
    const seed = 'kj-target-' + sc.id + '-' + attempt;
    const s = createLife({ country: '谢拉格', seed, birthYear: sc.startYear - sc.age });
    s.year = sc.startYear; s.month = 1; s.age = sc.age;
    s.place = sc.place; s.district = sc.place; s.settlement = ['矿区','山区','雪线猎村'].includes(sc.place) ? 'wild' : 'town';
    s.family = sc.family; s.estate = '平民';
    s.stats.vit = 70; s.stats.will = 70; s.stats.know = 55; s.stats.fars = 55; s.stats.arts = 45;
    s.setCareer(sc.career, 0); s.careerCountry = '谢拉格'; s.careerSince = sc.startYear;
    const picks = [];
    let guard = 0;
    while (s.alive && s.year <= sc.endYear && guard++ < 12000) {
      const r = tick(s);
      if (r.kind !== 'event') continue;
      const list = resolveChoices(r.ev, s);
      if (!list.length) { s.pending = null; continue; }
      if (r.ev.id === sc.id) {
        const idx = Math.min(sc.pick, list.length - 1);
        const chosen = list[idx];
        picks.push({ id:r.ev.id, choice:chosen.t, offered:list.map(c=>c.t) });
        s.pending = r.ev;
        choose(s, idx, list);
        const last = s.log[s.log.length - 1];
        result = {
          found: true,
          method: 'natural-tick',
          seed,
          attempt,
          year: s.year,
          month: s.month,
          age: s.age,
          eventText: typeof r.ev.text === 'function' ? r.ev.text(s) : String(r.ev.text || ''),
          choice: chosen.t,
          offered: list.map(c=>c.t),
          outcome: last ? last.text : '',
          final: { alive:s.alive, year:s.year, month:s.month, age:s.age, career:s.career, place:s.place },
          picks
        };
        break;
      }
      const idx = safeIndex(list);
      picks.push({ id:r.ev.id, choice:list[idx].t, offered:list.map(c=>c.t) });
      choose(s, idx, list);
    }
    if (!result && attempt === 39) {
      result = { found:false, seed, attempt, reason:'event did not fire in window' };
    }
  }
  if (result && result.found) runs.push({ ...sc, ...result });
  else runs.push({ ...sc, ...(result || { found:false }) });
  console.log((result && result.found ? '✓ ' : '✗ ') + sc.id + ' ' + (result && result.found ? result.seed : 'not fired'));
}

const data = { generatedAt:new Date().toISOString(), runs };
fs.writeFileSync(OUT + '/targeted14.json', JSON.stringify(data, null, 2));
const lines = ['# 谢拉格 5 个定向接续跑局', '', '- 来源：' + data.generatedAt, ''];
for (const r of runs) {
  lines.push('## ' + r.id + (r.found ? '' : '（未命中）'));
  lines.push('');
  if (!r.found) { lines.push('- 未在窗口内触发：' + (r.reason || '')); lines.push(''); continue; }
  lines.push('- 触发：' + r.year + '.' + r.month + '（' + r.age + '岁），seed ' + r.seed + '，attempt ' + r.attempt);
  lines.push('- 事件：' + r.eventText);
  lines.push('- 选项：' + r.offered.join(' / '));
  lines.push('- 选择：' + r.choice);
  lines.push('- 结果：' + r.outcome);
  lines.push('- 终局：' + r.final.year + '.' + r.final.month + '，' + r.final.age + '岁，' + r.final.career + '，' + r.final.place);
  lines.push('');
}
fs.writeFileSync(OUT + '/targeted14.md', lines.join('\n') + '\n');
console.log(JSON.stringify({ runs: runs.map(r=>({id:r.id,found:r.found,seed:r.seed,year:r.year,choice:r.choice})), missing:runs.filter(r=>!r.found).map(r=>r.id) }, null, 2));
