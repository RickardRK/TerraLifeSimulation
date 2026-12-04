/* 每轮生成 10 份乌萨斯/维多利亚人生日志，供无人值守审阅。
   用法：node tools/run-review-round.mjs [轮次]
   输出：docs/review-rounds/round-N/{life-*.json,manifest.json,auto-audit.json}
   只生成日志和基础自动检查，不改代码。 */
import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';

const root = 'docs/review-rounds';
fs.mkdirSync(root, { recursive: true });
const statePath = root + '/state.json';
let state = { round: 0 };
if (fs.existsSync(statePath)) { try { state = JSON.parse(fs.readFileSync(statePath, 'utf8')); } catch (e) {} }
const arg = process.argv[2];
const round = arg ? Number(arg) : (state.round || 0) + 1;
state.round = round;
fs.writeFileSync(statePath, JSON.stringify(state, null, 2));

const SCENARIOS = [
  ['乌萨斯','ursus-noble',1101,1,30,'圣骏堡','文官','贵族','',[],false],
  ['乌萨斯','ursus-student',1101,1,20,'圣骏堡','学生','平民','',[],false],
  ['乌萨斯','ursus-worker',1101,1,25,'圣骏堡','工人','平民','',[],false],
  ['乌萨斯','ursus-miner',1097,6,24,'远北矿区','矿工','贫民','',[],false],
  ['乌萨斯','ursus-soldier-7',1101,1,25,'圣骏堡','军人','平民','第七集团军',[],false],
  ['乌萨斯','ursus-soldier-1',1101,1,25,'圣骏堡','军人','平民','第一集团军',[],false],
  ['乌萨斯','ursus-soldier-4',1101,6,25,'圣骏堡','军人','平民','第四集团军',[],false],
  ['乌萨斯','ursus-infected',1101,1,24,'圣骏堡','流民','贫民','',[],true],
  ['乌萨斯','ursus-merchant',1098,1,28,'圣骏堡','商人','平民','',[],false],
  ['乌萨斯','ursus-scholar',1097,1,26,'圣骏堡','学者','平民','',[],false],
  ['乌萨斯','ursus-reunion',1099,1,25,'乌卡边境','整合运动','贫民','',['reunion','talulah'],false],
  ['乌萨斯','ursus-tulin',1102,1,22,'泽尔格勒','图林追随者','贫民','',['tulin'],false],
  ['乌萨斯','ursus-strike',1101,1,26,'远北矿区','起义矿工','贫民','',['strike'],false],
  ['维多利亚','vic-noble',1098,1,28,'伦蒂尼姆','文官','贵族','',[],false],
  ['维多利亚','vic-student',1098,1,20,'伦蒂尼姆','学生','平民','',[],false],
  ['维多利亚','vic-worker',1097,1,23,'小丘郡','工人','平民','',[],false],
  ['维多利亚','vic-soldier',1097,7,25,'伦蒂尼姆','军人','平民','',[],false],
  ['维多利亚','vic-merchant',1098,1,30,'伦蒂尼姆','商人','平民','',[],false],
  ['维多利亚','vic-infected',1098,1,24,'伦蒂尼姆','流民','贫民','',[],true],
  ['维多利亚','vic-scholar',1098,1,26,'伦蒂尼姆','学者','平民','',[],false],
  ['维多利亚','vic-deep',1098,1,24,'小丘郡','深池','贫民','',[],false],
  ['维多利亚','vic-selfsave',1098,1,24,'伦蒂尼姆','自救军','贫民','',[],false],
  ['维多利亚','vic-tara',1098,1,26,'小丘郡','流民','平民','',[],false]
];

function safeScore(c) {
  const src = (()=>{try{return c.r.toString();}catch(e){return '';}})();
  let sc = Math.random() * 2;
  if (/startCampaign/.test(src)) sc += 30;
  if (/setCareer/.test(src)) sc += 8;
  if (/s\.die\(/.test(src)) sc -= 40;
  if (/risk\(0\.[4-9]/.test(src)) sc -= 10;
  if (/risk\(0\.[1-3]/.test(src)) sc -= 2;
  if (/离开|逃走|躲|回家|留下/.test(c.t)) sc -= 1;
  return sc;
}

const outDir = root + '/round-' + round;
fs.mkdirSync(outDir, { recursive: true });
const manifest = [];
const careers = new Set(), campaigns = new Set(), events = new Set();
for (let k = 0; k < 10; k++) {
  const idx = (round * 7 + k * 5) % SCENARIOS.length;
  const [country, base, startYear, startMonth, age, place, career, estate, army, flags, infected] = SCENARIOS[idx];
  const seed = 'round' + round + '-' + k + '-' + base;
  const s = createLife({ country, seed, birthYear: startYear - age });
  s.year = startYear; s.month = startMonth; s.age = age;
  s.place = place; s.district = place; s.estate = estate;
  if (career) { s.setCareer(career, 0); s.careerSince = startYear; }
  if (army) s.army = army;
  for (const f of flags) s.flag(f);
  if (infected) s.infected = true;
  s.careerCountry = country;
  s.stats.vit = Math.max(s.stats.vit, 48); s.stats.will = Math.max(s.stats.will, 48);
  const picks = [];
  let guard = 0;
  while (s.alive && s.year <= 1104 && guard++ < 12000) {
    const r = tick(s);
    if (r.kind !== 'event') continue;
    const list = resolveChoices(r.ev, s);
    if (!list.length) { s.pending = null; continue; }
    let best = 0, bestScore = -1e9;
    for (let i=0;i<list.length;i++){const sc=safeScore(list[i]); if(sc>bestScore){bestScore=sc;best=i;}}
    picks.push({ id:r.ev.id, choice:list[best].t, offered:list.map(c=>c.t) });
    choose(s, best, list);
  }
  if (s.alive) s.die('审阅样本结束');
  const ending = makeEnding(s);
  for (const tr of s.trace) { events.add(tr.eventId); if (tr.campaign) campaigns.add(tr.campaign); careers.add(tr.career || '无业'); }
  const payload = {
    meta: { name: 'life-' + k, seed, country, birthYear:s.birthYear, startYear, startMonth, career, army, estate, place, infected, notes:'定向接续样本；接续点状态被预置，出生到接续点无个人事件。' },
    final: { alive:s.alive, career:s.career, army:s.army, estate:s.estate, place:s.place, infection:s.infection, ending:ending.title, year:s.year, month:s.month },
    picks, trace:s.trace, log:s.log
  };
  fs.writeFileSync(outDir + '/life-' + String(k+1).padStart(2,'0') + '-' + base + '.json', JSON.stringify(payload, null, 2));
  manifest.push({ file:'life-' + String(k+1).padStart(2,'0') + '-' + base + '.json', meta:payload.meta, final:payload.final, log:s.log.length, picks:picks.length });
}

/* 基础自动检查 */
const issues = [];
for (const m of manifest) {
  const j = JSON.parse(fs.readFileSync(outDir + '/' + m.file, 'utf8'));
  let last = -1;
  for (const e of j.log) { const k = e.year * 12 + (e.month||1); if (k < last) { issues.push(m.file + ' 日志时间倒退'); break; } last = k; }
  let lastAge = -1;
  for (const e of j.log) { if (e.age !== undefined && e.age < lastAge) { issues.push(m.file + ' 年龄倒退'); break; } if (e.age !== undefined) lastAge = e.age; }
  const careerJumps = j.trace.filter((t,i,a)=>i>0 && t.career!==a[i-1].career).length;
  const careerLogs = j.log.filter(e=>String(e.text).includes('转行了')).length;
  if (careerJumps > careerLogs + 3) issues.push(m.file + ' 职业跳转无日志 ' + careerJumps + '/' + careerLogs);
  if (!j.final.alive && !j.log.some(e=>/此后的事|死了|去世|死在|寿终|没有回来|结束/.test(e.text))) issues.push(m.file + ' 死亡无收束日志');
}
fs.writeFileSync(outDir + '/manifest.json', JSON.stringify({ round, lives:manifest, coverage:{ careers:[...careers].sort(), campaigns:[...campaigns].sort(), events:events.size } }, null, 2));
fs.writeFileSync(outDir + '/auto-audit.json', JSON.stringify({ round, issues }, null, 2));
console.log(JSON.stringify({ round, dir:outDir, issues, coverage:{careers:[...careers].sort(),campaigns:[...campaigns].sort(),events:events.size} }, null, 2));
